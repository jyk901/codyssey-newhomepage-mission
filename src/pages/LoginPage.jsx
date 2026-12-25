import { useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import { Button } from '../components/Button'
import { ErrorState } from '../components/ErrorState'
import { Field } from '../components/Field'
import { PageHeader } from '../components/PageHeader'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import { toMessage } from '../lib/errors'

function validate({ email, password }) {
  const errors = {}
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = '이메일 주소를 정확히 입력하세요.'
  if (password.length < 6) errors.password = '비밀번호는 6자 이상 입력하세요.'
  return errors
}

export function LoginPage() {
  const { user, signIn, signUp } = useAuth()
  const showToast = useToast()
  const location = useLocation()

  const [mode, setMode] = useState('login')
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  const isSignUp = mode === 'signup'

  // 로그인에 성공하면 user가 바뀌어 다시 렌더링되고, 여기서 이동한다.
  if (user) return <Navigate to={location.state?.from ?? '/items'} replace />

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function toggleMode() {
    setMode(isSignUp ? 'login' : 'signup')
    setErrors({})
    setSubmitError(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setSubmitError(null)
    try {
      const email = values.email.trim()
      if (isSignUp) {
        const { signedIn } = await signUp(email, values.password)
        if (signedIn) {
          showToast('가입했습니다.')
        } else {
          showToast('인증 메일을 보냈습니다. 메일의 링크를 누른 뒤 로그인하세요.')
          setMode('login')
        }
      } else {
        await signIn(email, values.password)
        showToast('로그인했습니다.')
      }
    } catch (error) {
      setSubmitError(error)
    } finally {
      setSubmitting(false)
    }
  }

  const label = isSignUp ? '가입하기' : '로그인'

  return (
    <div className="narrow">
      <PageHeader
        title={isSignUp ? '회원가입' : '로그인'}
        description={location.state?.from && '로그인하면 보려던 화면으로 이어집니다.'}
      />
      <form className="form" onSubmit={handleSubmit} noValidate>
        <Field
          label="이메일"
          type="email"
          name="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Field
          label="비밀번호"
          type="password"
          name="password"
          autoComplete={isSignUp ? 'new-password' : 'current-password'}
          required
          value={values.password}
          onChange={handleChange}
          error={errors.password}
          hint={isSignUp ? '6자 이상' : undefined}
        />
        {submitError && <ErrorState message={toMessage(submitError)} />}
        <div className="actions">
          <Button type="submit" loading={submitting}>
            {submitting ? '처리하는 중' : label}
          </Button>
          <Button variant="text" disabled={submitting} onClick={toggleMode}>
            {isSignUp ? '이미 계정이 있습니다' : '처음이라면 회원가입'}
          </Button>
        </div>
      </form>
    </div>
  )
}
