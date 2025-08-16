---
theme: seriph
highlighter: shiki
drawings:
  persist: false
transition: slide-left
title: Python基础教程
---

# Python基础教程

面向初学者的Python编程入门

<div class="pt-12">
  <span class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    按空格键进入下一页 <carbon:arrow-right class="inline"/>
  </span>
</div>

<div class="abs-br m-6 flex gap-2">
  <a href="https://www.python.org" target="_blank" alt="Python官网"
    class="text-xl slidev-icon-btn opacity-50 !border-none !hover:text-white">
    <carbon-logo-python />
  </a>
</div>

---

# 什么是Python？

Python是一种高级、解释型、通用编程语言，以其简洁易读的语法而闻名。

<v-clicks>

- **易学易用**：语法简洁明了，适合初学者
- **解释型语言**：无需编译，直接运行代码
- **跨平台**：支持Windows、macOS、Linux等多种操作系统
- **丰富的库**：拥有大量标准库和第三方库
- **应用广泛**：Web开发、数据分析、人工智能、科学计算等

</v-clicks>

```python
# 一个简单的Python示例
print('Hello, World!')
```

---

# Python基本语法

<div grid="~ cols-2 gap-4">
<div>

## 变量和数据类型

```python
# 变量赋值
name = 'Alice'
age = 25
is_student = True

# 数据类型
print(type(name))      # <class 'str'>
print(type(age))       # <class 'int'>
print(type(is_student)) # <class 'bool'>

# 列表
fruits = ['苹果', '香蕉', '橙子']

# 字典
person = {
    'name': '张三',
    'age': 30,
    'city': '北京'
}
```

</div>
<div>

## 字符串操作

```python
# 字符串连接
first_name = '李'
last_name = '四'
full_name = first_name + last_name

# 字符串格式化
age = 25
message = f'{full_name}今年{age}岁'

# 字符串方法
text = 'python编程'
print(text.upper())    # PYTHON编程
print(text.capitalize()) # Python编程
print(len(text))       # 8
```

</div>
</div>

---

# 控制流

<div grid="~ cols-2 gap-4">
<div>

## 条件语句

```python
age = 20

if age < 18:
    print('未成年')
elif age >= 18 and age < 65:
    print('成年人')
else:
    print('老年人')

# 三元表达式
status = '成年' if age >= 18 else '未成年'
print(status)
```

</div>
<div>

## 循环

```python
# for循环
for i in range(5):
    print(i)  # 打印0到4

# 遍历列表
fruits = ['苹果', '香蕉', '橙子']
for fruit in fruits:
    print(fruit)

# while循环
count = 0
while count < 5:
    print(count)
    count += 1
```

</div>
</div>

---

# 函数

<div grid="~ cols-2 gap-4">
<div>

## 函数定义与调用

```python
# 定义函数
def greet(name):
    return f'你好，{name}！'

# 调用函数
message = greet('小明')
print(message)  # 输出: 你好，小明！

# 默认参数
def greet_with_time(name, time='早上'):
    return f'{time}好，{name}！'

print(greet_with_time('小红'))  # 早上好，小红！
print(greet_with_time('小蓝', '晚上'))  # 晚上好，小蓝！
```

</div>
<div>

## Lambda函数

```python
# Lambda表达式
add = lambda x, y: x + y
print(add(5, 3))  # 输出: 8

# 在高阶函数中使用
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x**2, numbers))
print(squared)  # [1, 4, 9, 16, 25]

even_numbers = list(filter(lambda x: x % 2 == 0, numbers))
print(even_numbers)  # [2, 4]
```

</div>
</div>

---

# 列表操作

<div grid="~ cols-2 gap-4">
<div>

## 列表基本操作

```python
# 创建列表
fruits = ['苹果', '香蕉', '橙子']

# 访问元素
print(fruits[0])  # 苹果
print(fruits[-1])  # 橙子

# 修改元素
fruits[1] = '梨'
print(fruits)  # ['苹果', '梨', '橙子']

# 添加元素
fruits.append('葡萄')
fruits.insert(1, '西瓜')
print(fruits)  # ['苹果', '西瓜', '梨', '橙子', '葡萄']
```

</div>
<div>

## 列表高级操作

```python
# 列表切片
numbers = [0, 1, 2, 3, 4, 5]
print(numbers[1:4])  # [1, 2, 3]
print(numbers[:3])   # [0, 1, 2]
print(numbers[3:])   # [3, 4, 5]
print(numbers[::2])  # [0, 2, 4]

# 列表推导式
squares = [x**2 for x in range(10)]
print(squares)  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

even_squares = [x**2 for x in range(10) if x % 2 == 0]
print(even_squares)  # [0, 4, 16, 36, 64]
```

</div>
</div>

---

# 文件操作

```python
# 写入文件
with open('example.txt', 'w', encoding='utf-8') as file:
    file.write('这是第一行\n')
    file.write('这是第二行\n')

# 读取文件
with open('example.txt', 'r', encoding='utf-8') as file:
    content = file.read()
    print(content)

# 逐行读取
with open('example.txt', 'r', encoding='utf-8') as file:
    for line in file:
        print(line.strip())  # strip()移除行尾的换行符

# 追加内容
with open('example.txt', 'a', encoding='utf-8') as file:
    file.write('这是追加的一行\n')
```

---

# 异常处理

```python
try:
    # 可能引发异常的代码
    number = int(input('请输入一个数字: '))
    result = 10 / number
    print(f'结果是: {result}')
    
except ValueError:
    # 处理ValueError异常
    print('输入无效，请输入一个数字')
    
except ZeroDivisionError:
    # 处理ZeroDivisionError异常
    print('不能除以零')
    
except Exception as e:
    # 处理其他所有异常
    print(f'发生错误: {e}')
    
else:
    # 如果没有异常发生，执行这里的代码
    print('计算成功完成')
    
finally:
    # 无论是否有异常，都会执行这里的代码
    print('异常处理结束')
```

---

# 模块和包

<div grid="~ cols-2 gap-4">
<div>

## 导入模块

```python
# 导入整个模块
import math
print(math.pi)  # 3.141592653589793
print(math.sqrt(16))  # 4.0

# 导入特定函数
from math import sqrt, pow
print(sqrt(16))  # 4.0
print(pow(2, 3))  # 8.0

# 使用别名
import math as m
print(m.pi)  # 3.141592653589793

from math import sqrt as square_root
print(square_root(16))  # 4.0
```

</div>
<div>

## 创建自己的模块

```python
# 文件: mymodule.py
def greet(name):
    return f'你好，{name}！'

def add(a, b):
    return a + b

PI = 3.14159
```

```python
# 在另一个文件中使用
import mymodule

print(mymodule.greet('小明'))  # 你好，小明！
print(mymodule.add(5, 3))  # 8
print(mymodule.PI)  # 3.14159

# 或者
from mymodule import greet, add, PI
```

</div>
</div>

---

# 面向对象编程

```python
# 定义类
class Person:
    # 类变量
    species = '人类'
    
    # 初始化方法
    def __init__(self, name, age):
        # 实例变量
        self.name = name
        self.age = age
    
    # 实例方法
    def greet(self):
        return f'你好，我是{self.name}，今年{self.age}岁'
    
    # 静态方法
    @staticmethod
    def is_adult(age):
        return age >= 18

# 创建实例
person1 = Person('张三', 25)
print(person1.name)  # 张三
print(person1.greet())  # 你好，我是张三，今年25岁
print(Person.species)  # 人类
print(Person.is_adult(20))  # True
```

---

# 继承和多态

```python
# 父类
class Animal:
    def __init__(self, name):
        self.name = name
    
    def speak(self):
        pass

# 子类
class Dog(Animal):
    def speak(self):
        return f'{self.name}说：汪汪！'

class Cat(Animal):
    def speak(self):
        return f'{self.name}说：喵喵！'

# 创建实例
dog = Dog('旺财')
cat = Cat('咪咪')

print(dog.speak())  # 旺财说：汪汪！
print(cat.speak())  # 咪咪说：喵喵！

# 多态
animals = [Dog('小黑'), Cat('小白'), Dog('大黄')]
for animal in animals:
    print(animal.speak())
```

---

# 常用标准库

<div grid="~ cols-2 gap-4">
<div>

## 日期和时间

```python
import datetime

# 获取当前日期和时间
now = datetime.datetime.now()
print(now)  # 2023-05-20 15:30:45.123456

# 格式化日期
print(now.strftime('%Y-%m-%d %H:%M:%S'))
# 2023-05-20 15:30:45

# 日期计算
future = now + datetime.timedelta(days=7)
print(future)  # 7天后的日期和时间
```

</div>
<div>

## 随机数

```python
import random

# 生成随机整数
print(random.randint(1, 10))  # 1到10之间的随机整数

# 随机选择
fruits = ['苹果', '香蕉', '橙子', '葡萄']
print(random.choice(fruits))  # 随机选择一个水果

# 打乱列表
numbers = [1, 2, 3, 4, 5]
random.shuffle(numbers)
print(numbers)  # 随机顺序的列表
```

</div>
</div>

---

# 总结

<v-clicks>

- Python是一种简洁、易读、功能强大的编程语言
- 基本语法包括变量、数据类型、控制流和函数
- 列表、字典等数据结构提供了灵活的数据处理能力
- 文件操作和异常处理是实际应用中的重要部分
- 模块和包系统使代码组织更加清晰
- 面向对象编程支持代码复用和扩展
- 丰富的标准库和第三方库生态系统

</v-clicks>

<div class="pt-12">
  <span class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    学习资源: Python官方文档, Real Python, W3Schools
  </span>
</div>

---

# 谢谢观看！

<div class="flex justify-center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" class="h-40" />
</div>

有问题？现在是提问的时间！

[Python官网](https://www.python.org) · [官方文档](https://docs.python.org/zh-cn/3/) · [示例代码](https://github.com/examples/python-examples)