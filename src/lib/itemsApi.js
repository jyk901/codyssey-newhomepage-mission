import { supabase } from './supabase'
import { PermissionError } from './errors'

// Supabase 호출은 이 파일에만 둔다. 컴포넌트와 페이지는 테이블 구조를 몰라도 된다.

export async function fetchItems({ userId, limit } = {}) {
  let query = supabase.from('items').select('*').order('created_at', { ascending: false })
  if (userId) query = query.eq('user_id', userId)
  if (limit) query = query.limit(limit)

  const { data, error } = await query
  if (error) throw error
  return data
}

/** 없는 기록이면 null을 돌려준다. */
export async function fetchItem(id) {
  if (!/^\d{1,18}$/.test(id)) return null // /items/abc 처럼 숫자가 아닌 주소
  const { data, error } = await supabase.from('items').select('*').eq('id', id).maybeSingle()
  if (error) throw error
  return data
}

export async function createItem(values) {
  const { data, error } = await supabase.from('items').insert(values).select().single()
  if (error) throw error
  return data
}

// RLS에 막힌 수정·삭제는 오류가 아니라 "0건 처리"로 돌아오므로 건수를 직접 확인한다.
export async function updateItem(id, values) {
  const { data, error } = await supabase.from('items').update(values).eq('id', id).select()
  if (error) throw error
  if (data.length === 0) throw new PermissionError()
  return data[0]
}

export async function deleteItem(id) {
  const { data, error } = await supabase.from('items').delete().eq('id', id).select('id')
  if (error) throw error
  if (data.length === 0) throw new PermissionError()
}
