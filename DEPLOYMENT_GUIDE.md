# Supabase 和 Netlify 详细操作指南

本指南将详细说明如何设置 Supabase 数据库和部署到 Netlify。

---

## 第一部分：Supabase 设置

### 步骤 1: 注册 Supabase 账号

1. 访问 [Supabase 官网](https://supabase.com)
2. 点击右上角的 **"Start your project"** 或 **"Sign in"**
3. 如果你是新用户：
   - 点击 **"Sign up"** 注册账号
   - 可以选择使用 GitHub 账号快速注册，或使用邮箱注册
   - 填写邮箱和密码
   - 验证邮箱（检查邮箱中的验证链接）
4. 如果已有账号，直接登录

### 步骤 2: 创建新项目

1. 登录后，点击 **"New Project"** 按钮
2. 填写项目信息：
   - **Organization**: 选择或创建组织（首次使用会创建新组织）
   - **Name**: 输入项目名称，例如：`my-blog` 或 `个人博客`
   - **Database Password**: 设置数据库密码
     - ⚠️ **重要**: 请妥善保存这个密码，以后无法查看
     - 密码要求：至少 8 个字符，包含大小写字母、数字和特殊字符
     - 建议：使用密码管理器保存
   - **Region**: 选择服务器区域
     - 建议选择离你最近的区域，例如：`Southeast Asia (Singapore)` 或 `East Asia (Tokyo)`
   - **Pricing Plan**: 选择 **Free** 免费计划（足够使用）
3. 点击 **"Create new project"** 按钮
4. 等待项目创建完成（通常需要 1-2 分钟）
   - 页面会显示 "Setting up your project..." 的进度条

### 步骤 3: 创建数据库表

1. 项目创建完成后，在左侧菜单中找到 **"SQL Editor"** 并点击
2. 点击 **"New query"** 按钮（或直接点击 SQL 编辑器）
3. 打开项目中的 `supabase/schema.sql` 文件
4. 复制整个文件的内容（全选并复制）
5. 将内容粘贴到 Supabase SQL Editor 中
6. 点击右上角的 **"Run"** 按钮（或按 `Ctrl+Enter` / `Cmd+Enter`）
7. 等待执行完成，应该看到：
   - ✅ "Success. No rows returned" 或类似的成功消息
   - 如果看到错误，检查错误信息并修复

### 步骤 4: 验证表创建

1. 在左侧菜单中，点击 **"Table Editor"**
2. 你应该看到以下表：
   - ✅ `categories` - 分类表
   - ✅ `posts` - 文章表
   - ✅ `comments` - 评论表
   - ✅ `profiles` - 个人信息表
3. 点击 `categories` 表，查看是否有示例数据：
   - 应该看到 6 条分类数据（💄 美妆、👗 穿搭、🍰 美食等）
4. 点击 `posts` 表，查看是否有示例文章：
   - 应该看到 4 条示例文章
5. 点击 `profiles` 表，查看是否有个人信息：
   - 应该看到 1 条个人信息数据

### 步骤 5: 检查 Row Level Security (RLS)

1. 在左侧菜单中，点击 **"Authentication"** > **"Policies"**
2. 或者直接在 Table Editor 中，点击任意表，查看 **"Policies"** 标签
3. 确认以下策略已创建：
   - ✅ `categories` 表：允许所有人读取（SELECT）
   - ✅ `posts` 表：允许所有人读取（SELECT）
   - ✅ `comments` 表：允许所有人读取（SELECT）和插入（INSERT）
   - ✅ `profiles` 表：允许所有人读取（SELECT）
4. 如果策略不存在，SQL 脚本应该已经创建了，可以忽略

### 步骤 6: 获取 API 凭证

1. 在左侧菜单中，点击 **"Settings"** (⚙️ 图标)
2. 选择 **"API"** 选项
3. 在 **"Project URL"** 部分：
   - 复制 URL，格式类似：`https://xxxxxxxxxxxxx.supabase.co`
   - 这就是你的 `VITE_SUPABASE_URL`
4. 在 **"Project API keys"** 部分：
   - 找到 **"anon public"** key（这是公开密钥，可以安全地在前端使用）
   - 点击旁边的 **"Reveal"** 按钮显示密钥
   - 复制整个密钥（一长串字符）
   - 这就是你的 `VITE_SUPABASE_ANON_KEY`
5. ⚠️ **重要**: 不要泄露 **"service_role"** key（这是私有密钥，只能在服务器端使用）

### 步骤 7: 配置环境变量（本地开发）

1. 在项目根目录，找到 `env.example` 文件
2. 复制 `env.example` 文件，重命名为 `.env`
   - Windows: 可以使用 `copy env.example .env` 命令
   - Mac/Linux: 可以使用 `cp env.example .env` 命令
3. 打开 `.env` 文件，填入你的 Supabase 凭证：
   ```
   VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=你的anon_key_这里
   ```
4. 保存文件

### 步骤 8: 测试连接

1. 在项目根目录，运行以下命令安装依赖：
   ```bash
   npm install
   ```
2. 启动开发服务器：
   ```bash
   npm run dev
   ```
3. 在浏览器中访问 `http://localhost:5173`
4. 如果页面正常显示，说明连接成功！
   - 应该能看到首页、文章列表
   - 如果看到错误，检查：
     - 环境变量是否正确配置
     - Supabase 项目是否正常运行
     - 浏览器控制台是否有错误信息

---

## 第二部分：Netlify 部署

### 步骤 1: 准备代码（GitHub）

#### 1.1 创建 GitHub 仓库

1. 访问 [GitHub](https://github.com)
2. 登录你的账号（如果没有账号，先注册）
3. 点击右上角的 **"+"** 按钮，选择 **"New repository"**
4. 填写仓库信息：
   - **Repository name**: 输入仓库名称，例如：`my-blog`
   - **Description**: 可选，填写描述
   - **Visibility**: 选择 **Public**（公开）或 **Private**（私有）
   - ⚠️ **不要**勾选 "Initialize this repository with a README"（我们已经有了）
5. 点击 **"Create repository"** 按钮

#### 1.2 上传代码到 GitHub

**方法 1: 使用 Git 命令行**

1. 在项目根目录，打开终端（命令行）
2. 初始化 Git 仓库（如果还没有）：
   ```bash
   git init
   ```
3. 添加所有文件：
   ```bash
   git add .
   ```
4. 提交更改：
   ```bash
   git commit -m "Initial commit"
   ```
5. 添加远程仓库：
   ```bash
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   ```
6. 推送代码：
   ```bash
   git branch -M main
   git push -u origin main
   ```

**方法 2: 使用 GitHub Desktop**

1. 下载并安装 [GitHub Desktop](https://desktop.github.com)
2. 打开 GitHub Desktop，登录你的 GitHub 账号
3. 点击 **"File"** > **"Add Local Repository"**
4. 选择你的项目文件夹
5. 填写提交信息，点击 **"Commit to main"**
6. 点击 **"Publish repository"**，选择仓库名称和可见性
7. 点击 **"Publish Repository"** 按钮

**方法 3: 使用 VS Code**

1. 在 VS Code 中打开项目
2. 点击左侧的源代码管理图标（Ctrl+Shift+G）
3. 点击 **"Initialize Repository"**（如果还没有初始化）
4. 点击 **"+"** 添加所有文件
5. 填写提交信息，点击 **"Commit"**
6. 点击 **"..."** > **"Push"** > **"Publish to GitHub"**
7. 选择仓库名称和可见性，点击 **"Publish to GitHub"**

### 步骤 2: 创建 Netlify 账号

1. 访问 [Netlify 官网](https://netlify.com)
2. 点击右上角的 **"Sign up"** 按钮
3. 选择注册方式：
   - **GitHub**: 推荐，可以直接连接 GitHub 仓库
   - **GitLab**: 如果使用 GitLab
   - **Bitbucket**: 如果使用 Bitbucket
   - **Email**: 使用邮箱注册
4. 完成注册流程（如果使用 GitHub，会要求授权）

### 步骤 3: 部署网站

#### 3.1 从 GitHub 导入项目

1. 登录 Netlify 后，点击 **"Add new site"** 按钮
2. 选择 **"Import an existing project"**
3. 选择 **"GitHub"**（或其他 Git 提供商）
4. 如果是第一次连接，会要求授权：
   - 点击 **"Authorize Netlify"** 按钮
   - 选择要授权的仓库范围（可以选择所有仓库或特定仓库）
   - 点击 **"Install"** 或 **"Authorize"** 按钮
5. 在仓库列表中，选择你的项目仓库
6. 点击仓库名称

#### 3.2 配置构建设置

1. 在 **"Build settings"** 部分，配置以下内容：
   - **Branch to deploy**: 选择 `main`（或你的主分支）
   - **Build command**: 输入 `npm run build`
   - **Publish directory**: 输入 `dist`
2. 点击 **"Show advanced"** 展开高级选项（可选）
3. 点击 **"Deploy site"** 按钮

#### 3.3 配置环境变量

1. 在部署设置页面，找到 **"Environment variables"** 部分
2. 点击 **"Add variable"** 按钮
3. 添加第一个环境变量：
   - **Key**: `VITE_SUPABASE_URL`
   - **Value**: 你的 Supabase 项目 URL（从 Supabase 设置中复制）
4. 点击 **"Add variable"** 按钮
5. 添加第二个环境变量：
   - **Key**: `VITE_SUPABASE_ANON_KEY`
   - **Value**: 你的 Supabase anon key（从 Supabase 设置中复制）
6. 点击 **"Save"** 或 **"Deploy site"** 按钮

#### 3.4 等待部署完成

1. 部署过程通常需要 1-3 分钟
2. 页面会显示部署进度：
   - "Building your site..."
   - "Deploying your site..."
   - "Site is live!"
3. 部署完成后，你会看到一个临时 URL，例如：
   - `https://random-name-123456.netlify.app`
4. 点击 URL 可以访问你的网站

### 步骤 4: 配置自定义域名（可选）

1. 在 Netlify 控制台，点击你的网站
2. 点击 **"Domain settings"**
3. 点击 **"Add custom domain"**
4. 输入你的域名（例如：`www.example.com`）
5. 按照提示配置 DNS 记录：
   - 添加 CNAME 记录指向 Netlify
   - 或添加 A 记录指向 Netlify 的 IP 地址
6. 等待 DNS 生效（通常需要几分钟到几小时）
7. Netlify 会自动配置 SSL 证书（HTTPS）

### 步骤 5: 验证部署

1. 访问你的 Netlify URL（临时 URL 或自定义域名）
2. 检查以下功能：
   - ✅ 首页正常显示
   - ✅ 文章列表正常显示
   - ✅ 可以点击文章查看详情
   - ✅ 评论功能正常
   - ✅ 关于我页面正常显示
3. 如果看到错误：
   - 检查浏览器控制台（F12）的错误信息
   - 检查 Netlify 部署日志
   - 确认环境变量已正确配置

---

## 第三部分：常见问题解决

### Supabase 常见问题

#### Q1: SQL 脚本执行失败
**问题**: 执行 SQL 脚本时出现错误

**解决方案**:
1. 检查错误信息，确认具体错误
2. 常见错误：
   - 表已存在：删除现有表后重新执行
   - 语法错误：检查 SQL 语法是否正确
   - 权限错误：确认有足够的权限
3. 可以分段执行 SQL 脚本，先执行表创建部分，再执行数据插入部分

#### Q2: 无法连接到 Supabase
**问题**: 页面显示连接错误

**解决方案**:
1. 检查环境变量是否正确配置
2. 确认 Supabase 项目 URL 和 anon key 正确
3. 检查 Supabase 项目是否正常运行
4. 检查网络连接
5. 查看浏览器控制台的错误信息

#### Q3: 数据无法显示
**问题**: 页面显示但数据为空

**解决方案**:
1. 检查 RLS 策略是否正确配置
2. 确认数据已正确插入数据库
3. 检查 Supabase 控制台的日志
4. 确认表名和字段名正确

#### Q4: 评论无法提交
**问题**: 提交评论时出现错误

**解决方案**:
1. 检查 RLS 策略，确认允许插入评论
2. 检查评论表的字段是否正确
3. 查看浏览器控制台的错误信息
4. 检查 Supabase 控制台的日志

### Netlify 常见问题

#### Q1: 部署失败
**问题**: Netlify 部署时出现错误

**解决方案**:
1. 检查构建日志，查看具体错误
2. 常见错误：
   - 依赖安装失败：检查 `package.json` 是否正确
   - 构建命令错误：确认 `npm run build` 可以正常运行
   - 环境变量缺失：确认已配置所有必要的环境变量
3. 在本地测试构建：
   ```bash
   npm run build
   ```
4. 检查 `netlify.toml` 配置是否正确

#### Q2: 页面显示空白
**问题**: 部署后页面显示空白

**解决方案**:
1. 检查浏览器控制台的错误信息
2. 确认环境变量已正确配置
3. 检查构建产物是否正确生成
4. 确认 `dist` 目录中有 `index.html` 文件
5. 检查 Netlify 的构建日志

#### Q3: 环境变量不生效
**问题**: 环境变量配置后仍无法使用

**解决方案**:
1. 确认环境变量名称正确（以 `VITE_` 开头）
2. 重新部署网站（环境变量更改后需要重新部署）
3. 检查环境变量的值是否正确
4. 确认没有多余的空格或特殊字符

#### Q4: 网站更新后没有变化
**问题**: 更新代码后网站没有更新

**解决方案**:
1. 确认代码已推送到 GitHub
2. Netlify 会自动检测更改并重新部署
3. 可以在 Netlify 控制台手动触发部署
4. 检查部署日志，确认新代码已部署

---

## 第四部分：后续维护

### 更新网站内容

1. **添加文章**:
   - 在 Supabase 控制台的 Table Editor 中，点击 `posts` 表
   - 点击 **"Insert row"** 按钮
   - 填写文章信息（标题、内容、分类等）
   - 点击 **"Save"** 按钮

2. **添加分类**:
   - 在 Table Editor 中，点击 `categories` 表
   - 点击 **"Insert row"** 按钮
   - 填写分类信息（名称、描述、颜色）
   - 点击 **"Save"** 按钮

3. **更新个人信息**:
   - 在 Table Editor 中，点击 `profiles` 表
   - 编辑现有记录
   - 更新个人信息
   - 点击 **"Save"** 按钮

### 更新网站代码

1. 在本地修改代码
2. 提交更改到 GitHub：
   ```bash
   git add .
   git commit -m "更新描述"
   git push
   ```
3. Netlify 会自动检测更改并重新部署
4. 等待部署完成（通常需要 1-3 分钟）

### 查看网站统计

1. 在 Netlify 控制台，点击你的网站
2. 查看 **"Analytics"** 部分（需要升级到付费计划）
3. 查看 **"Deploys"** 部分，查看部署历史
4. 查看 **"Functions"** 部分（如果使用了 Netlify Functions）

### 备份数据

1. **Supabase 数据备份**:
   - 在 Supabase 控制台，点击 **"Database"** > **"Backups"**
   - 可以手动创建备份或设置自动备份

2. **代码备份**:
   - 代码已保存在 GitHub，这是最好的备份方式
   - 可以定期下载代码的 ZIP 文件作为额外备份

---

## 第五部分：快速检查清单

### Supabase 设置检查

- [ ] 已注册 Supabase 账号
- [ ] 已创建新项目
- [ ] 已执行 SQL 脚本创建表
- [ ] 已验证表和数据已创建
- [ ] 已检查 RLS 策略
- [ ] 已获取 API URL 和 anon key
- [ ] 已配置本地环境变量
- [ ] 已测试本地连接

### Netlify 部署检查

- [ ] 已创建 GitHub 仓库
- [ ] 已上传代码到 GitHub
- [ ] 已注册 Netlify 账号
- [ ] 已从 GitHub 导入项目
- [ ] 已配置构建设置
- [ ] 已配置环境变量
- [ ] 已成功部署网站
- [ ] 已验证网站功能正常

### 功能测试检查

- [ ] 首页正常显示
- [ ] 文章列表正常显示
- [ ] 可以查看文章详情
- [ ] 可以提交评论
- [ ] 关于我页面正常显示
- [ ] 分类筛选功能正常
- [ ] 响应式设计正常（移动端）

---

## 需要帮助？

如果遇到问题，可以：

1. 查看 Supabase 文档：https://supabase.com/docs
2. 查看 Netlify 文档：https://docs.netlify.com
3. 查看项目 README.md 文件
4. 查看浏览器控制台的错误信息
5. 查看 Supabase 和 Netlify 的日志

---

**祝您部署顺利！** 💖✨

