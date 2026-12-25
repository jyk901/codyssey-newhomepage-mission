import { toMessage } from '../lib/errors'
import { EmptyState } from './EmptyState'
import { ErrorState } from './ErrorState'
import { Loading } from './Loading'

/**
 * 로딩 -> 에러 -> 빈 상태 -> 내용 순서로 하나만 보여 준다.
 * 조회가 있는 모든 페이지가 이 컴포넌트를 써서 상태 처리가 똑같아진다.
 * children은 함수로 받아, 데이터가 준비된 뒤에만 실행한다.
 */
export function AsyncView({ loading, error, onRetry, isEmpty, empty, children }) {
  if (loading) return <Loading />
  if (error) return <ErrorState message={toMessage(error)} onRetry={onRetry} />
  if (isEmpty) return empty ?? <EmptyState />
  return children()
}
