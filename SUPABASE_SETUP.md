# Supabase 详细设置指南

本指南将详细说明如何设置 Supabase 数据库，包含每个步骤的详细说明。

---

## 📋 目录

1. [注册 Supabase 账号](#步骤-1-注册-supabase-账号)
2. [创建 Supabase 项目](#步骤-2-创建-supabase-项目)
3. [创建数据库表](#步骤-3-创建数据库表)
4. [验证示例数据](#步骤-4-验证示例数据)
5. [获取 API 凭证](#步骤-5-获取-api-凭证)
6. [配置环境变量](#步骤-6-配置环境变量)
7. [验证连接](#步骤-7-验证连接)
8. [检查 RLS 策略](#步骤-8-检查-rls-策略)
9. [常见问题](#常见问题)

---

## 步骤 1: 注册 Supabase 账号

### 1.1 访问 Supabase 官网

1. 打开浏览器，访问 [Supabase 官网](https://supabase.com)
2. 点击右上角的 **"Start your project"** 或 **"Sign in"** 按钮

### 1.2 注册账号

**如果你是新用户：**

1. 点击 **"Sign up"** 按钮
2. 选择注册方式：
   - **使用 GitHub 账号**（推荐）：
     - 点击 **"Continue with GitHub"**
     - 授权 Supabase 访问你的 GitHub 账号
     - 确认授权
   - **使用邮箱注册**：
     - 输入邮箱地址
     - 输入密码（至少 8 个字符）
     - 点击 **"Sign up"**
     - 检查邮箱，点击验证链接

**如果你已有账号：**

1. 点击 **"Sign in"** 按钮
2. 使用 GitHub 账号或邮箱登录

### 1.3 创建组织（首次使用）

1. 登录后，如果提示创建组织：
   - 输入组织名称（例如：`My Organization`）
   - 选择组织类型（个人或团队）
   - 点击 **"Create organization"**

---

## 步骤 2: 创建 Supabase 项目

### 2.1 创建新项目

1. 登录 Supabase 后，点击左上角的 **"New Project"** 按钮
2. 如果已有项目，点击 **"New Project"** 按钮

### 2.2 填写项目信息

在项目创建页面，填写以下信息：

1. **Organization**（组织）：
   - 选择你的组织（如果只有一个组织，会自动选择）

2. **Name**（项目名称）：
   - 输入项目名称，例如：`my-blog` 或 `个人博客`
   - 名称只能包含小写字母、数字和连字符
   - 不能包含空格或特殊字符

3. **Database Password**（数据库密码）：
   - ⚠️ **重要**: 请妥善保存这个密码！
   - 密码要求：
     - 至少 8 个字符
     - 包含大小写字母
     - 包含数字
     - 包含特殊字符（如：!@#$%^&*）
   - 建议：使用密码管理器保存密码
   - 示例密码格式：`MyBlog2024!@#`

4. **Region**（服务器区域）：
   - 选择离你最近的区域，例如：
     - `Southeast Asia (Singapore)` - 东南亚（新加坡）
     - `East Asia (Tokyo)` - 东亚（东京）
     - `West US (North California)` - 美国西部
   - 建议选择离你最近的区域，以获得更好的性能

5. **Pricing Plan**（定价计划）：
   - 选择 **Free**（免费计划）
   - 免费计划包含：
     - 500 MB 数据库空间
     - 2 GB 文件存储
     - 50,000 每月活跃用户
     - 足够个人博客使用

### 2.3 创建项目

1. 确认所有信息填写正确
2. 点击 **"Create new project"** 按钮
3. 等待项目创建完成：
   - 页面会显示 "Setting up your project..." 的进度条
   - 通常需要 1-2 分钟
   - 请耐心等待，不要关闭页面

### 2.4 项目创建完成

1. 项目创建完成后，会自动跳转到项目控制台
2. 你应该看到项目的主页面，包含：
   - 项目概览
   - 数据库信息
   - API 信息
   - 等等

---

## 步骤 3: 创建数据库表

### 3.1 打开 SQL Editor

1. 在 Supabase 控制台左侧菜单中，找到 **"SQL Editor"**
2. 点击 **"SQL Editor"**
3. 如果这是第一次使用，可能会看到欢迎页面，点击 **"New query"** 按钮

### 3.2 准备 SQL 脚本

1. 在项目文件夹中，找到 `supabase/schema.sql` 文件
2. 用文本编辑器（如 VS Code、记事本等）打开文件
3. 全选文件内容（Ctrl+A 或 Cmd+A）
4. 复制全部内容（Ctrl+C 或 Cmd+C）

### 3.3 执行 SQL 脚本

1. 在 Supabase SQL Editor 中，点击编辑器区域
2. 粘贴 SQL 脚本内容（Ctrl+V 或 Cmd+V）
3. 确认 SQL 脚本内容已正确粘贴
4. 点击右上角的 **"Run"** 按钮（或按 `Ctrl+Enter` / `Cmd+Enter`）
5. 等待执行完成

### 3.4 确认执行成功

1. 执行完成后，应该看到：
   - ✅ **"Success. No rows returned"** 或类似的成功消息
   - 如果看到错误，检查错误信息

2. **如果看到错误**：
   - 检查错误信息，确认具体错误
   - 常见错误：
     - 表已存在：可以忽略，或删除现有表后重新执行
     - 语法错误：检查 SQL 语法是否正确
     - 权限错误：确认有足够的权限
   - 如果遇到问题，可以分段执行 SQL 脚本

### 3.5 验证表创建

1. 在左侧菜单中，点击 **"Table Editor"**
2. 你应该看到以下表：
   - ✅ `categories` - 分类表
   - ✅ `posts` - 文章表
   - ✅ `comments` - 评论表
   - ✅ `profiles` - 个人信息表

3. 如果没有看到表，检查：
   - SQL 脚本是否执行成功
   - 是否有错误信息
   - 刷新页面后再次检查

---

## 步骤 4: 验证示例数据

### 4.1 检查分类数据

1. 在 Table Editor 中，点击 `categories` 表
2. 你应该看到 6 条分类数据：
   - 💄 美妆
   - 👗 穿搭
   - 🍰 美食
   - ✈️ 旅行
   - 📖 阅读
   - 🌸 生活
3. 如果没有数据，可以手动添加或重新执行 SQL 脚本

### 4.2 检查文章数据

1. 在 Table Editor 中，点击 `posts` 表
2. 你应该看到 4 条示例文章：
   - ✨ 欢迎来到我的小空间
   - 💄 春季妆容分享：打造自然清透感
   - 👗 春季穿搭灵感：温柔系女孩的衣橱
   - 🍰 探店分享：这家咖啡店的提拉米苏太绝了！
3. 如果没有数据，可以手动添加或重新执行 SQL 脚本

### 4.3 检查个人信息数据

1. 在 Table Editor 中，点击 `profiles` 表
2. 你应该看到 1 条个人信息数据
3. 如果没有数据，可以手动添加或重新执行 SQL 脚本

---

## 步骤 5: 获取 API 凭证

### 5.1 打开 API 设置

1. 在 Supabase 控制台左侧菜单中，找到 **"Settings"**（⚙️ 图标）
2. 点击 **"Settings"**
3. 在设置菜单中，点击 **"API"** 选项

### 5.2 获取 Project URL

1. 在 API 设置页面，找到 **"Project URL"** 部分
2. 你会看到一个 URL，格式类似：`https://xxxxxxxxxxxxx.supabase.co`
3. 点击 URL 旁边的 **"Copy"** 按钮（或直接复制）
4. 这就是你的 `VITE_SUPABASE_URL`
5. ⚠️ **保存好这个 URL**，稍后需要在环境变量中使用

### 5.3 获取 API Key

1. 在 API 设置页面，找到 **"Project API keys"** 部分
2. 你会看到几个 key：
   - **anon public** - 公开密钥（用于前端）
   - **service_role** - 私有密钥（用于服务器端）
3. 找到 **"anon public"** key：
   - 这是公开密钥，可以安全地在前端使用
   - 点击 key 旁边的 **"Reveal"** 按钮显示密钥
   - 复制整个密钥（一长串字符）
   - 这就是你的 `VITE_SUPABASE_ANON_KEY`
4. ⚠️ **重要**:
   - **不要**泄露 **"service_role"** key（这是私有密钥，只能在服务器端使用）
   - **不要**将 service_role key 放在前端代码中
   - 只使用 **"anon public"** key 在前端

### 5.4 保存 API 凭证

1. 将以下信息保存到安全的地方：
   - **Project URL**: `https://xxxxxxxxxxxxx.supabase.co`
   - **anon public key**: `你的anon_key_这里`
2. 建议：
   - 使用密码管理器保存
   - 或保存在文本文件中（不要上传到 GitHub）
   - 或保存在项目文档中

---

## 步骤 6: 配置环境变量（本地开发）

### 6.1 创建 .env 文件

1. 在项目根目录中，找到 `env.example` 文件
2. 复制 `env.example` 文件：
   - **Windows**: 
     - 右键点击 `env.example` 文件
     - 选择 "复制"
     - 右键点击空白处，选择 "粘贴"
     - 重命名为 `.env`
     - 或使用命令行：`copy env.example .env`
   - **Mac/Linux**: 
     - 使用命令行：`cp env.example .env`
     - 或在文件管理器中复制并重命名

### 6.2 编辑 .env 文件

1. 用文本编辑器（如 VS Code、记事本等）打开 `.env` 文件
2. 你会看到以下内容：
   ```
   # Supabase 配置
   # 在 Supabase 控制台的 Settings > API 中可以找到这些值
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
3. 替换为你的实际值：
   ```
   VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=你的anon_key_这里
   ```
4. 注意：
   - 不要有引号（除非值中包含空格）
   - 不要有多余的空格
   - 确保 URL 和 key 都正确

### 6.3 保存文件

1. 保存 `.env` 文件
2. ⚠️ **重要**: 
   - `.env` 文件已添加到 `.gitignore`，不会被上传到 GitHub
   - 不要将 `.env` 文件上传到 GitHub 或公开的地方
   - 在 Netlify 部署时，需要手动配置环境变量

---

## 步骤 7: 验证连接

### 7.1 安装依赖

1. 在项目根目录，打开终端（命令行）
2. 运行以下命令安装依赖：
   ```bash
   npm install
   ```
3. 等待安装完成（可能需要几分钟）

### 7.2 启动开发服务器

1. 运行以下命令启动开发服务器：
   ```bash
   npm run dev
   ```
2. 等待服务器启动
3. 你应该看到类似以下的信息：
   ```
   VITE v5.0.8  ready in 500 ms

   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```

### 7.3 访问网站

1. 在浏览器中，访问 `http://localhost:5173`
2. 如果页面正常显示，说明连接成功！
3. 你应该看到：
   - ✅ 首页正常显示
   - ✅ 文章列表正常显示
   - ✅ 分类筛选功能正常
   - ✅ 关于我页面正常显示

### 7.4 检查连接

1. **如果页面正常显示**：
   - ✅ 说明 Supabase 连接成功
   - ✅ 可以继续部署到 Netlify

2. **如果看到错误**：
   - 检查浏览器控制台（按 F12）的错误信息
   - 检查环境变量是否正确配置
   - 确认 Supabase 项目 URL 和 anon key 正确
   - 确认 Supabase 项目正常运行
   - 检查网络连接

---

## 步骤 8: 检查 Row Level Security (RLS)

### 8.1 了解 RLS

Row Level Security (RLS) 是 Supabase 的安全功能，用于控制谁可以访问和修改数据。

### 8.2 检查 RLS 策略

1. 在 Supabase 控制台左侧菜单中，找到 **"Authentication"** > **"Policies"**
2. 或者直接在 Table Editor 中：
   - 点击任意表（如 `posts`）
   - 点击 **"Policies"** 标签
3. 确认以下策略已创建：
   - ✅ `categories` 表：允许所有人读取（SELECT）
   - ✅ `posts` 表：允许所有人读取（SELECT）
   - ✅ `comments` 表：允许所有人读取（SELECT）和插入（INSERT）
   - ✅ `profiles` 表：允许所有人读取（SELECT）

### 8.3 验证 RLS 策略

1. **如果策略已存在**：
   - ✅ 说明 SQL 脚本已正确执行
   - ✅ 可以继续使用

2. **如果策略不存在**：
   - 检查 SQL 脚本是否执行成功
   - 重新执行 SQL 脚本
   - 或手动创建策略

### 8.4 RLS 策略说明

- **SELECT 策略**: 允许所有人读取数据（查看文章、分类等）
- **INSERT 策略**: 允许所有人插入数据（提交评论等）
- **UPDATE/DELETE 策略**: 当前未配置（如果需要编辑/删除功能，需要添加）

---

## 常见问题

### Q1: SQL 脚本执行失败？

**问题**: 执行 SQL 脚本时出现错误

**解决方案**:
1. 检查错误信息，确认具体错误
2. 常见错误：
   - 表已存在：删除现有表后重新执行
   - 语法错误：检查 SQL 语法是否正确
   - 权限错误：确认有足够的权限
3. 可以分段执行 SQL 脚本，先执行表创建部分，再执行数据插入部分

### Q2: 无法连接到 Supabase？

**问题**: 页面显示连接错误

**解决方案**:
1. 检查环境变量是否正确配置
2. 确认 Supabase 项目 URL 和 anon key 正确
3. 检查 Supabase 项目是否正常运行
4. 检查网络连接
5. 查看浏览器控制台的错误信息

### Q3: 数据无法显示？

**问题**: 页面显示但数据为空

**解决方案**:
1. 检查 RLS 策略是否正确配置
2. 确认数据已正确插入数据库
3. 检查 Supabase 控制台的日志
4. 确认表名和字段名正确

### Q4: 评论无法提交？

**问题**: 提交评论时出现错误

**解决方案**:
1. 检查 RLS 策略，确认允许插入评论
2. 检查评论表的字段是否正确
3. 查看浏览器控制台的错误信息
4. 检查 Supabase 控制台的日志

### Q5: 如何添加更多文章？

**解决方案**:
1. 在 Supabase 控制台的 Table Editor 中，点击 `posts` 表
2. 点击 "Insert row" 添加新文章
3. 填写文章信息（标题、内容、分类等）
4. 或者在 SQL Editor 中执行 INSERT 语句

### Q6: 如何修改个人信息？

**解决方案**:
1. 在 Table Editor 中，点击 `profiles` 表
2. 编辑现有记录或添加新记录
3. 更新个人信息
4. 刷新网站查看更新

---

## 下一步

- ✅ 添加更多文章和分类
- ✅ 自定义个人信息
- ✅ 配置自定义域名
- ✅ 集成 Supabase Storage 进行图片上传
- ✅ 添加用户认证功能
- ✅ 部署到 Netlify（参考 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)）

---

## 参考资源

- [Supabase 官方文档](https://supabase.com/docs)
- [Supabase JavaScript 客户端文档](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security 指南](https://supabase.com/docs/guides/auth/row-level-security)
- [详细部署指南](./DEPLOYMENT_GUIDE.md)
- [快速部署指南](./QUICK_DEPLOY.md)

---

**设置完成！** 💖✨

现在你可以继续部署到 Netlify，参考 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) 获取详细的 Netlify 部署步骤。
