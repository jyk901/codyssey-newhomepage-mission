import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'

export function NotFoundPage() {
  return (
    <>
      <PageHeader title="페이지를 찾을 수 없습니다" />
      <EmptyState
        message="주소가 바뀌었거나 잘못 입력되었습니다."
        action={<Button to="/">홈으로</Button>}
      />
    </>
  )
}
