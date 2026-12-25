import { useNavigate } from 'react-router'
import { ItemForm } from '../components/ItemForm'
import { PageHeader } from '../components/PageHeader'
import { useToast } from '../hooks/useToast'
import { createItem } from '../lib/itemsApi'

export function ItemNewPage() {
  const navigate = useNavigate()
  const showToast = useToast()

  async function handleSubmit(row) {
    const created = await createItem(row)
    showToast('기록을 저장했습니다.')
    navigate(`/items/${created.id}`, { replace: true, viewTransition: true })
  }

  return (
    <>
      <PageHeader title="기록하기" />
      <ItemForm submitLabel="저장" cancelTo="/items" onSubmit={handleSubmit} />
    </>
  )
}
