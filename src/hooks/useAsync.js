import { useCallback, useEffect, useState } from 'react'

/**
 * 조회 흐름의 공통 뼈대: 로딩 -> 성공(data) 또는 실패(error).
 *
 * fetcher는 useCallback으로 고정해서 넘겨야 한다.
 * fetcher가 바뀌면(예: 상세 페이지의 id 변경) effect가 다시 실행되어 새로 불러온다.
 */
export function useAsync(fetcher) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false // 늦게 도착한 이전 요청이 최신 화면을 덮어쓰지 않게 한다

    setLoading(true)
    setError(null)
    fetcher()
      .then((result) => {
        if (!ignore) setData(result)
      })
      .catch((err) => {
        if (!ignore) setError(err)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [fetcher, attempt])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])

  return { data, error, loading, reload }
}
