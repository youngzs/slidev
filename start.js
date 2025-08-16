const { spawn } = require('child_process');
const path = require('path');

// 启动Slidev服务
function startSlidev() {
  console.log('启动Slidev服务...');
  const slidevProcess = spawn('npx', ['slidev', '--port', '3030'], {
    stdio: 'inherit',
    shell: true
  });

  slidevProcess.on('error', (error) => {
    console.error('启动Slidev服务失败:', error);
  });

  slidevProcess.on('close', (code) => {
    if (code !== 0) {
      console.log(`Slidev服务已退出，退出码: ${code}`);
    }
  });

  return slidevProcess;
}

// 启动后端API服务
function startApiServer() {
  console.log('启动API服务器...');
  const serverProcess = spawn('node', ['server/index.js'], {
    stdio: 'inherit',
    shell: true
  });

  serverProcess.on('error', (error) => {
    console.error('启动API服务器失败:', error);
  });

  serverProcess.on('close', (code) => {
    if (code !== 0) {
      console.log(`API服务器已退出，退出码: ${code}`);
    }
  });

  return serverProcess;
}

// 主函数
function main() {
  console.log('Slidev AI 教育平台启动中...');
  
  // 启动两个服务
  const slidevProcess = startSlidev();
  const apiProcess = startApiServer();
  
  // 处理进程终止信号
  process.on('SIGINT', () => {
    console.log('接收到终止信号，正在关闭服务...');
    slidevProcess.kill();
    apiProcess.kill();
    process.exit(0);
  });
}

// 执行主函数
main();