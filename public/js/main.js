document.addEventListener('DOMContentLoaded', function() {
  // 获取DOM元素
  const slideForm = document.getElementById('slideForm');
  const studentLevelSelect = document.getElementById('studentLevel');
  const customLevelContainer = document.getElementById('customLevelContainer');
  const customLevelInput = document.getElementById('customLevel');
  const loadingIndicator = document.getElementById('loadingIndicator');
  const resultContainer = document.getElementById('resultContainer');
  const viewSlideLink = document.getElementById('viewSlideLink');
  const downloadPdfLink = document.getElementById('downloadPdfLink');
  const editSlideLink = document.getElementById('editSlideLink');
  const generateBtn = document.getElementById('generateBtn');

  // 处理自定义学生水平选项
  studentLevelSelect.addEventListener('change', function() {
    if (this.value === 'custom') {
      customLevelContainer.classList.remove('d-none');
      customLevelInput.setAttribute('required', 'required');
    } else {
      customLevelContainer.classList.add('d-none');
      customLevelInput.removeAttribute('required');
    }
  });

  // 处理表单提交
  slideForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // 获取表单数据
    const topic = document.getElementById('topic').value.trim();
    let studentLevel = studentLevelSelect.value;
    if (studentLevel === 'custom') {
      studentLevel = customLevelInput.value.trim();
    }
    const courseRequirements = document.getElementById('courseRequirements').value.trim();
    const modelType = document.querySelector('input[name="modelType"]:checked').value;
    
    // 显示加载指示器
    loadingIndicator.classList.remove('d-none');
    resultContainer.classList.add('d-none');
    generateBtn.disabled = true;
    
    try {
      // 调用API生成幻灯片
      const response = await fetch('/api/generate-slides', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          topic,
          studentLevel,
          courseRequirements,
          modelType
        })
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '生成幻灯片失败');
      }
      
      const data = await response.json();
      
      // 更新结果链接
      viewSlideLink.href = `/slidev/${data.filename}`;
      downloadPdfLink.href = `/api/export-pdf/${data.filename}`;
      editSlideLink.href = `/edit/${data.filename}`;
      
      // 显示结果
      resultContainer.classList.remove('d-none');
    } catch (error) {
      console.error('生成幻灯片错误:', error);
      alert(`错误: ${error.message}`);
    } finally {
      // 隐藏加载指示器
      loadingIndicator.classList.add('d-none');
      generateBtn.disabled = false;
    }
  });

  // 加载已有幻灯片列表（如果在我的课件页面）
  if (window.location.pathname === '/slides') {
    loadSlidesList();
  }

  // 获取幻灯片列表
  async function loadSlidesList() {
    const slidesListContainer = document.getElementById('slidesList');
    if (!slidesListContainer) return;
    
    try {
      const response = await fetch('/api/slides');
      if (!response.ok) {
        throw new Error('获取幻灯片列表失败');
      }
      
      const slides = await response.json();
      
      if (slides.length === 0) {
        slidesListContainer.innerHTML = '<div class="alert alert-info">暂无生成的课件</div>';
        return;
      }
      
      // 渲染幻灯片列表
      let html = '';
      slides.forEach(slide => {
        const createdDate = new Date(slide.createdAt).toLocaleString();
        html += `
          <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100">
              <div class="card-body">
                <h5 class="card-title">${formatFilename(slide.filename)}</h5>
                <p class="card-text text-muted small">创建于: ${createdDate}</p>
              </div>
              <div class="card-footer bg-white border-top-0">
                <div class="d-flex justify-content-between mb-2">
                  <a href="/slidev${slide.path}" class="btn btn-sm btn-primary" target="_blank">查看</a>
                  <a href="/api/export-pdf${slide.path}" class="btn btn-sm btn-secondary">下载PDF</a>
                  <a href="/edit${slide.path}" class="btn btn-sm btn-outline-primary">编辑</a>
                </div>
                <a href="/preview?file=${encodeURIComponent(slide.filename)}" class="btn btn-sm btn-success w-100">实时预览</a>
              </div>
            </div>
          </div>
        `;
      });
      
      slidesListContainer.innerHTML = `<div class="row">${html}</div>`;
    } catch (error) {
      console.error('加载幻灯片列表错误:', error);
      slidesListContainer.innerHTML = `<div class="alert alert-danger">加载幻灯片列表失败: ${error.message}</div>`;
    }
  }

  // 格式化文件名显示
  function formatFilename(filename) {
    // 移除时间戳和扩展名，将连字符替换为空格
    return filename
      .replace(/-\d+\.md$/, '')
      .replace(/-/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
});