import { createBrowserRouter } from 'react-router'
import { Layout } from './components/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { HomePage } from './pages/HomePage'
import { ItemDetailPage } from './pages/ItemDetailPage'
import { ItemEditPage } from './pages/ItemEditPage'
import { ItemNewPage } from './pages/ItemNewPage'
import { ItemsPage } from './pages/ItemsPage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProfilePage } from './pages/ProfilePage'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/items', element: <ItemsPage /> },
      { path: '/items/:id', element: <ItemDetailPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: '/items/new', element: <ItemNewPage /> },
          { path: '/items/:id/edit', element: <ItemEditPage /> },
          { path: '/profile', element: <ProfilePage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
