import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [categoryPosts, setCategoryPosts] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    if (categories.length > 0) {
      fetchPostsByCategory()
    }
  }, [categories])

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')

      if (error) throw error
      setCategories(data || [])
    } catch (error) {
      console.error('获取分类失败:', error.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchPostsByCategory = async () => {
    try {
      const postsMap = {}
      
      for (const category of categories) {
        const { data, error } = await supabase
          .from('posts')
          .select('id, title, created_at, excerpt')
          .eq('category_id', category.id)
          .order('created_at', { ascending: false })
          .limit(5)

        if (!error && data) {
          postsMap[category.id] = data
        }
      }
      
      setCategoryPosts(postsMap)
    } catch (error) {
      console.error('获取分类文章失败:', error.message)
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

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-pink-500 text-lg">💫 加载中...</div>
      </div>
    )
  }

  return (
    <div className="px-4 py-10">
      <div className="mb-10">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-2">
          🏷️ 全部分类
        </h1>
        <p className="text-gray-600 text-lg">探索不同主题的内容</p>
      </div>

      {categories.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🌸</div>
          <p className="text-gray-500 text-lg">还没有分类呢～</p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const posts = categoryPosts[category.id] || []
            return (
              <div
                key={category.id}
                className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-pink-100 p-6"
              >
                <div className="mb-4">
                  <h2
                    className="text-2xl font-bold mb-2"
                    style={{ color: category.color }}
                  >
                    {category.name}
                  </h2>
                  {category.description && (
                    <p className="text-gray-600 text-sm">{category.description}</p>
                  )}
                </div>

                {posts.length > 0 ? (
                  <div className="space-y-3">
                    <p className="text-sm text-gray-500 mb-2">
                      最新文章 ({posts.length})
                    </p>
                    {posts.map((post) => (
                      <Link
                        key={post.id}
                        to={`/post/${post.id}`}
                        className="block p-3 bg-pink-50/50 rounded-lg hover:bg-pink-100/50 transition-colors group"
                      >
                        <h3 className="text-sm font-semibold text-gray-800 group-hover:text-pink-600 transition-colors line-clamp-2 mb-1">
                          {post.title}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {formatDate(post.created_at)}
                        </p>
                      </Link>
                    ))}
                    <Link
                      to={`/?category=${category.id}`}
                      className="block text-center text-sm text-pink-600 hover:text-rose-500 font-medium mt-4"
                      style={{ color: category.color }}
                    >
                      查看全部 →
                    </Link>
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm">暂无文章</p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

