import { useEffect, useId, useRef } from 'react'
import { Button } from './Button'
import { ErrorState } from './ErrorState'

/** 부모가 조건부로 렌더링하면 열리고, 사라지면 닫힌다. */
export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  loading,
  errorMessage,
  onConfirm,
  onCancel,
}) {
  const ref = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal() // 포커스 가두기와 Esc 닫기를 브라우저가 처리한다
    return () => dialog.close()
  }, [])

  function handleCancel(event) {
    event.preventDefault()
    if (!loading) onCancel()
  }

  return (
    <dialog ref={ref} className="dialog" aria-labelledby={titleId} onCancel={handleCancel}>
      <h2 id={titleId}>{title}</h2>
      <p>{description}</p>
      {errorMessage && <ErrorState message={errorMessage} />}
      <div className="actions">
        <Button variant="danger" loading={loading} onClick={onConfirm}>
          {confirmLabel}
        </Button>
        <Button variant="secondary" disabled={loading} onClick={onCancel}>
          취소
        </Button>
      </div>
    </dialog>
  )
}
