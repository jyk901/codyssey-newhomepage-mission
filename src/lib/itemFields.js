export const STATUS_LABELS = {
  want: '읽고 싶은 책',
  reading: '읽는 중',
  done: '다 읽음',
}

export const EMPTY_ITEM = {
  title: '',
  author: '',
  status: 'reading',
  rating: '',
  quote: '',
  content: '',
}

/** DB 행 -> 폼 값 (input은 null을 다룰 수 없으므로 빈 문자열로) */
export function toFormValues(item) {
  return {
    title: item.title,
    author: item.author,
    status: item.status,
    rating: item.rating ? String(item.rating) : '',
    quote: item.quote,
    content: item.content,
  }
}

/** 폼 값 -> DB 행 */
export function toRow(values) {
  return {
    title: values.title.trim(),
    author: values.author.trim(),
    status: values.status,
    rating: values.rating ? Number(values.rating) : null,
    quote: values.quote.trim(),
    content: values.content.trim(),
  }
}

/** 오류가 있는 필드만 담은 객체를 돌려준다. 빈 객체면 통과. */
export function validateItem(values) {
  const errors = {}
  const title = values.title.trim()
  const author = values.author.trim()
  const content = values.content.trim()

  if (!title) errors.title = '책 제목을 입력하세요.'
  else if (title.length > 100) errors.title = '제목은 100자까지 쓸 수 있습니다.'

  if (!author) errors.author = '지은이를 입력하세요.'
  else if (author.length > 60) errors.author = '지은이는 60자까지 쓸 수 있습니다.'

  if (values.quote.trim().length > 300) errors.quote = '문장은 300자까지 쓸 수 있습니다.'

  if (!content) errors.content = '감상을 입력하세요.'
  else if (content.length > 2000) errors.content = '감상은 2,000자까지 쓸 수 있습니다.'

  return errors
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
