export function Rating({ value }) {
  if (!value) return null
  return (
    <span className="rating" role="img" aria-label={`별점 5점 만점에 ${value}점`}>
      {'★'.repeat(value)}
      <span className="rating__off">{'★'.repeat(5 - value)}</span>
    </span>
  )
}
