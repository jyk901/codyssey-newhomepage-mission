import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { AsyncView } from '../components/AsyncView'
import { Button } from '../components/Button'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { EmptyState } from '../components/EmptyState'
import { Rating } from '../components/Rating'
import { StatusBadge } from '../components/StatusBadge'
import { useAuth } from '../hooks/useAuth'
import { useItemDetail } from '../hooks/useItemDetail'
import { useToast } from '../hooks/useToast'
import { toMessage } from '../lib/errors'
import { formatDate } from '../lib/itemFields'
import { deleteItem } from '../lib/itemsApi'

export function ItemDetailPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const { item, loading, error, reload } = useItemDetail(id)
  const navigate = useNavigate()
  const showToast = useToast()

  const [confirming, setConfirming] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState(null)

  async function handleDelete() {
    setDeleting(true)
    setDeleteError(null)
    try {
      await deleteItem(id)
      showToast('기록을 삭제했습니다.')
      navigate('/items', { replace: true, viewTransition: true })
    } catch (err) {
      setDeleteError(err)
      setDeleting(false)
    }
  }

  function closeDialog() {
    setConfirming(false)
    setDeleteError(null)
  }

  return (
    <AsyncView
      loading={loading}
      error={error}
      onRetry={reload}
      isEmpty={!item}
      empty={
        <EmptyState
          message="기록을 찾을 수 없습니다. 삭제되었거나 주소가 잘못되었습니다."
          action={<Button to="/items">목록으로</Button>}
        />
      }
    >
      {() => (
        <article className={`detail detail--${item.status}`}>
          <div className="detail__meta">
            <StatusBadge status={item.status} />
            <Rating value={item.rating} />
          </div>
          <h1>{item.title}</h1>
          <p className="detail__author">
            {item.author}
            <time dateTime={item.created_at}>{formatDate(item.created_at)} 기록</time>
          </p>
          {item.quote && <blockquote>{item.quote}</blockquote>}
          <p className="detail__content">{item.content}</p>

          <div className="actions">
            {user?.id === item.user_id && (
              <>
                <Button to={`/items/${item.id}/edit`}>수정</Button>
                <Button variant="danger" onClick={() => setConfirming(true)}>
                  삭제
                </Button>
              </>
            )}
            <Button variant="secondary" to="/items">
              목록으로
            </Button>
          </div>

          {confirming && (
            <ConfirmDialog
              title="이 기록을 삭제할까요?"
              description={`『${item.title}』 기록이 지워지며 되돌릴 수 없습니다.`}
              confirmLabel={deleting ? '삭제하는 중' : '삭제'}
              loading={deleting}
              errorMessage={deleteError && toMessage(deleteError)}
              onConfirm={handleDelete}
              onCancel={closeDialog}
            />
          )}
        </article>
      )}
    </AsyncView>
  )
}
