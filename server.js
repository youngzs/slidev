const express = require('express');
const axios = require('axios');
const fs = require('fs').promises;
const path = require('path');
const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

const app = express();
app.use(express.json());
app.use(express.static('public'));

const PORT = process.env.PORT || 3000;

const LLM_CONFIGS = {
  openai: {
    url: 'https://api.openai.com/v1/chat/completions',
    headers: (apiKey) => ({
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    }),
    formatRequest: (prompt, model = 'gpt-4-turbo-preview') => ({
      model,
      messages: [
        {
          role: 'system',
          content: `你是一个专业的教育课件生成助手。基于用户提供的信息，生成符合Slidev格式的Markdown演示文稿。
确保内容：
1. 适合目标学生水平
2. 包含清晰的知识点讲解
3. 有适当的示例和练习
4. 使用Slidev的特性如代码高亮、动画、布局等
5. 每页幻灯片内容适中，不过于密集`
        },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 4000
    }),
    extractContent: (response) => response.data.choices[0].message.content
  },
  claude: {
    url: 'https://api.anthropic.com/v1/messages',
    headers: (apiKey) => ({
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'Content-Type': 'application/json'
    }),
    formatRequest: (prompt, model = 'claude-3-opus-20240229') => ({
      model,
      messages: [
        {
          role: 'user',
          content: `你是一个专业的教育课件生成助手。基于以下信息生成Slidev格式的Markdown演示文稿：\n\n${prompt}`
        }
      ],
      system: `生成符合Slidev格式的教育课件，确保：
1. 适合目标学生水平
2. 包含清晰的知识点讲解
3. 有适当的示例和练习
4. 使用Slidev的特性如代码高亮、动画、布局等
5. 每页幻灯片内容适中，不过于密集`,
      max_tokens: 4000
    }),
    extractContent: (response) => response.data.content[0].text
  },
  qwen: {
    url: 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation',
    headers: (apiKey) => ({
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    }),
    formatRequest: (prompt, model = 'qwen-max') => ({
      model,
      input: {
        messages: [
          {
            role: 'system',
            content: '你是一个专业的教育课件生成助手，精通Slidev格式的Markdown演示文稿制作。'
          },
          { role: 'user', content: prompt }
        ]
      },
      parameters: {
        temperature: 0.7,
        max_tokens: 4000
      }
    }),
    extractContent: (response) => response.data.output.text
  }
};

const generateSlidevPrompt = (userInput) => {
  const {
    subject,
    topic,
    studentLevel,
    duration,
    learningObjectives,
    studentBackground,
    specialRequirements
  } = userInput;

  return `
请为以下课程生成Slidev格式的演示文稿：

课程信息：
- 学科：${subject}
- 主题：${topic}
- 学生水平：${studentLevel}
- 课程时长：${duration}分钟
- 学习目标：${learningObjectives.join(', ')}
- 学生背景：${studentBackground}
- 特殊要求：${specialRequirements || '无'}

请生成包含以下结构的Slidev Markdown文件：
1. 标题页（包含课程信息）
2. 学习目标展示
3. 知识点讲解（根据学生水平调整深度）
4. 实例演示
5. 练习题目
6. 总结回顾
7. 作业布置

使用Slidev的特性增强演示效果，如：
- 代码高亮 (\`\`\`language)
- 动画效果 (v-click, v-after)
- 布局 (layout: two-cols, center, etc.)
- 图表支持 (mermaid)
- 数学公式 ($...$ 或 $$...$$)
`;
};

app.post('/api/generate-slides', async (req, res) => {
  try {
    const {
      userInput,
      llmProvider = 'openai',
      apiKey,
      model
    } = req.body;

    if (!apiKey) {
      return res.status(400).json({ error: 'API key is required' });
    }

    const config = LLM_CONFIGS[llmProvider];
    if (!config) {
      return res.status(400).json({ error: 'Unsupported LLM provider' });
    }

    const prompt = generateSlidevPrompt(userInput);
    
    const response = await axios.post(
      config.url,
      config.formatRequest(prompt, model),
      { headers: config.headers(apiKey) }
    );

    const slidevContent = config.extractContent(response);
    
    const timestamp = Date.now();
    const fileName = `slides_${timestamp}.md`;
    const filePath = path.join(__dirname, 'slides', fileName);
    
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, slidevContent);

    res.json({
      success: true,
      fileName,
      content: slidevContent,
      previewUrl: `/preview/${fileName}`
    });

  } catch (error) {
    console.error('Error generating slides:', error);
    res.status(500).json({
      error: 'Failed to generate slides',
      details: error.message
    });
  }
});

app.post('/api/export-pdf', async (req, res) => {
  try {
    const { fileName } = req.body;
    const slidePath = path.join(__dirname, 'slides', fileName);
    const pdfName = fileName.replace('.md', '.pdf');
    const pdfPath = path.join(__dirname, 'exports', pdfName);

    await fs.mkdir(path.dirname(pdfPath), { recursive: true });

    await execAsync(`npx slidev export ${slidePath} --output ${pdfPath} --pdf`);

    res.json({
      success: true,
      pdfUrl: `/exports/${pdfName}`
    });

  } catch (error) {
    console.error('Error exporting PDF:', error);
    res.status(500).json({
      error: 'Failed to export PDF',
      details: error.message
    });
  }
});

app.get('/api/preview/:fileName', async (req, res) => {
  try {
    const { fileName } = req.params;
    const slidePath = path.join(__dirname, 'slides', fileName);
    
    const { stdout } = await execAsync(`npx slidev --port 0 ${slidePath}`);
    const port = stdout.match(/localhost:(\d+)/)[1];
    
    res.json({
      previewUrl: `http://localhost:${port}`
    });

  } catch (error) {
    console.error('Error starting preview:', error);
    res.status(500).json({
      error: 'Failed to start preview',
      details: error.message
    });
  }
});

app.use('/exports', express.static(path.join(__dirname, 'exports')));
app.use('/slides', express.static(path.join(__dirname, 'slides')));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});