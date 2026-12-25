/** action에는 다음 행동으로 이어지는 버튼을 넣는다. */
export function EmptyState({ message = '표시할 데이터가 없습니다.', action }) {
  return (
    <div className="state">
      <p>{message}</p>
      {action}
    </div>
  )
}
