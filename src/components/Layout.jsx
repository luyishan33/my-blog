import { Link, useLocation } from 'react-router-dom'

export default function Layout({ children }) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50">
      {/* 导航栏 */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex">
              <Link to="/" className="flex items-center">
                <span className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                  ✨ 我的小空间
                </span>
              </Link>
              <div className="hidden sm:ml-8 sm:flex sm:space-x-6">
                <Link
                  to="/"
                  className={`inline-flex items-center px-4 pt-1 border-b-2 text-sm font-medium transition-colors ${
                    location.pathname === '/'
                      ? 'border-pink-400 text-pink-600'
                      : 'border-transparent text-gray-600 hover:border-pink-200 hover:text-pink-500'
                  }`}
                >
                  🏠 首页
                </Link>
                <Link
                  to="/about"
                  className={`inline-flex items-center px-4 pt-1 border-b-2 text-sm font-medium transition-colors ${
                    location.pathname === '/about'
                      ? 'border-pink-400 text-pink-600'
                      : 'border-transparent text-gray-600 hover:border-pink-200 hover:text-pink-500'
                  }`}
                >
                  💕 关于我
                </Link>
              </div>
            </div>
          </div>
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

