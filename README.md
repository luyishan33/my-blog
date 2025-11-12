# 个人博客网站

这是一个使用 Supabase 和 Netlify 构建的个人博客网站项目。

## 项目特性

- ✨ 现代化的 React + Vite 前端框架
- 🗄️ Supabase 作为后端服务和数据库
- 🚀 Netlify 自动部署
- 📱 响应式设计，支持移动端
- 🎨 使用 Tailwind CSS 构建美观的界面
- 💬 文章评论功能
- 📂 文章分类管理

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **路由**: React Router
- **样式**: Tailwind CSS
- **后端服务**: Supabase
- **部署平台**: Netlify

## 数据库设计

项目包含 4 张数据表：

1. **categories** - 文章分类表
   - id (UUID)
   - name (分类名称)
   - description (分类描述)
   - color (分类颜色)
   - created_at, updated_at

2. **posts** - 文章表
   - id (UUID)
   - title (文章标题)
   - content (文章内容)
   - excerpt (文章摘要)
   - cover_image (封面图片)
   - category_id (分类ID，外键)
   - view_count (浏览次数)
   - created_at, updated_at

3. **comments** - 评论表
   - id (UUID)
   - post_id (文章ID，外键)
   - author_name (评论者姓名)
   - content (评论内容)
   - created_at

4. **profiles** - 个人信息表
   - id (UUID)
   - name (姓名)
   - bio (个人简介)
   - avatar (头像URL)
   - email (邮箱)
   - location (位置)
   - website (网站)
   - created_at, updated_at

## 页面结构

1. **首页** (`/`) - 显示文章列表，支持分类筛选
2. **文章详情页** (`/post/:id`) - 显示文章详细内容和评论
3. **关于我页面** (`/about`) - 显示个人信息和博客统计

## 安装和运行

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd work2
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置 Supabase

1. 在 [Supabase](https://supabase.com) 创建一个新项目
2. 在 Supabase 控制台的 SQL Editor 中执行 `supabase/schema.sql` 文件中的 SQL 脚本
3. 在 Supabase 控制台的 Settings > API 中获取你的项目 URL 和 anon key
4. 复制 `.env.example` 文件为 `.env`，并填入你的 Supabase 凭证：

```bash
cp .env.example .env
```

编辑 `.env` 文件：
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. 运行开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看网站

### 5. 构建生产版本

```bash
npm run build
```

## 部署到 Netlify

### 方法 1: 通过 Netlify 网站部署

1. 将代码推送到 GitHub
2. 登录 [Netlify](https://netlify.com)
3. 点击 "New site from Git"
4. 选择你的 GitHub 仓库
5. 配置构建设置：
   - Build command: `npm run build`
   - Publish directory: `dist`
6. 在 "Environment variables" 中添加：
   - `VITE_SUPABASE_URL`: 你的 Supabase 项目 URL
   - `VITE_SUPABASE_ANON_KEY`: 你的 Supabase anon key
7. 点击 "Deploy site"

### 方法 2: 使用 Netlify CLI

```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录 Netlify
netlify login

# 部署
netlify deploy --prod
```

## Supabase 设置说明

### 1. 创建项目

访问 [Supabase](https://supabase.com)，注册账号并创建新项目。

### 2. 执行 SQL 脚本

1. 在 Supabase 控制台，进入 SQL Editor
2. 复制 `supabase/schema.sql` 文件中的内容
3. 粘贴到 SQL Editor 并执行

### 3. 配置 Row Level Security (RLS)

SQL 脚本已经包含了 RLS 策略，确保：
- 所有人都可以读取数据（SELECT）
- 所有人都可以插入评论（INSERT）
- 如果需要编辑/删除功能，需要添加相应的策略

### 4. 获取 API 凭证

1. 进入 Settings > API
2. 复制 "Project URL" 作为 `VITE_SUPABASE_URL`
3. 复制 "anon public" key 作为 `VITE_SUPABASE_ANON_KEY`

## 项目结构

```
work2/
├── src/
│   ├── components/       # React 组件
│   │   └── Layout.jsx    # 布局组件（导航栏、页脚）
│   ├── pages/           # 页面组件
│   │   ├── Home.jsx     # 首页（文章列表）
│   │   ├── PostDetail.jsx  # 文章详情页
│   │   └── About.jsx    # 关于我页面
│   ├── lib/             # 工具库
│   │   └── supabase.js  # Supabase 客户端配置
│   ├── App.jsx          # 主应用组件
│   ├── main.jsx         # 入口文件
│   └── index.css        # 全局样式
├── supabase/
│   └── schema.sql       # 数据库表结构 SQL 脚本
├── netlify.toml         # Netlify 部署配置
├── package.json         # 项目依赖
├── vite.config.js       # Vite 配置
├── tailwind.config.js   # Tailwind CSS 配置
└── README.md           # 项目说明文档
```

## 功能说明

### 首页功能
- 显示所有文章列表
- 支持按分类筛选文章
- 显示文章标题、摘要、分类和发布时间
- 点击文章卡片跳转到详情页

### 文章详情页功能
- 显示完整文章内容
- 显示文章分类
- 显示评论列表
- 支持添加新评论

### 关于我页面功能
- 显示个人基本信息
- 显示博客统计数据（文章数、分类数、评论数）
- 显示技术栈标签

## 注意事项

1. **环境变量**: 确保在生产环境中正确配置 Supabase 环境变量
2. **RLS 策略**: 根据需要调整 Row Level Security 策略
3. **图片存储**: 当前使用外部图片 URL，可以集成 Supabase Storage 进行图片上传
4. **内容格式**: 文章内容支持 HTML 格式，注意 XSS 防护

## 许可证

MIT License

## 作者

个人博客项目 - 软件工程作业

