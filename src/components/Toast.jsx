export function Toast({ message, type = 'success' }) {
  return <p className={`toast toast--${type}`}>{message}</p>
}
