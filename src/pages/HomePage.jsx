import { AsyncView } from '../components/AsyncView'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { ItemList } from '../components/ItemList'
import { useAuth } from '../hooks/useAuth'
import { useItems } from '../hooks/useItems'

export function HomePage() {
  const { user } = useAuth()
  const { items, loading, error, reload } = useItems({ limit: 3 })

  return (
    <>
      <section className="hero">
        <h1>읽다가 멈춘 문장을 꽂아 두세요</h1>
        <p>책 제목과 마음에 남은 문장, 짧은 감상을 적어 두는 독서 노트입니다.</p>
        <div className="actions">
          <Button to="/items/new">기록하기</Button>
          <Button variant="secondary" to="/items">
            목록 보기
          </Button>
        </div>
      </section>

      <section>
        <h2>최근 기록</h2>
        <AsyncView
          loading={loading}
          error={error}
          onRetry={reload}
          isEmpty={items?.length === 0}
          empty={<EmptyState message="표시할 데이터가 없습니다. 첫 기록을 남겨 보세요." />}
        >
          {() => <ItemList items={items} currentUserId={user?.id} />}
        </AsyncView>
      </section>
    </>
  )
}
