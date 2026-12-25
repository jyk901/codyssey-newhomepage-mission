import { useId } from 'react'

/**
 * 라벨 + 입력 + 오류 메시지 한 묶음.
 * as: 'input' | 'textarea' | 'select'. 값은 항상 부모의 state가 갖는다(controlled).
 */
export function Field({ label, as: Control = 'input', error, hint, required, children, ...rest }) {
  const id = useId()
  const messageId = `${id}-message`
  const message = error || hint

  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required && <span className="field__required"> (필수)</span>}
      </label>
      <Control
        id={id}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={message ? messageId : undefined}
        {...rest}
      >
        {children}
      </Control>
      {message && (
        <p id={messageId} className={error ? 'field__error' : 'field__hint'}>
          {message}
        </p>
      )}
    </div>
  )
}
