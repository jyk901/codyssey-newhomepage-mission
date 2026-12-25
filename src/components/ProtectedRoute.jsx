import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { Loading } from './Loading'

/** 로그인해야 볼 수 있는 라우트를 감싼다. 로그인하면 원래 가려던 주소로 돌아온다. */
export function ProtectedRoute({ redirectTo = '/login' }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Loading message="로그인 상태를 확인하는 중입니다." />
  if (!user) return <Navigate to={redirectTo} replace state={{ from: location.pathname }} />
  return <Outlet />
}
