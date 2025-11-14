-- ============================================
-- 插入示例留言数据
-- 用于联系我页面展示
-- ============================================

-- 插入示例留言（10条）
INSERT INTO messages (name, email, subject, message, created_at) VALUES
  (
    '小美',
    'xiaomei@example.com',
    '💕 很喜欢你的穿搭分享！',
    '你好～我关注你的博客很久了，特别喜欢你的穿搭风格！想问问你最近分享的那件粉色针织衫是在哪里买的呀？还有没有其他类似的推荐？期待你的回复～',
    TIMEZONE('utc', NOW()) - INTERVAL '2 days'
  ),
  (
    'Luna',
    'luna@example.com',
    '✨ 关于美妆的问题',
    '你好！看了你的春季妆容分享，想请教一下，干皮适合用你推荐的那款粉底液吗？会不会卡粉？还有定妆喷雾有什么推荐吗？谢谢～',
    TIMEZONE('utc', NOW()) - INTERVAL '5 days'
  ),
  (
    'Cherry',
    'cherry@example.com',
    '🍰 咖啡店推荐',
    '你好～看到你分享的咖啡店探店，我也去打卡了！提拉米苏真的很好吃，环境也超棒的！想问问你还有没有其他推荐的咖啡店？',
    TIMEZONE('utc', NOW()) - INTERVAL '1 week'
  ),
  (
    '安安',
    'anan@example.com',
    '📷 拍照技巧请教',
    '你好！你的照片都拍得好好看呀～想请教一下，手机拍照有什么小技巧吗？特别是怎么拍出那种温柔的氛围感？期待你的分享～',
    TIMEZONE('utc', NOW()) - INTERVAL '3 days'
  ),
  (
    'Mia',
    'mia@example.com',
    '💖 感谢分享',
    '你好～关注你的博客有一段时间了，真的很喜欢你的内容！从美妆到穿搭，从美食到旅行，每一篇都很用心。希望你能继续分享更多美好的内容～',
    TIMEZONE('utc', NOW()) - INTERVAL '1 day'
  ),
  (
    '小七',
    'xiaoqi@example.com',
    '🌸 关于护肤的问题',
    '你好！看了你的干皮护肤流程，想问问神经酰胺精华有什么品牌推荐吗？还有，换季的时候皮肤容易敏感，有什么需要注意的吗？',
    TIMEZONE('utc', NOW()) - INTERVAL '4 days'
  ),
  (
    'Joy',
    'joy@example.com',
    '✈️ 旅行攻略',
    '你好～看到你分享的徒步路线，我也想去试试！想问问需要准备什么装备吗？还有，那个地方适合新手吗？谢谢～',
    TIMEZONE('utc', NOW()) - INTERVAL '6 days'
  ),
  (
    '小星星',
    'xiaoxingxing@example.com',
    '📖 书单推荐',
    '你好！看到你分享的书单，想问问有没有适合睡前读的轻松一点的书？最近工作压力比较大，想找一些治愈系的书籍～',
    TIMEZONE('utc', NOW()) - INTERVAL '2 days'
  ),
  (
    'Sunny',
    'sunny@example.com',
    '💄 美妆产品推荐',
    '你好～想问问你用的那款眼影盘是什么牌子的？颜色好温柔，很适合春天！还有，新手化妆有什么需要注意的吗？',
    TIMEZONE('utc', NOW()) - INTERVAL '3 days'
  ),
  (
    '小鹿',
    'xiaolu@example.com',
    '👗 穿搭灵感',
    '你好！特别喜欢你的穿搭风格，想问问早春除了粉色和蓝色，还有什么颜色推荐吗？还有，小个子女生有什么穿搭技巧吗？',
    TIMEZONE('utc', NOW()) - INTERVAL '1 week'
  );

-- 标记前3条为已读（可选，用于演示已读/未读功能）
UPDATE messages 
SET read = TRUE 
WHERE id IN (
  SELECT id FROM messages ORDER BY created_at DESC LIMIT 3
);
