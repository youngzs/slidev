---
theme: seriph
background: https://source.unsplash.com/collection/94734566/1920x1080
class: text-center
highlighter: shiki
drawings:
  persist: false
transition: slide-left
title: Slidev AI 教育平台示例
---

# Slidev AI 教育平台

基于大模型的智能课件生成系统

<div class="pt-12">
  <span @click="$slidev.nav.next" class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    按空格键进入下一页 <carbon:arrow-right class="inline"/>
  </span>
</div>

<div class="abs-br m-6 flex gap-2">
  <button @click="$slidev.nav.openInEditor()" title="在编辑器中打开">
    <carbon:edit />
  </button>
  <a href="https://github.com/slidevjs/slidev" target="_blank" alt="GitHub" title="在GitHub上查看源码">
    <carbon-logo-github />
  </a>
</div>

<!--
这是演示文稿的注释部分，不会在幻灯片中显示。
-->

---

# 什么是 Slidev AI 教育平台？

Slidev AI 教育平台是一个结合大模型与Slidev的自动化课件生成系统，专为大学教师和学生设计。

<v-clicks>

- 📝 **AI驱动** - 利用GPT-5、Claude 4.1等先进大模型自动生成课件
- 🎨 **个性化定制** - 根据学生能力和课程需求定制内容和难度
- 🧑‍💻 **开发者友好** - 支持Markdown语法，易于修改和版本控制
- 🤹 **互动性强** - 支持各种互动元素和动画效果
- 🎥 **多格式导出** - 支持在线查看和PDF导出
- 💻 **跨平台** - 基于Web技术，支持各种设备访问

</v-clicks>

<!--
您可以按 'h' 键查看幻灯片的帮助信息。
-->

---

# 使用流程

<div grid="~ cols-2 gap-4">
<div>

## 教师使用流程

1. 输入课程主题和教学目标
2. 指定学生群体特点和知识水平
3. 选择课件风格和互动元素
4. AI自动生成初始课件
5. 教师审核并按需修改
6. 导出或在线分享给学生

</div>
<div>

## 学生使用流程

1. 输入学习主题和个人能力水平
2. 指定学习目标和偏好的学习方式
3. AI生成个性化学习材料
4. 在线查看或下载PDF版本
5. 根据学习进度反馈调整内容

</div>
</div>

---

# AI 模型集成

<div grid="~ cols-2 gap-4">
<div>

## 支持的模型

- **OpenAI GPT系列**
  - GPT-4
  - GPT-5
- **Anthropic Claude系列**
  - Claude 3 Opus
  - Claude 4.1
- **国内大模型**
  - 文心一言
  - 讯飞星火
  - 通义千问

</div>
<div>

## 模型能力

- 理解教育领域专业术语和概念
- 生成符合教学大纲的结构化内容
- 根据学生能力调整内容难度
- 创建引人入胜的教学案例和比喻
- 生成适合幻灯片格式的简洁表达
- 提供多样化的练习和思考问题

</div>
</div>

---

# 代码示例 - 如何调用AI生成课件

```js
// 调用OpenAI API生成课件内容
async function generateSlides(topic, studentLevel, courseRequirements) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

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

  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
    max_tokens: 4000,
  });

  return response.choices[0].message.content;
}
```

---

# 商业模式

<div grid="~ cols-2 gap-4">
<div>

## 目标用户

- **高校教师**
  - 自动生成符合教学大纲的课件
  - 节省备课时间，提高教学质量

- **大学生**
  - 根据个人学习能力生成定制化学习材料
  - 提高学习效率和理解深度

</div>
<div>

## 收费模式

- **基础版**：每月限量生成，基本模型支持
- **专业版**：无限生成，全部模型支持，高级定制
- **机构版**：多用户账号，API集成，数据分析

收费主要用于覆盖大模型API调用成本和平台维护费用。

</div>
</div>

---
class: px-20
---

# 谢谢观看

[在线体验 Slidev AI 教育平台](https://example.com) · [GitHub](https://github.com/slidev/slidev-ai-edu)

<div class="abs-br m-6 flex gap-2">
  <button @click="$slidev.nav.openInEditor()" title="在编辑器中打开">
    <carbon:edit />
  </button>
  <a href="https://github.com/slidevjs/slidev" target="_blank" alt="GitHub" title="在GitHub上查看源码">
    <carbon-logo-github />
  </a>
</div>