# 快速部署指南（简化版）

这是一个简化版的部署指南，适合快速上手。

## 🚀 Supabase 快速设置（5分钟）

### 1. 注册并创建项目
1. 访问 https://supabase.com
2. 注册账号（可使用 GitHub 快速注册）
3. 点击 "New Project"
4. 填写项目信息：
   - Name: `my-blog`
   - Database Password: 设置一个强密码（保存好！）
   - Region: 选择最近的位置
5. 点击 "Create new project"，等待创建完成

### 2. 创建数据库表
1. 在左侧菜单点击 "SQL Editor"
2. 点击 "New query"
3. 打开项目中的 `supabase/schema.sql` 文件
4. 复制全部内容，粘贴到 SQL Editor
5. 点击 "Run" 执行

### 3. 获取 API 凭证
1. 点击左侧菜单 "Settings" > "API"
2. 复制 "Project URL"（这就是 `VITE_SUPABASE_URL`）
3. 复制 "anon public" key（这就是 `VITE_SUPABASE_ANON_KEY`）

### 4. 配置本地环境
1. 复制 `env.example` 为 `.env`
2. 在 `.env` 中填入你的 Supabase 凭证：
   ```
   VITE_SUPABASE_URL=你的项目URL
   VITE_SUPABASE_ANON_KEY=你的anon_key
   ```
3. 运行 `npm install`
4. 运行 `npm run dev`
5. 访问 http://localhost:5173 测试

---

## 🌐 Netlify 快速部署（5分钟）

### 1. 上传代码到 GitHub
1. 访问 https://github.com
2. 创建新仓库（New repository）
3. 上传代码：
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   git push -u origin main
   ```

### 2. 部署到 Netlify
1. 访问 https://netlify.com
2. 使用 GitHub 账号登录
3. 点击 "Add new site" > "Import an existing project"
4. 选择你的 GitHub 仓库
5. 配置构建设置：
   - Build command: `npm run build`
   - Publish directory: `dist`
6. 点击 "Deploy site"

### 3. 配置环境变量
1. 在部署设置页面，找到 "Environment variables"
2. 添加两个环境变量：
   - `VITE_SUPABASE_URL`: 你的 Supabase URL
   - `VITE_SUPABASE_ANON_KEY`: 你的 Supabase anon key
3. 点击 "Save" 或重新部署

### 4. 完成！
1. 等待部署完成（1-3分钟）
2. 访问 Netlify 提供的 URL
3. 测试网站功能

---

## ✅ 检查清单

### Supabase
- [ ] 项目已创建
- [ ] SQL 脚本已执行
- [ ] 表和数据已创建
- [ ] API 凭证已获取
- [ ] 本地环境已配置
- [ ] 本地测试通过

### Netlify
- [ ] 代码已上传到 GitHub
- [ ] Netlify 已连接 GitHub
- [ ] 构建设置已配置
- [ ] 环境变量已配置
- [ ] 网站已成功部署
- [ ] 网站功能正常

---

## 🆘 遇到问题？

1. **SQL 脚本执行失败**:
   - 检查错误信息
   - 确认表名没有冲突
   - 可以删除现有表后重新执行

2. **本地连接失败**:
   - 检查环境变量是否正确
   - 确认 Supabase 项目正常运行
   - 查看浏览器控制台错误

3. **Netlify 部署失败**:
   - 检查构建日志
   - 确认 `npm run build` 可以正常运行
   - 检查环境变量是否配置

4. **网站显示空白**:
   - 检查浏览器控制台错误
   - 确认环境变量已配置
   - 检查构建产物是否正确

---

## 📚 详细文档

如需更详细的说明，请查看：
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - 详细操作指南
- [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) - Supabase 设置指南
- [README.md](./README.md) - 项目说明文档

---

**祝部署顺利！** 💖✨

