-- ============================================
-- 添加联系表单消息表
-- 用于存储联系我页面的留言
-- ============================================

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

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_read ON messages(read);

-- 启用 Row Level Security (RLS)
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- 设置 RLS 策略：允许所有人插入留言
CREATE POLICY "允许所有人插入留言" ON messages
  FOR INSERT WITH CHECK (true);

-- 设置 RLS 策略：允许所有人读取留言
-- 注意：如果需要限制只有管理员可以查看，可以添加认证策略
CREATE POLICY "允许所有人读取留言" ON messages
  FOR SELECT USING (true);

-- 可选：如果需要更新已读状态，可以添加 UPDATE 策略
-- CREATE POLICY "允许更新留言" ON messages
--   FOR UPDATE USING (true);

