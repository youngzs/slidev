---
theme: default
highlighter: shiki
drawings:
  persist: false
transition: slide-left
title: JavaScript基础教程
---

# JavaScript基础教程

面向初学者的JavaScript编程入门

<div class="pt-12">
  <span class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    按空格键进入下一页 <carbon:arrow-right class="inline"/>
  </span>
</div>

<div class="abs-br m-6 flex gap-2">
  <a href="https://github.com/slidevjs/slidev" target="_blank" alt="GitHub"
    class="text-xl slidev-icon-btn opacity-50 !border-none !hover:text-white">
    <carbon-logo-github />
  </a>
</div>

---

# 什么是JavaScript？

JavaScript是一种轻量级的解释型编程语言，最初被设计用来为网页添加交互性。

<v-clicks>

- **客户端脚本语言**：在用户的浏览器中运行
- **动态类型**：变量类型在运行时确定
- **面向对象**：支持对象和原型继承
- **函数式编程**：函数是一等公民
- **事件驱动**：通过事件响应用户交互

</v-clicks>

```js
// 一个简单的JavaScript示例
console.log('Hello, World!');
```

---

# JavaScript基本语法

<div grid="~ cols-2 gap-4">
<div>

## 变量声明

```js
// 使用let声明变量（推荐）
let name = 'John';

// 使用const声明常量
const PI = 3.14159;

// 使用var声明变量（旧语法）
var age = 25;
```

</div>
<div>

## 数据类型

```js
// 字符串
let str = 'Hello';

// 数字
let num = 42;

// 布尔值
let isActive = true;

// 数组
let fruits = ['Apple', 'Banana'];

// 对象
let person = {
  name: 'Alice',
  age: 30
};
```

</div>
</div>

---

# 控制流

<div grid="~ cols-2 gap-4">
<div>

## 条件语句

```js
let hour = new Date().getHours();
let greeting;

if (hour < 12) {
  greeting = '早上好';
} else if (hour < 18) {
  greeting = '下午好';
} else {
  greeting = '晚上好';
}

console.log(greeting);
```

</div>
<div>

## 循环

```js
// for循环
for (let i = 0; i < 5; i++) {
  console.log(`计数: ${i}`);
}

// while循环
let j = 0;
while (j < 5) {
  console.log(`计数: ${j}`);
  j++;
}

// 数组遍历
let colors = ['红', '绿', '蓝'];
colors.forEach(color => {
  console.log(color);
});
```

</div>
</div>

---

# 函数

<div grid="~ cols-2 gap-4">
<div>

## 函数声明

```js
// 函数声明
function greet(name) {
  return `你好，${name}！`;
}

// 函数表达式
const add = function(a, b) {
  return a + b;
};

// 箭头函数
const multiply = (a, b) => a * b;
```

</div>
<div>

## 函数调用

```js
// 调用函数
let message = greet('小明');
console.log(message); // 输出: 你好，小明！

let sum = add(5, 3);
console.log(sum); // 输出: 8

let product = multiply(4, 2);
console.log(product); // 输出: 8
```

</div>
</div>

---

# DOM操作

<div grid="~ cols-2 gap-4">
<div>

## 选择元素

```js
// 通过ID选择
const header = document.getElementById('header');

// 通过类名选择
const items = document.getElementsByClassName('item');

// 通过CSS选择器选择
const button = document.querySelector('.btn');
const links = document.querySelectorAll('a');
```

</div>
<div>

## 修改元素

```js
// 修改内容
element.textContent = '新文本';
element.innerHTML = '<span>HTML内容</span>';

// 修改属性
element.setAttribute('href', 'https://example.com');
element.style.color = 'blue';

// 添加/删除类
element.classList.add('active');
element.classList.remove('hidden');
```

</div>
</div>

---

# 事件处理

```js
// 添加点击事件监听器
const button = document.querySelector('#myButton');

button.addEventListener('click', function(event) {
  console.log('按钮被点击了！');
  console.log(event); // 事件对象
});

// 使用箭头函数
const input = document.querySelector('#myInput');

input.addEventListener('input', (event) => {
  console.log(`输入的值: ${event.target.value}`);
});

// 移除事件监听器
function handleClick() {
  console.log('处理点击');
}

button.addEventListener('click', handleClick);
// 之后移除
button.removeEventListener('click', handleClick);
```

---

# 异步JavaScript

<div grid="~ cols-2 gap-4">
<div>

## Promises

```js
const fetchData = () => {
  return new Promise((resolve, reject) => {
    // 异步操作
    setTimeout(() => {
      const success = true;
      if (success) {
        resolve('数据获取成功！');
      } else {
        reject('发生错误');
      }
    }, 2000);
  });
};

fetchData()
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

</div>
<div>

## Async/Await

```js
const getData = async () => {
  try {
    // 等待Promise完成
    const result = await fetchData();
    console.log(result);
    
    // 可以继续使用await
    const moreData = await fetchMoreData();
    console.log(moreData);
  } catch (error) {
    console.error('错误:', error);
  }
};

// 调用异步函数
getData();
```

</div>
</div>

---

# 现代JavaScript特性

<div grid="~ cols-2 gap-4">
<div>

## 解构赋值

```js
// 数组解构
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first); // 1
console.log(rest);  // [3, 4, 5]

// 对象解构
const { name, age, job = 'Developer' } = {
  name: '张三',
  age: 28
};
console.log(name); // '张三'
console.log(job);  // 'Developer'
```

</div>
<div>

## 模板字符串

```js
const name = '李四';
const greeting = `你好，${name}！`;

// 多行字符串
const multiline = `
  这是第一行
  这是第二行
  这是第三行
`;

// 带表达式
const a = 5;
const b = 10;
console.log(`${a} + ${b} = ${a + b}`);
```

</div>
</div>

---

# 总结

<v-clicks>

- JavaScript是一种功能强大的脚本语言，为网页添加交互性
- 基本语法包括变量、数据类型、控制流和函数
- DOM操作允许JavaScript修改网页内容和结构
- 事件处理使网页能够响应用户交互
- 异步编程（Promises, Async/Await）处理非阻塞操作
- 现代JavaScript引入了许多有用的新特性

</v-clicks>

<div class="pt-12">
  <span class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    学习资源: MDN Web Docs, JavaScript.info, W3Schools
  </span>
</div>

---

# 谢谢观看！

<div class="flex justify-center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" class="h-40" />
</div>

有问题？现在是提问的时间！

[在线文档](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript) · [示例代码](https://github.com/examples/js-examples)