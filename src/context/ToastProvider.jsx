import { useCallback, useEffect, useState } from 'react'
import { Toast } from '../components/Toast'
import { ToastContext } from './contexts'

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, key: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext value={showToast}>
      {children}
      <div className="toast-region" role="status">
        {toast && <Toast key={toast.key} message={toast.message} type={toast.type} />}
      </div>
    </ToastContext>
  )
}
