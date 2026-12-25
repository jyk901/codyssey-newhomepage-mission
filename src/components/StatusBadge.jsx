import { STATUS_LABELS } from '../lib/itemFields'

export function StatusBadge({ status }) {
  return <span className={`badge badge--${status}`}>{STATUS_LABELS[status]}</span>
}
