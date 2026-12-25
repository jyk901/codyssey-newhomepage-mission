import { useState } from 'react'
import { AsyncView } from '../components/AsyncView'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { ItemList } from '../components/ItemList'
import { PageHeader } from '../components/PageHeader'
import { useAuth } from '../hooks/useAuth'
import { useItems } from '../hooks/useItems'
import { useToast } from '../hooks/useToast'
import { toMessage } from '../lib/errors'
import { STATUS_LABELS } from '../lib/itemFields'

export function ProfilePage() {
  const { user, signOut } = useAuth()
  const { items, loading, error, reload } = useItems({ userId: user.id })
  const showToast = useToast()
  const [signingOut, setSigningOut] = useState(false)

  async function handleSignOut() {
    setSigningOut(true)
    try {
      await signOut()
      showToast('로그아웃했습니다.')
    } catch (err) {
      showToast(toMessage(err), 'error')
      setSigningOut(false)
    }
  }

  return (
    <>
      <PageHeader
        title="내 서재"
        description={user.email}
        action={
          <Button variant="secondary" loading={signingOut} onClick={handleSignOut}>
            로그아웃
          </Button>
        }
      />
      <AsyncView
        loading={loading}
        error={error}
        onRetry={reload}
        isEmpty={items?.length === 0}
        empty={<EmptyState action={<Button to="/items/new">첫 기록 남기기</Button>} />}
      >
        {() => (
          <>
            <dl className="stats">
              {Object.entries(STATUS_LABELS).map(([status, label]) => (
                <div key={status}>
                  <dt>{label}</dt>
                  <dd>{items.filter((item) => item.status === status).length}권</dd>
                </div>
              ))}
            </dl>
            <ItemList items={items} currentUserId={user.id} />
          </>
        )}
      </AsyncView>
    </>
  )
}
