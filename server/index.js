const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const { OpenAI } = require('openai');
const axios = require('axios');
const exportRoutes = require('./export');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件配置
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// 提供对导出目录的访问，用于下载PDF文件
app.use('/exports', express.static(path.join(__dirname, '../exports')));

// OpenAI配置
const configureOpenAI = () => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.warn('警告: 未设置OpenAI API密钥');
    return null;
  }
  return new OpenAI({ apiKey });
};

// 生成课件内容
async function generateSlidesWithOpenAI(topic, studentLevel, courseRequirements) {
  const openai = configureOpenAI();
  if (!openai) {
    throw new Error('OpenAI API未配置');
  }

  const prompt = `
    请为以下大学课程生成Slidev格式的Markdown幻灯片：
    课程主题：${topic}
    学生水平：${studentLevel}
    课程要求：${courseRequirements}
    
    生成的内容应包括：
    1. 引言和课程目标
    2. 核心概念解释
    3. 实例和应用场景
    4. 练习和思考问题
    5. 总结和延伸阅读
    
    请使用Slidev的Markdown格式，包括适当的分页、样式和布局。
    必须包含以下前置配置：
    ---
    theme: seriph
    background: https://source.unsplash.com/collection/94734566/1920x1080
    class: text-center
    highlighter: shiki
    drawings:
      persist: false
    transition: slide-left
    title: [课程标题]
    ---
  `;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4", // 可以根据需要更换为其他模型
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 4000,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API调用失败:', error);
    throw new Error(`生成课件失败: ${error.message}`);
  }
}

// 调用国内大模型API的示例函数
async function generateSlidesWithChineseModel(topic, studentLevel, courseRequirements, modelType) {
  // 这里是示例代码，需要根据实际使用的国内大模型API进行调整
  const apiEndpoints = {
    'wenxin': 'https://api.baidu.com/wenxin/v1/chat',
    'spark': 'https://api.xfyun.cn/v1/aiui/spark',
    'qianwen': 'https://api.aliyun.com/qianwen/v1/chat'
  };

  const apiKeys = {
    'wenxin': process.env.WENXIN_API_KEY,
    'spark': process.env.SPARK_API_KEY,
    'qianwen': process.env.QIANWEN_API_KEY
  };

  if (!apiEndpoints[modelType] || !apiKeys[modelType]) {
    throw new Error(`未配置${modelType}模型或API密钥`);
  }

  const prompt = `
    请为以下大学课程生成Slidev格式的Markdown幻灯片：
    课程主题：${topic}
    学生水平：${studentLevel}
    课程要求：${courseRequirements}
    
    生成的内容应包括：
    1. 引言和课程目标
    2. 核心概念解释
    3. 实例和应用场景
    4. 练习和思考问题
    5. 总结和延伸阅读
    
    请使用Slidev的Markdown格式，包括适当的分页、样式和布局。
  `;

  try {
    // 这里需要根据实际API调整请求格式
    const response = await axios.post(apiEndpoints[modelType], {
      prompt: prompt,
      api_key: apiKeys[modelType],
      max_tokens: 4000,
      temperature: 0.7
    });

    // 根据实际API响应格式调整
    return response.data.result || response.data.response || response.data.content;
  } catch (error) {
    console.error(`${modelType}模型API调用失败:`, error);
    throw new Error(`生成课件失败: ${error.message}`);
  }
}

// 保存生成的幻灯片内容到文件
async function saveSlidesToFile(content, filename = 'generated-slides.md') {
  const slidesDir = path.join(__dirname, '../slides');
  
  try {
    // 确保slides目录存在
    await fs.mkdir(slidesDir, { recursive: true });
    
    const filePath = path.join(slidesDir, filename);
    await fs.writeFile(filePath, content, 'utf8');
    
    return filePath;
  } catch (error) {
    console.error('保存幻灯片文件失败:', error);
    throw new Error(`保存幻灯片失败: ${error.message}`);
  }
}

// API路由

// 生成幻灯片
app.post('/api/generate-slides', async (req, res) => {
  try {
    const { topic, studentLevel, courseRequirements, modelType = 'openai' } = req.body;
    
    if (!topic || !studentLevel || !courseRequirements) {
      return res.status(400).json({ error: '缺少必要参数' });
    }
    
    let slidesContent;
    
    // 根据选择的模型类型调用不同的生成函数
    if (modelType === 'openai' || modelType === 'claude') {
      slidesContent = await generateSlidesWithOpenAI(topic, studentLevel, courseRequirements);
    } else {
      // 调用国内大模型
      slidesContent = await generateSlidesWithChineseModel(topic, studentLevel, courseRequirements, modelType);
    }
    
    // 生成唯一文件名
    const timestamp = Date.now();
    const filename = `${topic.replace(/\s+/g, '-').toLowerCase()}-${timestamp}.md`;
    
    // 保存生成的内容
    const filePath = await saveSlidesToFile(slidesContent, filename);
    
    res.json({
      success: true,
      filename,
      content: slidesContent,
      filePath: filePath.replace(/\\/g, '/')
    });
  } catch (error) {
    console.error('生成幻灯片失败:', error);
    res.status(500).json({ error: error.message || '服务器内部错误' });
  }
});

// 获取已生成的幻灯片列表
app.get('/api/slides', async (req, res) => {
  try {
    const slidesDir = path.join(__dirname, '../slides');
    
    // 确保目录存在
    await fs.mkdir(slidesDir, { recursive: true });
    
    const files = await fs.readdir(slidesDir);
    const mdFiles = files.filter(file => file.endsWith('.md'));
    
    const slidesList = await Promise.all(mdFiles.map(async (file) => {
      const filePath = path.join(slidesDir, file);
      const stats = await fs.stat(filePath);
      
      return {
        filename: file,
        path: `/slides/${file}`,
        createdAt: stats.birthtime,
        size: stats.size
      };
    }));
    
    res.json(slidesList);
  } catch (error) {
    console.error('获取幻灯片列表失败:', error);
    res.status(500).json({ error: error.message || '服务器内部错误' });
  }
});

// 获取特定幻灯片内容
app.get('/api/slides/:filename', async (req, res) => {
  try {
    const { filename } = req.params;
    const filePath = path.join(__dirname, '../slides', filename);
    
    const content = await fs.readFile(filePath, 'utf8');
    res.json({ filename, content });
  } catch (error) {
    console.error('获取幻灯片内容失败:', error);
    res.status(404).json({ error: '幻灯片不存在或无法读取' });
  }
});

// 使用导出路由
app.use('/api', exportRoutes);

// 路由处理
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.get('/slides', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/slides.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/about.html'));
});

app.get('/demos', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/demos.html'));
});

app.get('/edit/:filename', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/edit.html'));
});

app.get('/preview', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/preview.html'));
});

// 存储当前运行的Slidev进程
let currentSlidevProcess = null;

// 停止当前运行的Slidev进程
function stopCurrentSlidevProcess() {
  if (currentSlidevProcess) {
    try {
      process.kill(-currentSlidevProcess.pid, 'SIGTERM');
      console.log(`已停止Slidev进程 PID: ${currentSlidevProcess.pid}`);
    } catch (error) {
      console.error('停止Slidev进程失败:', error);
    }
    currentSlidevProcess = null;
  }
}

// Slidev 预览路由
app.get('/slidev/:filename', (req, res) => {
  const { filename } = req.params;
  
  // 停止当前运行的Slidev进程
  stopCurrentSlidevProcess();
  
  // 启动新的Slidev进程
  const { spawn } = require('child_process');
  const slidePath = path.join(__dirname, '../slides', filename);
  
  console.log(`启动Slidev预览: ${slidePath}`);
  
  // 使用项目中安装的slidev命令
  const slidevPath = path.join(__dirname, '../node_modules/.bin/slidev');
  
  currentSlidevProcess = spawn(slidevPath, [slidePath, '--port', '3030'], {
    detached: true,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  
  // 捕获输出用于调试
  currentSlidevProcess.stdout.on('data', (data) => {
    console.log(`Slidev输出: ${data}`);
  });
  
  currentSlidevProcess.stderr.on('data', (data) => {
    console.error(`Slidev错误: ${data}`);
  });
  
  // 等待Slidev服务器启动
  setTimeout(() => {
    res.redirect('http://localhost:3030');
  }, 2000);
});

// API端点：切换Slidev预览的文件
app.post('/api/switch-slidev', async (req, res) => {
  try {
    const { filename } = req.body;
    
    if (!filename) {
      return res.status(400).json({ error: '缺少文件名参数' });
    }
    
    const slidePath = path.join(__dirname, '../slides', filename);
    
    // 检查文件是否存在
    try {
      await fs.access(slidePath);
    } catch (error) {
      return res.status(404).json({ error: '幻灯片文件不存在' });
    }
    
    // 停止当前运行的Slidev进程
    stopCurrentSlidevProcess();
    
    // 启动新的Slidev进程
    const { spawn } = require('child_process');
    console.log(`切换Slidev预览到: ${slidePath}`);
    
    // 使用项目中安装的slidev命令
    const slidevPath = path.join(__dirname, '../node_modules/.bin/slidev');
    
    currentSlidevProcess = spawn(slidevPath, [slidePath, '--port', '3030'], {
      detached: true,
      stdio: ['ignore', 'pipe', 'pipe']
    });
    
    // 捕获输出用于调试
    currentSlidevProcess.stdout.on('data', (data) => {
      console.log(`Slidev输出: ${data}`);
    });
    
    currentSlidevProcess.stderr.on('data', (data) => {
      console.error(`Slidev错误: ${data}`);
    });
    
    // 等待Slidev服务器启动
    setTimeout(() => {
      res.json({ success: true, message: '已切换Slidev预览', previewUrl: 'http://localhost:3030' });
    }, 2000);
  } catch (error) {
    console.error('切换Slidev预览失败:', error);
    res.status(500).json({ error: error.message || '服务器内部错误' });
  }
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`Slidev 预览服务运行在 http://localhost:3030`);
});

module.exports = app;