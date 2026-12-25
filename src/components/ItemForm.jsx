import { useState } from 'react'
import { toMessage } from '../lib/errors'
import { EMPTY_ITEM, STATUS_LABELS, toRow, validateItem } from '../lib/itemFields'
import { Button } from './Button'
import { ErrorState } from './ErrorState'
import { Field } from './Field'
import { ItemCard } from './ItemCard'

/**
 * 등록과 수정이 함께 쓰는 폼.
 * 입력값·검증 오류·제출 상태는 이 폼만 쓰므로 여기에 두고,
 * 저장 방법과 저장 후 이동은 페이지가 onSubmit으로 정한다.
 */
export function ItemForm({ initialValues = EMPTY_ITEM, submitLabel, cancelTo, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget

    const nextErrors = validateItem(values)
    setErrors(nextErrors)
    const [firstInvalid] = Object.keys(nextErrors)
    if (firstInvalid) {
      form.elements[firstInvalid].focus()
      return
    }

    setSubmitting(true)
    setSubmitError(null)
    try {
      await onSubmit(toRow(values))
    } catch (error) {
      setSubmitError(error)
      setSubmitting(false)
    }
  }

  const preview = {
    ...values,
    title: values.title || '책 제목',
    author: values.author || '지은이',
    content: values.content || '남긴 문장이나 감상이 여기에 보입니다.',
    rating: Number(values.rating),
  }

  return (
    <div className="editor">
      <form className="form" onSubmit={handleSubmit} noValidate>
        <Field
          label="책 제목"
          name="title"
          required
          value={values.title}
          onChange={handleChange}
          error={errors.title}
        />
        <Field
          label="지은이"
          name="author"
          required
          value={values.author}
          onChange={handleChange}
          error={errors.author}
        />
        <div className="form__row">
          <Field
            label="읽기 상태"
            as="select"
            name="status"
            value={values.status}
            onChange={handleChange}
          >
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Field>
          <Field
            label="별점"
            as="select"
            name="rating"
            value={values.rating}
            onChange={handleChange}
          >
            <option value="">아직 없음</option>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n}점
              </option>
            ))}
          </Field>
        </div>
        <Field
          label="남기고 싶은 문장"
          as="textarea"
          name="quote"
          rows={3}
          value={values.quote}
          onChange={handleChange}
          error={errors.quote}
          hint={`${values.quote.length} / 300자`}
        />
        <Field
          label="감상"
          as="textarea"
          name="content"
          rows={8}
          required
          value={values.content}
          onChange={handleChange}
          error={errors.content}
          hint="저장한 기록은 이 사이트에 온 누구나 읽을 수 있습니다."
        />

        {submitError && <ErrorState message={toMessage(submitError)} />}
        <div className="actions">
          <Button type="submit" loading={submitting}>
            {submitting ? '저장하는 중' : submitLabel}
          </Button>
          <Button variant="secondary" to={cancelTo}>
            취소
          </Button>
        </div>
      </form>

      <aside className="editor__preview">
        <h2>미리보기</h2>
        <ItemCard item={preview} />
      </aside>
    </div>
  )
}
