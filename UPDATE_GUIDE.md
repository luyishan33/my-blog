# 添加新页面后的操作指南

添加新页面后，需要在 Supabase 和 Netlify 上进行以下操作。

---

## 📋 操作清单

### Supabase 操作
- [ ] 创建联系表单数据表（messages）
- [ ] 配置 RLS 策略
- [ ] 验证新页面功能

### Netlify 操作
- [ ] 推送代码到 GitHub
- [ ] 重新部署网站
- [ ] 验证新页面正常访问

---

## 第一部分：Supabase 操作

### 步骤 1: 创建联系表单数据表

联系我页面需要存储留言数据，我们需要创建一个 `messages` 表。

1. **打开 Supabase 控制台**
   - 登录 [Supabase](https://supabase.com)
   - 选择你的项目

2. **打开 SQL Editor**
   - 点击左侧菜单的 **"SQL Editor"**
   - 点击 **"New query"**

3. **执行以下 SQL 脚本**：

```sql
-- 创建联系表单消息表
CREATE TABLE IF NOT EXISTS messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  subject VARCHAR(200),
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  read BOOLEAN DEFAULT FALSE -- 标记是否已读
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_read ON messages(read);

-- 启用 Row Level Security (RLS)
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- 设置 RLS 策略：允许所有人插入留言
CREATE POLICY "允许所有人插入留言" ON messages
  FOR INSERT WITH CHECK (true);

-- 设置 RLS 策略：允许所有人读取自己的留言（可选，如果需要用户查看自己的留言）
-- 注意：如果需要管理员查看所有留言，需要添加认证策略
CREATE POLICY "允许所有人读取留言" ON messages
  FOR SELECT USING (true);
```

4. **执行 SQL 脚本**
   - 点击 **"Run"** 按钮
   - 确认执行成功

5. **验证表创建**
   - 点击左侧菜单的 **"Table Editor"**
   - 确认看到 `messages` 表

### 步骤 2: 更新联系表单代码（可选）

如果你想让联系表单真正保存数据，需要更新 `Contact.jsx` 文件。我已经为你准备好了更新后的代码，你可以选择是否使用。

---

## 第二部分：Netlify 操作

### 步骤 1: 推送代码到 GitHub

1. **检查更改**
   ```bash
   git status
   ```

2. **添加所有更改**
   ```bash
   git add .
   ```

3. **提交更改**
   ```bash
   git commit -m "添加新页面：分类、归档、搜索、联系我"
   ```

4. **推送到 GitHub**
   ```bash
   git push origin main
   ```
   
   **如果遇到连接问题**，参考之前的解决方案：
   - 使用 SSH 连接
   - 或使用 GitHub Desktop

### 步骤 2: Netlify 自动部署

1. **Netlify 会自动检测更改**
   - 登录 [Netlify](https://netlify.com)
   - 进入你的网站控制台
   - Netlify 会自动检测到 GitHub 的更新

2. **查看部署状态**
   - 在 Netlify 控制台，点击 **"Deploys"** 标签
   - 你应该看到新的部署正在进行
   - 等待部署完成（通常 1-3 分钟）

3. **验证部署**
   - 部署完成后，访问你的网站
   - 测试新页面：
     - `/categories` - 分类页面
     - `/archive` - 归档页面
     - `/search` - 搜索页面
     - `/contact` - 联系我页面

### 步骤 3: 手动触发部署（如果需要）

如果 Netlify 没有自动部署：

1. **在 Netlify 控制台**
   - 点击你的网站
   - 点击 **"Deploys"** 标签
   - 点击 **"Trigger deploy"** > **"Deploy site"**

2. **或使用 Netlify CLI**
   ```bash
   netlify deploy --prod
   ```

---

## 第三部分：功能验证

### 验证新页面

1. **分类页面** (`/categories`)
   - ✅ 显示所有分类
   - ✅ 每个分类显示最新文章
   - ✅ 可以点击查看分类文章

2. **归档页面** (`/archive`)
   - ✅ 按年月分组显示文章
   - ✅ 文章列表正常显示
   - ✅ 可以点击查看文章详情

3. **搜索页面** (`/search`)
   - ✅ 可以输入关键词搜索
   - ✅ 搜索结果正常显示
   - ✅ 可以点击搜索结果查看文章

4. **联系我页面** (`/contact`)
   - ✅ 表单正常显示
   - ✅ 可以填写并提交表单
   - ✅ 提交后显示成功消息
   - ✅ 数据保存到数据库（如果已更新代码）

### 验证移动端

1. **打开手机浏览器**或**浏览器开发者工具**（F12 > 设备工具栏）
2. **测试移动端菜单**
   - 点击右上角菜单按钮（☰）
   - 菜单应该正常展开
   - 可以点击菜单项跳转

---

## 第四部分：可选优化

### 1. 更新联系表单以保存数据

如果你想让联系表单真正保存数据到 Supabase，需要更新 `Contact.jsx`：

```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  
  if (!formData.name || !formData.email || !formData.message) {
    alert('请填写所有必填项～')
    return
  }

  try {
    setSubmitting(true)
    
    const { error } = await supabase
      .from('messages')
      .insert([
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject || '',
          message: formData.message
        }
      ])

    if (error) throw error
    
    setSubmitted(true)
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  } catch (error) {
    console.error('提交失败:', error)
    alert('提交失败，请稍后重试')
  } finally {
    setSubmitting(false)
  }
}
```

### 2. 查看联系表单留言

在 Supabase Table Editor 中：
1. 点击 `messages` 表
2. 查看所有留言
3. 可以标记已读（更新 `read` 字段）

### 3. 添加邮件通知（高级）

如果需要收到新留言的邮件通知，可以：
1. 使用 Supabase Edge Functions
2. 或使用第三方服务（如 SendGrid、Mailgun）
3. 或使用 Netlify Functions

---

## 常见问题

### Q: Netlify 部署失败？
A: 
- 检查构建日志，查看错误信息
- 确认所有依赖已正确安装
- 确认环境变量已配置

### Q: 新页面显示 404？
A: 
- 确认 `netlify.toml` 中的重定向规则正确
- 确认路由配置正确
- 清除浏览器缓存后重试

### Q: 联系表单提交失败？
A: 
- 确认 `messages` 表已创建
- 确认 RLS 策略已配置
- 检查浏览器控制台的错误信息

### Q: 搜索功能不工作？
A: 
- 确认 Supabase 支持 `ilike` 查询
- 检查搜索关键词是否正确
- 确认文章数据已存在

---

## 快速检查清单

### Supabase
- [ ] `messages` 表已创建
- [ ] RLS 策略已配置
- [ ] 可以插入测试数据

### GitHub
- [ ] 代码已提交
- [ ] 代码已推送到 GitHub
- [ ] 没有合并冲突

### Netlify
- [ ] 部署已触发
- [ ] 部署成功完成
- [ ] 新页面可以正常访问

### 功能测试
- [ ] 分类页面正常
- [ ] 归档页面正常
- [ ] 搜索功能正常
- [ ] 联系表单正常
- [ ] 移动端菜单正常

---

## 需要帮助？

如果遇到问题：
1. 查看浏览器控制台错误（F12）
2. 查看 Netlify 部署日志
3. 查看 Supabase 日志
4. 参考 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

**完成这些步骤后，你的新页面就可以正常使用了！** 💖✨

