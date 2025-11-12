# 快速开始指南

本指南将帮助你快速启动个人博客项目。

## 前置要求

- Node.js 18+ 已安装
- npm 或 yarn 包管理器
- Supabase 账号（免费）
- Netlify 账号（可选，用于部署）

## 5 分钟快速启动

### 1. 安装依赖

```bash
npm install
```

### 2. 设置 Supabase

1. 访问 [Supabase](https://supabase.com) 并创建新项目
2. 在 SQL Editor 中执行 `supabase/schema.sql`
3. 在 Settings > API 中获取 URL 和 anon key

详细步骤请参考 [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

### 3. 配置环境变量

创建 `.env` 文件：

```bash
# Windows
copy env.example .env

# Mac/Linux
cp env.example .env
```

编辑 `.env` 文件，填入你的 Supabase 凭证。

### 4. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看网站！

## 项目功能

✅ 3 个独立页面：
- 首页（文章列表）
- 文章详情页
- 关于我页面

✅ 4 张数据表：
- categories（分类）
- posts（文章）
- comments（评论）
- profiles（个人信息）

✅ 完整功能：
- 文章列表展示
- 分类筛选
- 文章详情查看
- 评论功能
- 响应式设计

## 部署到 Netlify

### 方法 1: 通过 GitHub 部署（推荐）

1. 将代码推送到 GitHub
2. 登录 [Netlify](https://netlify.com)
3. 点击 "Add new site" > "Import an existing project"
4. 选择你的 GitHub 仓库
5. 配置构建设置：
   - Build command: `npm run build`
   - Publish directory: `dist`
6. 添加环境变量：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. 点击 "Deploy site"

### 方法 2: 使用 Netlify CLI

```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 部署
netlify deploy --prod
```

## 添加内容

### 添加文章

1. 在 Supabase 控制台，进入 Table Editor
2. 选择 `posts` 表
3. 点击 "Insert row"
4. 填写：
   - title: 文章标题
   - content: 文章内容（支持 HTML）
   - excerpt: 文章摘要
   - category_id: 选择分类 ID（从 categories 表获取）
   - cover_image: 封面图片 URL（可选）

### 添加分类

1. 在 Table Editor 中选择 `categories` 表
2. 点击 "Insert row"
3. 填写：
   - name: 分类名称
   - description: 分类描述
   - color: 颜色代码（如 #3B82F6）

### 更新个人信息

1. 在 Table Editor 中选择 `profiles` 表
2. 编辑现有记录
3. 更新：
   - name: 姓名
   - bio: 个人简介
   - email: 邮箱
   - location: 位置
   - website: 网站链接
   - avatar: 头像 URL

## 自定义样式

项目使用 Tailwind CSS，你可以在以下文件中自定义：

- `tailwind.config.js` - Tailwind 配置
- `src/index.css` - 全局样式
- 各个组件文件中的 className

## 故障排除

### 页面空白

- 检查浏览器控制台错误
- 确认 Supabase 环境变量正确
- 确认数据库表已创建

### 无法加载数据

- 检查 Supabase RLS 策略
- 确认网络连接正常
- 查看 Supabase 日志

### 构建失败

- 确认所有依赖已安装：`npm install`
- 检查 Node.js 版本：`node -v`（需要 18+）
- 清除缓存：`rm -rf node_modules package-lock.json && npm install`

## 下一步

- 📖 阅读 [README.md](./README.md) 了解项目详情
- 🔧 阅读 [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) 了解 Supabase 设置
- 🎨 自定义网站样式和内容
- 🚀 部署到 Netlify

## 需要帮助？

- 查看 Supabase 文档：https://supabase.com/docs
- 查看 Netlify 文档：https://docs.netlify.com
- 查看 React 文档：https://react.dev

