# 智能报账系统

一个功能完整、美观的在线报账管理系统，支持记录、编辑、删除支出，并提供统计功能。

## 功能特性

✨ **统计面板**：显示总支出、记录数、平均支出
📝 **添加记录**：支持日期、类别、描述和金额
✏️ **编辑记录**：随时修改已添加的报账记录
🗑️ **删除记录**：单个删除或清空所有记录
💾 **数据持久化**：使用 localStorage 保存数据
🎨 **精美设计**：渐变色背景、卡片式布局、流畅动画
📱 **响应式设计**：完美适配电脑和手机

## 部署到 GitHub Pages 步骤

### 第一步：在 GitHub 上创建仓库

1. 访问 [GitHub](https://github.com) 并登录
2. 点击右上角的 **+** → **New repository**
3. 填写仓库名称（例如：`expense-tracker`）
4. 选择 **Public** 或 **Private**（都支持 GitHub Pages）
5. **不要**勾选 "Initialize this repository with a README"
6. 点击 **Create repository**

### 第二步：将代码推送到 GitHub

在终端中执行以下命令（替换为你的 GitHub 用户名和仓库名）：

```bash
# 配置你的 GitHub 信息
git config user.name "你的GitHub用户名"
git config user.email "你的GitHub邮箱"

# 提交代码
git commit -m "Initial commit: Expense tracker app"

# 添加远程仓库
git remote add origin https://github.com/你的用户名/你的仓库名.git

# 推送代码
git branch -M main
git push -u origin main
```

### 第三步：启用 GitHub Pages

1. 进入你的 GitHub 仓库页面
2. 点击 **Settings**（设置）
3. 在左侧菜单中找到 **Pages**（位于 "Code and automation" 下）
4. 在 **Build and deployment** 部分：
   - **Source** 选择：`Deploy from a branch`
   - **Branch** 选择：`main` 分支，文件夹选择 `/ (root)`
5. 点击 **Save**
6. 等待 1-2 分钟，GitHub 会自动部署你的网站

### 第四步：访问你的网站

部署完成后，你可以在 **Settings > Pages** 页面看到你的网站地址，通常是：
```
https://你的用户名.github.io/你的仓库名/
```

## 本地运行

如果你想在本地运行这个项目：

```bash
# 使用 Python
python3 -m http.server 8000
# 然后在浏览器访问 http://localhost:8000

# 或者使用 Node.js (需要先安装 http-server)
npx http-server -p 8000
```

## 使用说明

1. **添加记录**：填写日期、选择类别、输入描述和金额，点击"添加记录"
2. **编辑记录**：点击记录右侧的"编辑"按钮
3. **删除记录**：点击记录右侧的"删除"按钮
4. **清空所有**：点击记录列表上方的"清空所有"按钮
5. **数据保存**：所有数据自动保存在浏览器中

## 技术栈

- HTML5
- CSS3
- 原生 JavaScript (ES6+)
- LocalStorage 数据存储

## 许可证

MIT License
