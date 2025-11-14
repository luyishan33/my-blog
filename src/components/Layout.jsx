import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function Layout({ children }) {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { path: '/', label: '🏠 首页', emoji: '🏠' },
    { path: '/categories', label: '🏷️ 分类', emoji: '🏷️' },
    { path: '/archive', label: '📅 归档', emoji: '📅' },
    { path: '/search', label: '🔍 搜索', emoji: '🔍' },
    { path: '/contact', label: '💌 联系', emoji: '💌' },
    { path: '/about', label: '💕 关于我', emoji: '💕' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50">
      {/* 导航栏 */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <span className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                  ✨ 我的小空间
                </span>
              </Link>
              {/* 桌面端导航 */}
              <div className="hidden lg:ml-8 lg:flex lg:space-x-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`inline-flex items-center px-3 pt-1 border-b-2 text-sm font-medium transition-colors ${
                      location.pathname === link.path
                        ? 'border-pink-400 text-pink-600'
                        : 'border-transparent text-gray-600 hover:border-pink-200 hover:text-pink-500'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            
            {/* 移动端菜单按钮 */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-600 hover:text-pink-600 transition-colors p-2"
                aria-label="菜单"
              >
                {mobileMenuOpen ? (
                  <span className="text-2xl">✕</span>
                ) : (
                  <span className="text-2xl">☰</span>
                )}
              </button>
            </div>
          </div>

          {/* 移动端菜单 */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-pink-100 py-4">
              <div className="space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname === link.path
                        ? 'bg-pink-100 text-pink-600'
                        : 'text-gray-600 hover:bg-pink-50 hover:text-pink-500'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* 主要内容区域 */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>

      {/* 页脚 */}
      <footer className="bg-white/60 backdrop-blur-sm border-t border-pink-100 mt-16">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm">
            ✨ © 2024 我的小空间 · 记录生活中的美好点滴
          </p>
          <p className="text-center text-gray-400 text-xs mt-2">
            使用 Supabase 和 Netlify 构建 💖
          </p>
        </div>
      </footer>
    </div>
  )
}

