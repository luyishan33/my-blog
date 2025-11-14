import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.message) {
      alert('请填写所有必填项～')
      return
    }

    try {
      setSubmitting(true)
      
      // 保存留言到 Supabase messages 表
      const { error } = await supabase
        .from('messages')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            subject: formData.subject || '',
            message: formData.message
          }
        ])

      if (error) throw error
      
      setSubmitted(true)
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      })
    } catch (error) {
      console.error('提交失败:', error)
      alert('提交失败，请稍后重试')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="px-4 py-10 max-w-2xl mx-auto">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-12 text-center border border-pink-100">
          <div className="text-6xl mb-4">💖</div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-4">
            感谢你的留言！
          </h2>
          <p className="text-gray-600 mb-6">
            我会尽快回复你的～💕
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all transform hover:scale-105 font-medium"
          >
            再发一条
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 py-10 max-w-2xl mx-auto">
      <div className="mb-10">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-2">
          💌 联系我
        </h1>
        <p className="text-gray-600 text-lg">有什么想说的，都可以告诉我～</p>
      </div>

      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 md:p-10 border border-pink-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              ✨ 你的名字 <span className="text-pink-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-5 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-all"
              placeholder="输入你的名字"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              📧 邮箱地址 <span className="text-pink-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-5 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-all"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
              📝 主题（可选）
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-5 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-all"
              placeholder="留言主题"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
              💕 留言内容 <span className="text-pink-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              className="w-full px-5 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white transition-all resize-none"
              placeholder="写下你想说的话..."
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl hover:from-pink-600 hover:to-rose-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed shadow-lg shadow-pink-200 hover:shadow-xl transition-all transform hover:scale-105 font-medium text-lg"
          >
            {submitting ? '💫 发送中...' : '💖 发送留言'}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-pink-100">
          <p className="text-sm text-gray-600 text-center">
            也可以通过以下方式联系我：
          </p>
          <div className="flex justify-center gap-6 mt-4">
            <a
              href="mailto:example@example.com"
              className="text-pink-600 hover:text-rose-500 transition-colors"
            >
              📧 邮箱
            </a>
            <a
              href="https://example.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-600 hover:text-rose-500 transition-colors"
            >
              🔗 网站
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

