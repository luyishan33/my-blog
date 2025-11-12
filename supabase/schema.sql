-- ============================================
-- Supabase 数据库表设计
-- 个人博客网站数据库架构
-- ============================================

-- 1. 分类表 (categories)
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  description TEXT,
  color VARCHAR(7) DEFAULT '#3B82F6', -- 十六进制颜色代码
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 2. 文章表 (posts)
CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT, -- 文章摘要
  cover_image TEXT, -- 封面图片 URL
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 3. 评论表 (comments)
CREATE TABLE IF NOT EXISTS comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  author_name VARCHAR(100) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 4. 个人信息表 (profiles) - 可选，用于关于我页面
CREATE TABLE IF NOT EXISTS profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  bio TEXT,
  avatar TEXT, -- 头像图片 URL
  email VARCHAR(100),
  location VARCHAR(100),
  website VARCHAR(200),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS idx_posts_category_id ON posts(category_id);
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);
CREATE INDEX IF NOT EXISTS idx_comments_created_at ON comments(created_at DESC);

-- 启用 Row Level Security (RLS)
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- 设置 RLS 策略：允许所有人读取
CREATE POLICY "允许所有人读取分类" ON categories
  FOR SELECT USING (true);

CREATE POLICY "允许所有人读取文章" ON posts
  FOR SELECT USING (true);

CREATE POLICY "允许所有人读取评论" ON comments
  FOR SELECT USING (true);

CREATE POLICY "允许所有人读取个人信息" ON profiles
  FOR SELECT USING (true);

-- 设置 RLS 策略：允许所有人插入评论
CREATE POLICY "允许所有人插入评论" ON comments
  FOR INSERT WITH CHECK (true);

-- 插入示例数据
-- 插入分类（更符合女生兴趣的分类）
INSERT INTO categories (name, description, color) VALUES
  ('💄 美妆', '美妆护肤分享', '#EC4899'),
  ('👗 穿搭', '时尚穿搭灵感', '#F472B6'),
  ('🍰 美食', '美食探店与分享', '#FB7185'),
  ('✈️ 旅行', '旅行游记和攻略', '#F9A8D4'),
  ('📖 阅读', '读书笔记和推荐', '#DB2777'),
  ('🌸 生活', '生活日常和感悟', '#F43F5E')
ON CONFLICT (name) DO NOTHING;

-- 插入示例文章
INSERT INTO posts (title, content, excerpt, category_id) 
SELECT 
  '✨ 欢迎来到我的小空间',
  '<p>💕 欢迎来到我的小空间～</p><p>这里是一个记录生活美好的地方，我会分享我的美妆心得、穿搭灵感、美食探店、旅行游记，还有生活中的点点滴滴。</p><p>希望这些分享能给你带来一些温暖和启发 💖</p><p>让我们一起记录生活中的每一个美好瞬间吧～</p>',
  '欢迎来到我的小空间，这里记录着我的生活点滴和美好瞬间。',
  id
FROM categories WHERE name = '🌸 生活' LIMIT 1;

INSERT INTO posts (title, content, excerpt, category_id) 
SELECT 
  '💄 春季妆容分享：打造自然清透感',
  '<p>🌸 春天来了，是时候换一个清新自然的妆容啦～</p><h2>💖 底妆步骤</h2><p>1. 先用保湿妆前乳打底<br>2. 选择轻薄的粉底液，用美妆蛋轻轻拍开<br>3. 用遮瑕膏遮盖小瑕疵<br>4. 最后用定妆喷雾定妆</p><h2>✨ 眼妆重点</h2><p>选择粉色系或大地色系的眼影，打造温柔自然的感觉。记得要用细闪提亮眼中，让眼睛更有神～</p>',
  '分享春季清新自然妆容的化妆步骤和小技巧。',
  id
FROM categories WHERE name = '💄 美妆' LIMIT 1;

INSERT INTO posts (title, content, excerpt, category_id) 
SELECT 
  '👗 春季穿搭灵感：温柔系女孩的衣橱',
  '<p>💕 春天是穿温柔色系的最佳季节～</p><p>分享几个我最近很喜欢的穿搭思路：</p><ul><li>🌸 粉色针织衫 + 白色A字裙</li><li>💖 碎花连衣裙 + 小白鞋</li><li>✨ 米色风衣 + 牛仔裤</li></ul><p>这些搭配既舒适又好看，很适合春天出门～</p>',
  '分享春季温柔系穿搭灵感，打造甜美可爱的春日造型。',
  id
FROM categories WHERE name = '👗 穿搭' LIMIT 1;

INSERT INTO posts (title, content, excerpt, category_id) 
SELECT 
  '🍰 探店分享：这家咖啡店的提拉米苏太绝了！',
  '<p>✨ 今天去了一家超好看的咖啡店，一定要分享给大家～</p><p>💖 环境：店内装修是ins风格，有很多绿植，拍照超级好看！</p><p>🍰 推荐：提拉米苏是他们家的招牌，口感层次丰富，不会太甜腻，真的很好吃！</p><p>📷 拍照：每个角落都很适合拍照，光线也很好，出片率超高～</p>',
  '分享一家超好看的咖啡店，环境好、食物赞，拍照也超好看！',
  id
FROM categories WHERE name = '🍰 美食' LIMIT 1;

-- 插入示例个人信息
INSERT INTO profiles (name, bio, email, location) VALUES
  ('💕 我的小空间',
   '✨ 欢迎来到我的小空间～\n\n💖 这里记录着我的生活点滴、美妆心得、穿搭灵感、美食探店和旅行游记。\n\n🌸 我喜欢分享生活中的美好瞬间，也喜欢记录每一个值得纪念的时刻。\n\n💕 希望这些分享能给你带来一些温暖和启发～\n\n让我们一起记录生活中的每一个美好瞬间吧 ✨',
   'example@example.com',
   '中国')
ON CONFLICT DO NOTHING;

