import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [posts, setPosts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState(null)

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    fetchPosts()
  }, [selectedCategory])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      let query = supabase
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

      if (selectedCategory) {
        query = query.eq('category_id', selectedCategory)
      }

      const { data, error } = await query

      if (error) throw error
      setPosts(data || [])
    } catch (error) {
      console.error('获取文章列表失败:', error.message)
    } finally {
      setLoading(false)
    }
  }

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
      {/* 标题和分类筛选 */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-2">
          💖 我的分享
        </h1>
        <p className="text-gray-600 text-lg mb-6">记录生活中的每一个美好瞬间</p>
        
        {/* 分类筛选 */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all transform hover:scale-105 ${
              selectedCategory === null
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-200'
                : 'bg-white/80 text-gray-600 hover:bg-pink-50 hover:text-pink-600 border border-pink-100'
            }`}
          >
            ✨ 全部
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all transform hover:scale-105 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-200'
                  : 'bg-white/80 text-gray-600 hover:bg-pink-50 hover:text-pink-600 border border-pink-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* 文章列表 */}
      {posts.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🌸</div>
          <p className="text-gray-500 text-lg">还没有文章呢，快来写第一篇吧～</p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.id}
              to={`/post/${post.id}`}
              className="group bg-white/90 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-pink-100 hover:border-pink-200 transform hover:-translate-y-1"
            >
              {post.cover_image && (
                <div className="relative overflow-hidden">
                  <img
                    src={post.cover_image}
                    alt={post.title}
                    className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              )}
              <div className="p-6">
                {post.categories && (
                  <span
                    className="inline-block px-3 py-1.5 text-xs font-semibold rounded-full mb-3 shadow-sm"
                    style={{
                      backgroundColor: post.categories.color + '15',
                      color: post.categories.color,
                      border: '1px solid ' + post.categories.color + '30'
                    }}
                  >
                    {post.categories.name}
                  </span>
                )}
                <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-pink-600 transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                  {post.excerpt || post.content?.substring(0, 100) + '...'}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500 pt-3 border-t border-pink-50">
                  <span className="flex items-center">
                    <span className="mr-1">📅</span>
                    {formatDate(post.created_at)}
                  </span>
                  <span className="text-pink-500 group-hover:text-rose-500 transition-colors flex items-center">
                    阅读更多 
                    <span className="ml-1 transform group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

