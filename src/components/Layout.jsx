import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { useAuth } from '../hooks/useAuth'

function NavItem({ to, end, children }) {
  return (
    <NavLink to={to} end={end} viewTransition>
      {children}
    </NavLink>
  )
}

export function Layout() {
  const { user, loading } = useAuth()

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="site-header__logo" to="/" viewTransition>
            책갈피
          </Link>
          <nav aria-label="주 메뉴">
            <NavItem to="/items" end>
              기록 목록
            </NavItem>
            <NavItem to="/items/new">기록하기</NavItem>
            {!loading &&
              (user ? (
                <NavItem to="/profile">내 서재</NavItem>
              ) : (
                <NavItem to="/login">로그인</NavItem>
              ))}
          </nav>
        </div>
      </header>
      <main className="page">
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  )
}
