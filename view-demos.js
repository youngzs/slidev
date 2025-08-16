/**
 * 这个脚本用于启动Slidev服务器并展示如何查看生成的演示文件
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const http = require('http');

// 获取slides目录下的所有.md文件
const slidesDir = path.join(__dirname, 'slides');
const slideFiles = fs.readdirSync(slidesDir)
  .filter(file => file.endsWith('.md'))
  .map(file => file.replace('.md', ''));

console.log('\n===== Slidev AI教育平台演示文件 =====');
console.log('\n可用的演示文件:');
slideFiles.forEach((file, index) => {
  console.log(`${index + 1}. ${file}`);
});

console.log('\n===== 查看方式说明 =====');
console.log('\n1. 在线运行 (推荐用于交互式演示)');
console.log('   优点: - 支持所有Slidev的交互功能');
console.log('         - 可以使用演示者模式');
console.log('         - 可以实时编辑内容');
console.log('         - 支持动画和过渡效果');
console.log('   缺点: - 需要启动服务器');
console.log('         - 需要浏览器支持');

console.log('\n2. 导出为PDF (推荐用于分享和打印)');
console.log('   优点: - 不需要服务器即可查看');
console.log('         - 便于分享和存档');
console.log('         - 适合打印');
console.log('   缺点: - 失去交互性功能');
console.log('         - 动画效果无法展示');
console.log('         - 无法编辑内容');

console.log('\n===== 使用说明 =====');
console.log('\n在线查看演示:');
console.log('1. 运行命令: npx slidev slides/demo-文件名.md');
console.log('2. 在浏览器中打开: http://localhost:3030');

console.log('\n导出为PDF:');
console.log('1. 运行命令: npx slidev export slides/demo-文件名.md');
console.log('2. 在exports目录下查看生成的PDF文件');

// 创建一个简单的HTTP服务器来显示可用的演示文件
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  
  let html = `
  <!DOCTYPE html>
  <html>
  <head>
    <title>Slidev演示文件</title>
    <meta charset="utf-8">
    <style>
      body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
      h1 { color: #333; }
      .demo-list { list-style: none; padding: 0; }
      .demo-item { margin-bottom: 20px; padding: 15px; border: 1px solid #ddd; border-radius: 5px; }
      .demo-title { font-size: 18px; font-weight: bold; margin-bottom: 10px; }
      .demo-actions { display: flex; gap: 10px; margin-top: 15px; }
      .btn { display: inline-block; padding: 8px 15px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 4px; }
      .btn-secondary { background-color: #2196F3; }
      .comparison { display: flex; margin: 30px 0; }
      .comparison-col { flex: 1; padding: 15px; }
      .comparison-title { font-weight: bold; margin-bottom: 10px; text-align: center; }
      .pros-cons { list-style: none; padding: 0; }
      .pros-cons li { margin-bottom: 8px; padding-left: 20px; position: relative; }
      .pros-cons li:before { content: '✓'; position: absolute; left: 0; color: #4CAF50; }
      .cons li:before { content: '✗'; color: #F44336; }
    </style>
  </head>
  <body>
    <h1>Slidev AI教育平台演示文件</h1>
    
    <div class="comparison">
      <div class="comparison-col">
        <div class="comparison-title">在线运行 (推荐用于交互式演示)</div>
        <ul class="pros-cons">
          <li>支持所有Slidev的交互功能</li>
          <li>可以使用演示者模式</li>
          <li>可以实时编辑内容</li>
          <li>支持动画和过渡效果</li>
        </ul>
        <ul class="pros-cons cons">
          <li>需要启动服务器</li>
          <li>需要浏览器支持</li>
        </ul>
      </div>
      <div class="comparison-col">
        <div class="comparison-title">导出为PDF (推荐用于分享和打印)</div>
        <ul class="pros-cons">
          <li>不需要服务器即可查看</li>
          <li>便于分享和存档</li>
          <li>适合打印</li>
        </ul>
        <ul class="pros-cons cons">
          <li>失去交互性功能</li>
          <li>动画效果无法展示</li>
          <li>无法编辑内容</li>
        </ul>
      </div>
    </div>
    
    <h2>可用的演示文件:</h2>
    <ul class="demo-list">
  `;
  
  slideFiles.forEach(file => {
    html += `
      <li class="demo-item">
        <div class="demo-title">${file}</div>
        <div class="demo-actions">
          <a href="#" class="btn" onclick="alert('在终端中运行: npx slidev slides/${file}.md');">在线查看</a>
          <a href="#" class="btn btn-secondary" onclick="alert('在终端中运行: npx slidev export slides/${file}.md');">导出PDF</a>
        </div>
      </li>
    `;
  });
  
  html += `
    </ul>
    
    <h2>使用说明:</h2>
    <h3>在线查看演示:</h3>
    <ol>
      <li>在终端中运行: <code>npx slidev slides/demo-文件名.md</code></li>
      <li>在浏览器中打开: <code>http://localhost:3030</code></li>
    </ol>
    
    <h3>导出为PDF:</h3>
    <ol>
      <li>在终端中运行: <code>npx slidev export slides/demo-文件名.md</code></li>
      <li>在exports目录下查看生成的PDF文件</li>
    </ol>
  </body>
  </html>
  `;
  
  res.end(html);
});

// 启动服务器
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`\n演示文件查看器已启动: http://localhost:${PORT}`);
  console.log('使用上面的网页界面可以方便地查看和导出演示文件');
});

// 处理退出信号
process.on('SIGINT', () => {
  console.log('\n正在关闭服务器...');
  server.close(() => {
    console.log('服务器已关闭');
    process.exit(0);
  });
});