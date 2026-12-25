import { useCallback } from 'react'
import { fetchItem } from '../lib/itemsApi'
import { useAsync } from './useAsync'

/** 상세 조회. 없는 기록이면 로딩이 끝난 뒤 item이 null이다. */
export function useItemDetail(id) {
  const fetcher = useCallback(() => fetchItem(id), [id])
  const { data, ...rest } = useAsync(fetcher)
  return { item: data, ...rest }
}
