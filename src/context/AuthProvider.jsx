import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { AuthContext } from './useAuth'

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined) // undefined = masih dicek
  const [hasil, setHasil] = useState(null) // { id, profile }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  const userId = session?.user.id

  useEffect(() => {
    if (!userId) return
    supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
      .then(({ data }) => setHasil({ id: userId, profile: data }))
  }, [userId])

  const profile = userId && hasil?.id === userId ? hasil.profile : null
  const loading = session === undefined || (!!userId && hasil?.id !== userId)

  return (
    <AuthContext.Provider
      value={{ user: session?.user ?? null, profile, loading, logout: () => supabase.auth.signOut() }}
    >
      {children}
    </AuthContext.Provider>
  )
}