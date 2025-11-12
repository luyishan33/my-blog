import { createClient } from '@supabase/supabase-js'

// 请将以下值替换为你的 Supabase 项目凭证
// 在 Supabase 控制台的 Settings > API 中可以找到这些值
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

