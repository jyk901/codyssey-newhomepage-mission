import { useNavigate, useParams } from 'react-router'
import { AsyncView } from '../components/AsyncView'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { ItemForm } from '../components/ItemForm'
import { PageHeader } from '../components/PageHeader'
import { useAuth } from '../hooks/useAuth'
import { useItemDetail } from '../hooks/useItemDetail'
import { useToast } from '../hooks/useToast'
import { toFormValues } from '../lib/itemFields'
import { updateItem } from '../lib/itemsApi'

export function ItemEditPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const { item, loading, error, reload } = useItemDetail(id)
  const navigate = useNavigate()
  const showToast = useToast()

  async function handleSubmit(row) {
    await updateItem(id, row)
    showToast('기록을 수정했습니다.')
    navigate(`/items/${id}`, { replace: true, viewTransition: true })
  }

  return (
    <>
      <PageHeader title="기록 수정" />
      <AsyncView
        loading={loading}
        error={error}
        onRetry={reload}
        isEmpty={item?.user_id !== user.id}
        empty={
          <EmptyState
            message="수정할 수 있는 기록이 아닙니다. 본인이 쓴 기록만 고칠 수 있습니다."
            action={<Button to="/items">목록으로</Button>}
          />
        }
      >
        {() => (
          <ItemForm
            key={item.id}
            initialValues={toFormValues(item)}
            submitLabel="수정 내용 저장"
            cancelTo={`/items/${id}`}
            onSubmit={handleSubmit}
          />
        )}
      </AsyncView>
    </>
  )
}
