import { memo } from 'react'
import { Link } from 'react-router'
import { Rating } from './Rating'
import { StatusBadge } from './StatusBadge'

/**
 * 기록 카드. to가 없으면(작성 화면의 미리보기) 링크 없이 표시만 한다.
 * memo: 검색어를 입력할 때 목록에 남아 있는 카드는 props가 그대로이므로 다시 그리지 않는다.
 */
export const ItemCard = memo(function ItemCard({ item, to, isMine = false }) {
  return (
    <article className={`card card--${item.status}`}>
      <div className="card__meta">
        <StatusBadge status={item.status} />
        {isMine && <span className="card__mine">내 기록</span>}
      </div>
      <h3 className="card__title">
        {to ? (
          <Link to={to} viewTransition>
            {item.title}
          </Link>
        ) : (
          item.title
        )}
      </h3>
      <p className="card__author">{item.author}</p>
      <p className="card__excerpt">{item.quote || item.content}</p>
      <Rating value={item.rating} />
    </article>
  )
})
