import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Archive() {
  const [archivedPosts, setArchivedPosts] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchArchivedPosts()
  }, [])

  const fetchArchivedPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          categories (
            id,
            name,
            color
          )
        `)
        .order('created_at', { ascending: false })

      if (error) throw error

      // 按年份和月份分组
      const grouped = {}
      data?.forEach((post) => {
        const date = new Date(post.created_at)
        const year = date.getFullYear()
        const month = date.getMonth() + 1
        const key = `${year}年${month}月`

        if (!grouped[key]) {
          grouped[key] = []
        }
        grouped[key].push(post)
      })

      setArchivedPosts(grouped)
    } catch (error) {
      console.error('获取归档文章失败:', error.message)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const sortedKeys = Object.keys(archivedPosts).sort((a, b) => {
    // 按时间倒序排列
    return b.localeCompare(a)
  })

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-pink-500 text-lg">💫 加载中...</div>
      </div>
    )
  }

  return (
    <div className="px-4 py-10 max-w-4xl mx-auto">
      <div className="mb-10">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-2">
          📅 文章归档
        </h1>
        <p className="text-gray-600 text-lg">按时间查看所有文章</p>
      </div>

      {sortedKeys.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🌸</div>
          <p className="text-gray-500 text-lg">还没有文章呢～</p>
        </div>
      ) : (
        <div className="space-y-8">
          {sortedKeys.map((key) => (
            <div key={key} className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-md p-6 border border-pink-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-3 border-b border-pink-100">
                {key}
              </h2>
              <div className="space-y-3">
                {archivedPosts[key].map((post) => (
                  <Link
                    key={post.id}
                    to={`/post/${post.id}`}
                    className="flex items-start gap-4 p-4 bg-pink-50/50 rounded-lg hover:bg-pink-100/50 transition-colors group"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {post.categories && (
                          <span
                            className="text-xs font-semibold px-2 py-1 rounded-full"
                            style={{
                              backgroundColor: post.categories.color + '15',
                              color: post.categories.color,
                              border: '1px solid ' + post.categories.color + '30'
                            }}
                          >
                            {post.categories.name}
                          </span>
                        )}
                        <span className="text-xs text-gray-500">
                          {formatDate(post.created_at)}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800 group-hover:text-pink-600 transition-colors mb-1">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {post.excerpt}
                        </p>
                      )}
                    </div>
                    <span className="text-pink-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

