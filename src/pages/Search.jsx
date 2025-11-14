import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  useEffect(() => {
    const query = searchParams.get('q')
    if (query) {
      setSearchQuery(query)
      performSearch(query)
    }
  }, [searchParams])

  const performSearch = async (query) => {
    if (!query.trim()) {
      setResults([])
      setHasSearched(false)
      return
    }

    try {
      setLoading(true)
      setHasSearched(true)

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
        .or(`title.ilike.%${query}%,content.ilike.%${query}%,excerpt.ilike.%${query}%`)
        .order('created_at', { ascending: false })

      if (error) throw error
      setResults(data || [])
    } catch (error) {
      console.error('搜索失败:', error.message)
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const query = searchQuery.trim()
    setSearchParams({ q: query })
    performSearch(query)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="px-4 py-10 max-w-4xl mx-auto">
      <div className="mb-10">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-2">
          🔍 搜索文章
        </h1>
        <p className="text-gray-600 text-lg">输入关键词搜索你感兴趣的内容</p>
      </div>

      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 输入关键词搜索..."
            className="flex-1 px-5 py-4 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-all text-lg"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl hover:from-pink-600 hover:to-rose-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed shadow-lg shadow-pink-200 hover:shadow-xl transition-all transform hover:scale-105 font-medium"
          >
            {loading ? '💫 搜索中...' : '搜索'}
          </button>
        </div>
      </form>

      {loading && (
        <div className="flex justify-center items-center py-16">
          <div className="text-pink-500 text-lg">💫 搜索中...</div>
        </div>
      )}

      {!loading && hasSearched && (
        <div>
          {results.length === 0 ? (
            <div className="text-center py-16 bg-white/90 backdrop-blur-sm rounded-2xl border border-pink-100">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-gray-500 text-lg mb-2">没有找到相关文章</p>
              <p className="text-gray-400 text-sm">试试其他关键词吧～</p>
            </div>
          ) : (
            <div>
              <p className="text-gray-600 mb-6">
                找到 <span className="text-pink-600 font-semibold">{results.length}</span> 篇相关文章
              </p>
              <div className="space-y-4">
                {results.map((post) => (
                  <Link
                    key={post.id}
                    to={`/post/${post.id}`}
                    className="block bg-white/90 backdrop-blur-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-pink-100 hover:border-pink-200 transform hover:-translate-y-1"
                  >
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        {post.categories && (
                          <span
                            className="inline-block px-3 py-1 text-xs font-semibold rounded-full"
                            style={{
                              backgroundColor: post.categories.color + '15',
                              color: post.categories.color,
                              border: '1px solid ' + post.categories.color + '30'
                            }}
                          >
                            {post.categories.name}
                          </span>
                        )}
                        <span className="text-sm text-gray-500">
                          {formatDate(post.created_at)}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 hover:text-pink-600 transition-colors">
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                          {post.excerpt}
                        </p>
                      )}
                      <span className="text-pink-500 text-sm font-medium flex items-center">
                        阅读更多 →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!hasSearched && (
        <div className="text-center py-16 bg-white/90 backdrop-blur-sm rounded-2xl border border-pink-100">
          <div className="text-6xl mb-4">💫</div>
          <p className="text-gray-500 text-lg">输入关键词开始搜索吧～</p>
        </div>
      )}
    </div>
  )
}

