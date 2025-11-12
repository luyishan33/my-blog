import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [commentText, setCommentText] = useState('')
  const [commenterName, setCommenterName] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchPost()
    fetchComments()
  }, [id])

  const fetchPost = async () => {
    try {
      setLoading(true)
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
        .eq('id', id)
        .single()

      if (error) throw error
      setPost(data)
    } catch (error) {
      console.error('获取文章失败:', error.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchComments = async () => {
    try {
      const { data, error } = await supabase
        .from('comments')
        .select('*')
        .eq('post_id', id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setComments(data || [])
    } catch (error) {
      console.error('获取评论失败:', error.message)
    }
  }

  const handleSubmitComment = async (e) => {
    e.preventDefault()
    if (!commentText.trim() || !commenterName.trim()) {
      alert('请填写姓名和评论内容')
      return
    }

    try {
      setSubmitting(true)
      const { error } = await supabase
        .from('comments')
        .insert([
          {
            post_id: id,
            author_name: commenterName,
            content: commentText,
            created_at: new Date().toISOString()
          }
        ])

      if (error) throw error

      // 清空表单并刷新评论列表
      setCommentText('')
      setCommenterName('')
      fetchComments()
    } catch (error) {
      console.error('提交评论失败:', error.message)
      alert('提交评论失败，请稍后重试')
    } finally {
      setSubmitting(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-pink-500 text-lg">💫 加载中...</div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🌸</div>
        <p className="text-gray-500 text-lg mb-4">文章不存在呢～</p>
        <Link to="/" className="text-pink-600 hover:text-rose-500 hover:underline mt-4 inline-block flex items-center">
          <span className="mr-2">←</span> 返回首页
        </Link>
      </div>
    )
  }

  return (
    <div className="px-4 py-10 max-w-4xl mx-auto">
      {/* 返回按钮 */}
      <Link
        to="/"
        className="inline-flex items-center text-pink-600 hover:text-rose-500 mb-8 transition-colors group"
      >
        <span className="mr-2 transform group-hover:-translate-x-1 transition-transform">←</span>
        <span>返回首页</span>
      </Link>

      {/* 文章内容 */}
      <article className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden border border-pink-100">
        {post.cover_image && (
          <div className="relative overflow-hidden">
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full h-64 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        )}
        <div className="p-8 md:p-12">
          {post.categories && (
            <span
              className="inline-block px-4 py-2 text-sm font-semibold rounded-full mb-6 shadow-sm"
              style={{
                backgroundColor: post.categories.color + '15',
                color: post.categories.color,
                border: '1px solid ' + post.categories.color + '30'
              }}
            >
              {post.categories.name}
            </span>
          )}
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center text-gray-500 text-sm mb-8 pb-6 border-b border-pink-100">
            <span className="flex items-center">
              <span className="mr-2">📅</span>
              {formatDate(post.created_at)}
            </span>
          </div>
          <div
            className="prose prose-lg max-w-none prose-headings:text-gray-800 prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-pink-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>

      {/* 评论区域 */}
      <div className="mt-10 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 md:p-10 border border-pink-100">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-8 flex items-center">
          <span className="mr-3">💬</span>
          评论 ({comments.length})
        </h2>

        {/* 评论表单 */}
        <form onSubmit={handleSubmitComment} className="mb-10 bg-pink-50/50 rounded-xl p-6 border border-pink-100">
          <div className="mb-4">
            <input
              type="text"
              value={commenterName}
              onChange={(e) => setCommenterName(e.target.value)}
              placeholder="✨ 你的名字"
              className="w-full px-5 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-all"
              required
            />
          </div>
          <div className="mb-4">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="💕 写下你的想法..."
              rows="4"
              className="w-full px-5 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-all resize-none"
              required
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl hover:from-pink-600 hover:to-rose-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed shadow-lg shadow-pink-200 hover:shadow-xl transition-all transform hover:scale-105 font-medium"
          >
            {submitting ? '💫 提交中...' : '💖 提交评论'}
          </button>
        </form>

        {/* 评论列表 */}
        <div className="space-y-6">
          {comments.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-3">🌸</div>
              <p className="text-gray-500">还没有评论呢，快来第一个留言吧～</p>
            </div>
          ) : (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="bg-pink-50/50 rounded-xl p-5 border border-pink-100 hover:border-pink-200 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-gray-800 flex items-center">
                    <span className="mr-2">💕</span>
                    {comment.author_name}
                  </span>
                  <span className="text-sm text-gray-500">
                    {formatDate(comment.created_at)}
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed pl-6">{comment.content}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

