import { useMemo, useState } from 'react'
import { AsyncView } from '../components/AsyncView'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { ItemFilter } from '../components/ItemFilter'
import { ItemList } from '../components/ItemList'
import { PageHeader } from '../components/PageHeader'
import { useAuth } from '../hooks/useAuth'
import { useItems } from '../hooks/useItems'

export function ItemsPage() {
  const { user } = useAuth()
  const { items, loading, error, reload } = useItems()
  const [status, setStatus] = useState('all')
  const [keyword, setKeyword] = useState('')

  // 걸러진 목록은 state가 아니라 items·status·keyword에서 계산되는 값이다.
  const visibleItems = useMemo(() => {
    const word = keyword.trim().toLowerCase()
    return (items ?? []).filter(
      (item) =>
        (status === 'all' || item.status === status) &&
        `${item.title} ${item.author}`.toLowerCase().includes(word),
    )
  }, [items, status, keyword])

  function resetFilter() {
    setStatus('all')
    setKeyword('')
  }

  return (
    <>
      <PageHeader title="기록 목록" action={<Button to="/items/new">기록하기</Button>} />
      <AsyncView
        loading={loading}
        error={error}
        onRetry={reload}
        isEmpty={items?.length === 0}
        empty={<EmptyState action={<Button to="/items/new">첫 기록 남기기</Button>} />}
      >
        {() => (
          <>
            <ItemFilter
              status={status}
              keyword={keyword}
              onStatusChange={setStatus}
              onKeywordChange={setKeyword}
            />
            <p className="count" role="status">
              {visibleItems.length}건
            </p>
            {visibleItems.length > 0 ? (
              <ItemList items={visibleItems} currentUserId={user?.id} />
            ) : (
              <EmptyState
                message="조건에 맞는 기록이 없습니다."
                action={
                  <Button variant="secondary" onClick={resetFilter}>
                    조건 지우기
                  </Button>
                }
              />
            )}
          </>
        )}
      </AsyncView>
    </>
  )
}
