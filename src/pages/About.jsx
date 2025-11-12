import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function About() {
  const [profile, setProfile] = useState(null)
  const [stats, setStats] = useState({
    postsCount: 0,
    categoriesCount: 0,
    commentsCount: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProfile()
    fetchStats()
  }, [])

  const fetchProfile = async () => {
    try {
      // 从 profiles 表获取个人信息
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .limit(1)
        .single()

      if (error && error.code !== 'PGRST116') {
        // PGRST116 表示没有找到数据，这是正常的
        throw error
      }

      // 如果没有数据，使用默认值
      if (!data) {
        setProfile({
          name: '💕 我的小空间',
          bio: '✨ 欢迎来到我的小空间～\n\n💖 这里记录着我的生活点滴、美妆心得、穿搭灵感、美食探店和旅行游记。\n\n🌸 我喜欢分享生活中的美好瞬间，也喜欢记录每一个值得纪念的时刻。\n\n💕 希望这些分享能给你带来一些温暖和启发～\n\n让我们一起记录生活中的每一个美好瞬间吧 ✨',
          avatar: null,
          email: 'example@example.com',
          location: '中国',
          website: 'https://example.com'
        })
      } else {
        setProfile(data)
      }
    } catch (error) {
      console.error('获取个人信息失败:', error.message)
      // 使用默认值
      setProfile({
        name: '💕 我的小空间',
        bio: '✨ 欢迎来到我的小空间～\n\n💖 这里记录着我的生活点滴、美妆心得、穿搭灵感、美食探店和旅行游记。\n\n🌸 我喜欢分享生活中的美好瞬间，也喜欢记录每一个值得纪念的时刻。\n\n💕 希望这些分享能给你带来一些温暖和启发～\n\n让我们一起记录生活中的每一个美好瞬间吧 ✨',
        avatar: null,
        email: 'example@example.com',
        location: '中国',
        website: 'https://example.com'
      })
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      // 获取文章数量
      const { count: postsCount } = await supabase
        .from('posts')
        .select('*', { count: 'exact', head: true })

      // 获取分类数量
      const { count: categoriesCount } = await supabase
        .from('categories')
        .select('*', { count: 'exact', head: true })

      // 获取评论数量
      const { count: commentsCount } = await supabase
        .from('comments')
        .select('*', { count: 'exact', head: true })

      setStats({
        postsCount: postsCount || 0,
        categoriesCount: categoriesCount || 0,
        commentsCount: commentsCount || 0
      })
    } catch (error) {
      console.error('获取统计数据失败:', error.message)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-pink-500 text-lg">💫 加载中...</div>
      </div>
    )
  }

  return (
    <div className="px-4 py-10 max-w-4xl mx-auto">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden border border-pink-100">
        <div className="p-10 md:p-14">
          {/* 头像和基本信息 */}
          <div className="flex flex-col md:flex-row items-center md:items-start mb-10">
            {profile?.avatar ? (
              <div className="relative mb-6 md:mb-0 md:mr-10">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-40 h-40 rounded-full object-cover border-4 border-pink-200 shadow-lg"
                />
                <div className="absolute -bottom-2 -right-2 text-4xl">✨</div>
              </div>
            ) : (
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white text-5xl font-bold mb-6 md:mb-0 md:mr-10 shadow-lg border-4 border-pink-200">
                {profile?.name?.charAt(0) || '💖'}
              </div>
            )}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-3">
                {profile?.name || '💕 我的小空间'}
              </h1>
              {profile?.location && (
                <p className="text-gray-600 mb-2 text-lg flex items-center justify-center md:justify-start">
                  <span className="mr-2">📍</span>
                  {profile.location}
                </p>
              )}
              {profile?.email && (
                <p className="text-gray-600 mb-2 text-lg flex items-center justify-center md:justify-start">
                  <span className="mr-2">📧</span>
                  {profile.email}
                </p>
              )}
              {profile?.website && (
                <a
                  href={profile.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-rose-500 hover:underline text-lg flex items-center justify-center md:justify-start transition-colors"
                >
                  <span className="mr-2">🔗</span>
                  {profile.website}
                </a>
              )}
            </div>
          </div>

          {/* 个人简介 */}
          <div className="mb-10 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-8 border border-pink-100">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-6 flex items-center">
              <span className="mr-3">💕</span>
              关于我
            </h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
              {profile?.bio || '✨ 欢迎来到我的小空间～\n\n这里记录着我的生活点滴、学习笔记和美好瞬间。希望这些分享能给你带来一些温暖和启发 💖'}
            </p>
          </div>

          {/* 统计数据 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-8 text-center border border-pink-200 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-3">📝</div>
              <div className="text-4xl font-bold text-pink-600 mb-2">
                {stats.postsCount}
              </div>
              <div className="text-gray-600 font-medium">文章</div>
            </div>
            <div className="bg-gradient-to-br from-rose-50 to-rose-100 rounded-xl p-8 text-center border border-rose-200 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-3">🏷️</div>
              <div className="text-4xl font-bold text-rose-600 mb-2">
                {stats.categoriesCount}
              </div>
              <div className="text-gray-600 font-medium">分类</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8 text-center border border-purple-200 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-3">💬</div>
              <div className="text-4xl font-bold text-purple-600 mb-2">
                {stats.commentsCount}
              </div>
              <div className="text-gray-600 font-medium">评论</div>
            </div>
          </div>

          {/* 兴趣爱好/标签 */}
          <div className="mt-10">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-6 flex items-center">
              <span className="mr-3">✨</span>
              我的标签
            </h2>
            <div className="flex flex-wrap gap-3">
              <span className="px-5 py-2.5 bg-gradient-to-r from-pink-100 to-rose-100 rounded-full text-sm font-medium text-pink-700 border border-pink-200 shadow-sm">
                💖 生活记录
              </span>
              <span className="px-5 py-2.5 bg-gradient-to-r from-pink-100 to-rose-100 rounded-full text-sm font-medium text-pink-700 border border-pink-200 shadow-sm">
                📚 学习分享
              </span>
              <span className="px-5 py-2.5 bg-gradient-to-r from-pink-100 to-rose-100 rounded-full text-sm font-medium text-pink-700 border border-pink-200 shadow-sm">
                🎨 创意灵感
              </span>
              <span className="px-5 py-2.5 bg-gradient-to-r from-pink-100 to-rose-100 rounded-full text-sm font-medium text-pink-700 border border-pink-200 shadow-sm">
                🌸 美好日常
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

