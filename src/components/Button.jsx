import { Link } from 'react-router'
import { Spinner } from './Spinner'

/** to를 주면 링크, 아니면 버튼. loading이면 비활성화하고 스피너를 보여 준다. */
export function Button({ variant = 'primary', to, loading = false, disabled, children, ...rest }) {
  const className = `button button--${variant}`

  if (to) {
    return (
      <Link className={className} to={to} viewTransition {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <button type="button" className={className} disabled={disabled || loading} {...rest}>
      {loading && <Spinner />}
      {children}
    </button>
  )
}
