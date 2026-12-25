import { useCallback } from 'react'
import { fetchItems } from '../lib/itemsApi'
import { useAsync } from './useAsync'

/** 목록 조회. userId를 주면 그 사용자의 기록만, limit을 주면 최근 n건만. */
export function useItems({ userId, limit } = {}) {
  const fetcher = useCallback(() => fetchItems({ userId, limit }), [userId, limit])
  const { data, ...rest } = useAsync(fetcher)
  return { items: data, ...rest }
}
