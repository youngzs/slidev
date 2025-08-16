const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const { exec } = require('child_process');
const util = require('util');

const execPromise = util.promisify(exec);
const router = express.Router();

// 导出PDF
router.get('/export-pdf/:filename', async (req, res) => {
  try {
    const { filename } = req.params;
    const slidesDir = path.join(__dirname, '../slides');
    const slidePath = path.join(slidesDir, filename);
    const outputDir = path.join(__dirname, '../exports');
    const outputPath = path.join(outputDir, filename.replace('.md', '.pdf'));
    
    // 检查文件是否存在
    try {
      await fs.access(slidePath);
    } catch (error) {
      return res.status(404).json({ error: '幻灯片文件不存在' });
    }
    
    // 确保导出目录存在
    await fs.mkdir(outputDir, { recursive: true });
    
    // 使用Slidev CLI导出PDF
    const slidevPath = path.join(__dirname, '../node_modules/.bin/slidev');
    const command = `"${slidevPath}" export "${slidePath}" --output "${outputPath}"`;
    
    console.log(`执行导出命令: ${command}`);
    
    try {
      await execPromise(command);
      
      // 检查PDF是否生成成功
      await fs.access(outputPath);
      
      // 发送PDF文件
      res.download(outputPath, filename.replace('.md', '.pdf'), (err) => {
        if (err) {
          console.error('下载PDF文件失败:', err);
          res.status(500).json({ error: '下载PDF文件失败' });
        }
      });
    } catch (error) {
      console.error('导出PDF失败:', error);
      res.status(500).json({ error: `导出PDF失败: ${error.message}` });
    }
  } catch (error) {
    console.error('处理PDF导出请求失败:', error);
    res.status(500).json({ error: error.message || '服务器内部错误' });
  }
});

// 导出当前正在预览的幻灯片为PDF
router.post('/export-current-pdf', async (req, res) => {
  try {
    const { filename } = req.body;
    
    if (!filename) {
      return res.status(400).json({ error: '缺少文件名参数' });
    }
    
    const slidesDir = path.join(__dirname, '../slides');
    const slidePath = path.join(slidesDir, filename);
    const outputDir = path.join(__dirname, '../exports');
    const outputPath = path.join(outputDir, filename.replace('.md', '.pdf'));
    
    // 检查文件是否存在
    try {
      await fs.access(slidePath);
    } catch (error) {
      return res.status(404).json({ error: '幻灯片文件不存在' });
    }
    
    // 确保导出目录存在
    await fs.mkdir(outputDir, { recursive: true });
    
    // 使用Slidev CLI导出PDF
    const slidevPath = path.join(__dirname, '../node_modules/.bin/slidev');
    const command = `"${slidevPath}" export "${slidePath}" --output "${outputPath}"`;
    
    console.log(`执行导出命令: ${command}`);
    
    try {
      await execPromise(command);
      
      // 检查PDF是否生成成功
      await fs.access(outputPath);
      
      // 返回PDF文件的URL
      const pdfUrl = `/exports/${filename.replace('.md', '.pdf')}`;
      res.json({ success: true, pdfUrl });
    } catch (error) {
      console.error('导出PDF失败:', error);
      res.status(500).json({ error: `导出PDF失败: ${error.message}` });
    }
  } catch (error) {
    console.error('处理PDF导出请求失败:', error);
    res.status(500).json({ error: error.message || '服务器内部错误' });
  }
});

// 更新幻灯片内容
router.put('/slides/:filename', async (req, res) => {
  try {
    const { filename } = req.params;
    const { content } = req.body;
    
    if (!content) {
      return res.status(400).json({ error: '缺少内容参数' });
    }
    
    const slidesDir = path.join(__dirname, '../slides');
    const filePath = path.join(slidesDir, filename);
    
    // 检查文件是否存在
    try {
      await fs.access(filePath);
    } catch (error) {
      return res.status(404).json({ error: '幻灯片文件不存在' });
    }
    
    // 保存更新的内容
    await fs.writeFile(filePath, content, 'utf8');
    
    res.json({ success: true, message: '幻灯片已更新' });
  } catch (error) {
    console.error('更新幻灯片内容失败:', error);
    res.status(500).json({ error: error.message || '服务器内部错误' });
  }
});

module.exports = router;