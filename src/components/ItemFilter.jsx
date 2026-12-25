import { STATUS_LABELS } from '../lib/itemFields'

const OPTIONS = [['all', '전체'], ...Object.entries(STATUS_LABELS)]

/** 필터 값은 목록 페이지가 갖고, 여기서는 표시하고 변경을 알리기만 한다. */
export function ItemFilter({ status, keyword, onStatusChange, onKeywordChange }) {
  return (
    <div className="filter">
      <div className="filter__tabs" role="group" aria-label="읽기 상태로 거르기">
        {OPTIONS.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={status === value}
            onClick={() => onStatusChange(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <input
        type="search"
        aria-label="제목 또는 지은이 검색"
        placeholder="제목 또는 지은이 검색"
        value={keyword}
        onChange={(event) => onKeywordChange(event.target.value)}
      />
    </div>
  )
}
