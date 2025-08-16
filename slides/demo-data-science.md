---
theme: purplin
highlighter: shiki
drawings:
  persist: false
transition: fade
title: 数据科学入门
---

# 数据科学入门

探索数据的艺术与科学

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

# 什么是数据科学？

数据科学是一个跨学科领域，结合了统计学、计算机科学和领域专业知识，从数据中提取有价值的见解。

<v-clicks>

- **数据收集与清洗**：获取和准备数据
- **探索性数据分析**：理解数据特征和关系
- **统计建模**：应用统计方法解释数据
- **机器学习**：构建预测模型
- **数据可视化**：直观呈现数据和结果
- **业务应用**：将数据洞察转化为决策

</v-clicks>

<div class="absolute bottom-10">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" class="h-10 inline"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg" class="h-10 inline ml-2"/>
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" class="h-10 inline ml-2"/>
</div>

---

# 数据科学工作流程

<div class="grid grid-cols-3 gap-4 mt-10">
  <div class="flex flex-col items-center">
    <div class="rounded-full bg-blue-500 w-16 h-16 flex items-center justify-center text-white text-2xl font-bold">1</div>
    <div class="text-center mt-4 font-bold">数据收集</div>
    <div class="text-center text-sm mt-2">从各种来源获取原始数据</div>
  </div>
  <div class="flex flex-col items-center">
    <div class="rounded-full bg-green-500 w-16 h-16 flex items-center justify-center text-white text-2xl font-bold">2</div>
    <div class="text-center mt-4 font-bold">数据清洗</div>
    <div class="text-center text-sm mt-2">处理缺失值、异常值和格式问题</div>
  </div>
  <div class="flex flex-col items-center">
    <div class="rounded-full bg-yellow-500 w-16 h-16 flex items-center justify-center text-white text-2xl font-bold">3</div>
    <div class="text-center mt-4 font-bold">探索分析</div>
    <div class="text-center text-sm mt-2">理解数据分布和关系</div>
  </div>
  <div class="flex flex-col items-center">
    <div class="rounded-full bg-red-500 w-16 h-16 flex items-center justify-center text-white text-2xl font-bold">4</div>
    <div class="text-center mt-4 font-bold">特征工程</div>
    <div class="text-center text-sm mt-2">创建和选择有意义的特征</div>
  </div>
  <div class="flex flex-col items-center">
    <div class="rounded-full bg-purple-500 w-16 h-16 flex items-center justify-center text-white text-2xl font-bold">5</div>
    <div class="text-center mt-4 font-bold">建模与评估</div>
    <div class="text-center text-sm mt-2">构建和验证预测模型</div>
  </div>
  <div class="flex flex-col items-center">
    <div class="rounded-full bg-indigo-500 w-16 h-16 flex items-center justify-center text-white text-2xl font-bold">6</div>
    <div class="text-center mt-4 font-bold">部署与应用</div>
    <div class="text-center text-sm mt-2">将模型应用到实际问题中</div>
  </div>
</div>

---

# 数据收集与清洗

<div grid="~ cols-2 gap-4">
<div>

## 数据来源

- 结构化数据（数据库、CSV）
- 非结构化数据（文本、图像）
- API和Web爬虫
- 传感器和IoT设备
- 公开数据集

## 数据清洗挑战

- 缺失值处理
- 异常值检测
- 数据类型转换
- 重复数据删除
- 标准化和规范化

</div>
<div>

```python
# 使用Pandas进行数据清洗
import pandas as pd
import numpy as np

# 读取数据
df = pd.read_csv('data.csv')

# 检查缺失值
print(df.isnull().sum())

# 填充缺失值
df['age'].fillna(df['age'].median(), inplace=True)

# 处理异常值
Q1 = df['income'].quantile(0.25)
Q3 = df['income'].quantile(0.75)
IQR = Q3 - Q1
df = df[~((df['income'] < (Q1 - 1.5 * IQR)) | 
         (df['income'] > (Q3 + 1.5 * IQR)))]

# 数据类型转换
df['date'] = pd.to_datetime(df['date'])
```

</div>
</div>

---

# 探索性数据分析

<div grid="~ cols-2 gap-4">
<div>

## 描述性统计

```python
# 基本统计量
print(df.describe())

# 相关性分析
corr_matrix = df.corr()
import matplotlib.pyplot as plt
import seaborn as sns

plt.figure(figsize=(10, 8))
sns.heatmap(corr_matrix, annot=True, cmap='coolwarm')
plt.title('特征相关性矩阵')
plt.show()
```

</div>
<div>

## 数据可视化

```python
# 分布可视化
plt.figure(figsize=(12, 6))

plt.subplot(1, 2, 1)
sns.histplot(df['age'], kde=True)
plt.title('年龄分布')

plt.subplot(1, 2, 2)
sns.boxplot(x='gender', y='income', data=df)
plt.title('不同性别的收入分布')

plt.tight_layout()
plt.show()

# 时间序列
time_data = df.groupby(df['date'].dt.month)['sales'].sum()
plt.figure(figsize=(10, 6))
plt.plot(time_data.index, time_data.values)
plt.title('月度销售趋势')
plt.xlabel('月份')
plt.ylabel('销售额')
plt.show()
```

</div>
</div>

---

# 特征工程

<div grid="~ cols-2 gap-4">
<div>

## 特征创建

```python
# 日期特征
df['year'] = df['date'].dt.year
df['month'] = df['date'].dt.month
df['day_of_week'] = df['date'].dt.dayofweek
df['is_weekend'] = df['day_of_week'].isin([5, 6]).astype(int)

# 数值特征
df['age_squared'] = df['age'] ** 2
df['bmi'] = df['weight'] / ((df['height']/100) ** 2)

# 分类特征
df['income_group'] = pd.cut(df['income'], 
                          bins=[0, 30000, 60000, 100000, float('inf')],
                          labels=['Low', 'Medium', 'High', 'Very High'])
```

</div>
<div>

## 特征选择与转换

```python
# 特征编码
from sklearn.preprocessing import OneHotEncoder

categorical_cols = ['gender', 'education', 'occupation']
encoder = OneHotEncoder(sparse=False, drop='first')
encoded_cats = encoder.fit_transform(df[categorical_cols])
encoded_df = pd.DataFrame(encoded_cats, 
                         columns=encoder.get_feature_names_out(categorical_cols))

# 特征缩放
from sklearn.preprocessing import StandardScaler

numeric_cols = ['age', 'income', 'experience']
scaler = StandardScaler()
df[numeric_cols] = scaler.fit_transform(df[numeric_cols])

# 特征选择
from sklearn.feature_selection import SelectKBest, f_classif

X = df.drop('target', axis=1)
y = df['target']
selector = SelectKBest(f_classif, k=10)
X_selected = selector.fit_transform(X, y)
```

</div>
</div>

---

# 机器学习模型

<div grid="~ cols-2 gap-4">
<div>

## 监督学习

- **分类**：预测类别
  - 逻辑回归
  - 决策树
  - 随机森林
  - 支持向量机
  - 神经网络

- **回归**：预测数值
  - 线性回归
  - 岭回归
  - 决策树回归
  - 随机森林回归
  - 梯度提升回归

</div>
<div>

## 无监督学习

- **聚类**：发现数据分组
  - K-均值聚类
  - 层次聚类
  - DBSCAN

- **降维**：减少特征数量
  - 主成分分析 (PCA)
  - t-SNE
  - UMAP

- **异常检测**：识别异常值
  - 隔离森林
  - 单类SVM
  - 自编码器

</div>
</div>

---

# 模型训练与评估

<div grid="~ cols-2 gap-4">
<div>

## 训练与验证

```python
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

# 划分训练集和测试集
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42)

# 训练模型
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# 预测
y_pred = model.predict(X_test)

# 评估
accuracy = accuracy_score(y_test, y_pred)
print(f'准确率: {accuracy:.4f}')
print(classification_report(y_test, y_pred))
```

</div>
<div>

## 交叉验证与超参数调优

```python
from sklearn.model_selection import cross_val_score, GridSearchCV

# 交叉验证
cv_scores = cross_val_score(model, X, y, cv=5)
print(f'交叉验证分数: {cv_scores}')
print(f'平均分数: {cv_scores.mean():.4f}')

# 超参数调优
param_grid = {
    'n_estimators': [50, 100, 200],
    'max_depth': [None, 10, 20, 30],
    'min_samples_split': [2, 5, 10],
    'min_samples_leaf': [1, 2, 4]
}

grid_search = GridSearchCV(RandomForestClassifier(random_state=42),
                          param_grid=param_grid,
                          cv=5,
                          scoring='accuracy')
grid_search.fit(X, y)

print(f'最佳参数: {grid_search.best_params_}')
print(f'最佳分数: {grid_search.best_score_:.4f}')
```

</div>
</div>

---

# 深度学习基础

<div grid="~ cols-2 gap-4">
<div>

## 神经网络结构

- **输入层**：接收原始数据
- **隐藏层**：提取特征和模式
- **输出层**：产生预测结果
- **激活函数**：ReLU, Sigmoid, Tanh
- **损失函数**：衡量预测误差
- **优化器**：更新网络权重

</div>
<div>

## 使用TensorFlow/Keras构建神经网络

```python
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Dropout

# 构建神经网络
model = Sequential([
    Dense(128, activation='relu', input_shape=(X_train.shape[1],)),
    Dropout(0.2),
    Dense(64, activation='relu'),
    Dropout(0.2),
    Dense(1, activation='sigmoid')
])

# 编译模型
model.compile(optimizer='adam',
              loss='binary_crossentropy',
              metrics=['accuracy'])

# 训练模型
history = model.fit(
    X_train, y_train,
    epochs=50,
    batch_size=32,
    validation_split=0.2,
    verbose=1
)

# 评估模型
test_loss, test_acc = model.evaluate(X_test, y_test)
print(f'测试准确率: {test_acc:.4f}')
```

</div>
</div>

---

# 数据可视化最佳实践

<div grid="~ cols-2 gap-4">
<div>

## 可视化类型选择

- **分布**：直方图、密度图、箱线图
- **关系**：散点图、热图、对比图
- **组成**：饼图、堆叠条形图、树状图
- **比较**：条形图、雷达图、平行坐标图
- **趋势**：折线图、面积图、热力图
- **地理**：地图、等值线图

</div>
<div>

## 可视化设计原则

- **简洁性**：避免视觉混乱
- **清晰性**：确保信息易于理解
- **准确性**：不歪曲数据
- **目的性**：服务于特定分析目标
- **上下文**：提供必要的背景信息
- **色彩**：使用合适的配色方案
- **交互性**：允许用户探索数据

</div>
</div>

<div class="mt-4">

```python
# 创建高质量可视化
import matplotlib.pyplot as plt
import seaborn as sns

plt.figure(figsize=(12, 8))
sns.set_style('whitegrid')
sns.set_context('talk')

# 创建子图
fig, axes = plt.subplots(2, 2, figsize=(14, 10))

# 添加标题和标签
plt.suptitle('销售数据分析', fontsize=20)
axes[0, 0].set_title('月度销售趋势')
axes[0, 0].set_xlabel('月份')
axes[0, 0].set_ylabel('销售额（万元）')

# 添加图例和注释
plt.legend(title='产品类别', loc='best')
axes[0, 1].annotate('销售高峰', xy=(11, 250), xytext=(8, 300),
                  arrowprops=dict(facecolor='black', shrink=0.05))

# 调整布局和保存
plt.tight_layout(rect=[0, 0, 1, 0.96])
plt.savefig('sales_analysis.png', dpi=300, bbox_inches='tight')
```

</div>

---

# 数据科学项目案例

<div grid="~ cols-2 gap-4">
<div>

## 客户流失预测

- **业务问题**：预测哪些客户可能流失
- **数据**：客户信息、交易历史、服务使用情况
- **方法**：
  1. 特征工程：RFM分析、客户行为指标
  2. 模型：随机森林、XGBoost
  3. 解释：SHAP值分析重要特征
- **结果**：提前识别高风险客户，实施挽留策略

</div>
<div>

## 销售预测

- **业务问题**：预测未来3个月的销售额
- **数据**：历史销售记录、促销活动、季节因素
- **方法**：
  1. 时间序列分解：趋势、季节性、残差
  2. 特征：滞后特征、移动平均、节假日标记
  3. 模型：ARIMA、Prophet、LSTM
- **结果**：优化库存管理和资源分配

</div>
</div>

---

# 数据科学的伦理考量

<v-clicks>

- **数据隐私**：保护个人信息，遵守GDPR等法规
- **算法偏见**：识别和减少模型中的偏见和歧视
- **透明度**：确保模型决策过程可解释
- **公平性**：确保算法结果对不同群体公平
- **安全性**：防止数据滥用和恶意攻击
- **知情同意**：明确数据收集和使用目的
- **社会影响**：考虑算法决策的广泛社会后果

</v-clicks>

<div class="pt-6">

```python
# 检测和减轻算法偏见的示例
from aif360.datasets import BinaryLabelDataset
from aif360.metrics import BinaryLabelDatasetMetric
from aif360.algorithms.preprocessing import Reweighing

# 创建数据集对象
bld = BinaryLabelDataset(df=df, label_names=['target'], 
                        protected_attribute_names=['gender'])

# 计算偏见指标
metrics = BinaryLabelDatasetMetric(bld, unprivileged_groups=[{'gender': 0}],
                                 privileged_groups=[{'gender': 1}])
print(f'统计均等差异: {metrics.statistical_parity_difference()}')
print(f'差异影响率: {metrics.disparate_impact()}')

# 应用偏见缓解算法
rw = Reweighing(unprivileged_groups=[{'gender': 0}],
               privileged_groups=[{'gender': 1}])
df_transformed = rw.fit_transform(bld)
```

</div>

---

# 数据科学职业发展

<div grid="~ cols-2 gap-4">
<div>

## 角色与职责

- **数据分析师**：数据清洗、分析和可视化
- **数据科学家**：高级分析、模型构建和解释
- **机器学习工程师**：模型部署和优化
- **数据工程师**：数据管道和基础设施
- **商业智能分析师**：业务洞察和报告
- **研究科学家**：开发新算法和方法

</div>
<div>

## 技能要求

- **编程**：Python, R, SQL
- **统计学**：概率论、假设检验、回归分析
- **机器学习**：监督/无监督学习、深度学习
- **数据可视化**：Matplotlib, Seaborn, Tableau
- **领域知识**：特定行业的业务理解
- **沟通能力**：向非技术人员解释复杂概念
- **工具**：Jupyter, Git, Docker, Cloud平台

</div>
</div>

---

# 总结

<v-clicks>

- 数据科学是一个多学科领域，结合统计学、计算机科学和领域知识
- 数据科学工作流程包括数据收集、清洗、分析、建模和应用
- 特征工程是构建有效模型的关键步骤
- 机器学习和深度学习提供了强大的预测和分类能力
- 数据可视化帮助理解数据和传达结果
- 伦理考量在数据科学实践中至关重要
- 数据科学提供了广泛的职业发展机会

</v-clicks>

<div class="pt-12">
  <span class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    学习资源: Kaggle, DataCamp, Coursera, edX
  </span>
</div>

---

# 谢谢观看！

<div class="flex justify-center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" class="h-20 mx-2" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" class="h-20 mx-2" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" class="h-20 mx-2" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" class="h-20 mx-2" />
</div>

有问题？现在是提问的时间！

[数据科学资源](https://www.kaggle.com) · [Python数据科学](https://pandas.pydata.org) · [机器学习](https://scikit-learn.org)