# 快速更新指南

添加新页面后，需要完成以下操作。

---

## 🚀 快速操作（5分钟）

### 1. Supabase：创建联系表单表

1. 打开 Supabase 控制台
2. 点击 **"SQL Editor"** > **"New query"**
3. 打开项目中的 `supabase/add_messages_table.sql` 文件
4. 复制全部内容，粘贴到 SQL Editor
5. 点击 **"Run"** 执行
6. 确认执行成功 ✅

### 2. GitHub：推送代码

```bash
# 添加所有更改
git add .

# 提交更改
git commit -m "添加新页面：分类、归档、搜索、联系我"

# 推送到 GitHub
git push origin main
```

### 3. Netlify：自动部署

1. Netlify 会自动检测 GitHub 更新
2. 等待 1-3 分钟部署完成
3. 访问网站测试新页面 ✅

---

## ✅ 验证清单

- [ ] Supabase `messages` 表已创建
- [ ] 代码已推送到 GitHub
- [ ] Netlify 部署成功
- [ ] 新页面可以正常访问：
  - [ ] `/categories` - 分类页面
  - [ ] `/archive` - 归档页面
  - [ ] `/search` - 搜索页面
  - [ ] `/contact` - 联系我页面
- [ ] 联系表单可以提交
- [ ] 移动端菜单正常

---

## 📝 详细说明

查看 [UPDATE_GUIDE.md](./UPDATE_GUIDE.md) 获取详细步骤和故障排除。

---

**完成！** 💖✨

