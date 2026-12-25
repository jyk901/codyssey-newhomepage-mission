import { RouterProvider } from 'react-router/dom'
import { ErrorState } from './components/ErrorState'
import { AuthProvider } from './context/AuthProvider'
import { ToastProvider } from './context/ToastProvider'
import { isSupabaseConfigured } from './lib/supabase'
import { router } from './router'

export function App() {
  if (!isSupabaseConfigured) {
    return (
      <main className="page">
        <ErrorState message="환경변수 VITE_SUPABASE_URL과 VITE_SUPABASE_ANON_KEY가 설정되지 않았습니다. 값을 등록한 뒤 다시 빌드하세요." />
      </main>
    )
  }

  return (
    <AuthProvider>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </AuthProvider>
  )
}
