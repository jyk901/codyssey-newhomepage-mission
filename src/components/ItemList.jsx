import { ItemCard } from './ItemCard'

export function ItemList({ items, currentUserId }) {
  return (
    <ul className="item-list">
      {items.map((item) => (
        <li key={item.id}>
          <ItemCard item={item} to={`/items/${item.id}`} isMine={item.user_id === currentUserId} />
        </li>
      ))}
    </ul>
  )
}
