import { useContext } from 'react'
import { ToastContext } from '../context/contexts'

/** const showToast = useToast(); showToast('저장했습니다.') */
export function useToast() {
  return useContext(ToastContext)
}
