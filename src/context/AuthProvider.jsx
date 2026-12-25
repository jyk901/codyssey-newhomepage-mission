import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase'
import { AuthContext } from './contexts'

async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
}

/** 이메일 인증이 켜진 프로젝트면 세션 없이 가입만 되므로, 바로 로그인되었는지를 알려 준다. */
async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  return { signedIn: Boolean(data.session) }
}

async function signOut() {
  const { error } = await supabase.auth.signOut({ scope: 'local' })
  if (error) throw error
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 구독 직후 INITIAL_SESSION 이벤트가 와서 새로고침해도 로그인이 복원된다.
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser((prev) => (prev?.id === session?.user?.id ? prev : (session?.user ?? null)))
      setLoading(false)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  // value 객체를 고정해 Provider가 다시 렌더링되어도 구독 컴포넌트는 그대로 둔다.
  const value = useMemo(() => ({ user, loading, signIn, signUp, signOut }), [user, loading])

  return <AuthContext value={value}>{children}</AuthContext>
}
