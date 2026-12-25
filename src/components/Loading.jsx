import { Spinner } from './Spinner'

export function Loading({ message = '불러오는 중입니다.' }) {
  return (
    <div className="state" role="status">
      <Spinner size="large" />
      <p>{message}</p>
    </div>
  )
}
