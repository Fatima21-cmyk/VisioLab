import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useAuth() {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user came back after closing the tab/browser
    // We use sessionStorage (cleared on tab close) to track active session
    const isActiveSession = sessionStorage.getItem('sci_active')

    if (!isActiveSession) {
      // Tab was closed or browser was closed — sign out and ask to login again
      supabase.auth.signOut().then(() => {
        setUser(null)
        setLoading(false)
      })
    } else {
      // Same tab refresh — restore session normally
      supabase.auth.getSession().then(({ data: { session } }) => {
        setUser(session?.user ?? null)
        setLoading(false)
      })
    }

    // Listen for login/logout events
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        // Mark session as active in sessionStorage
        // sessionStorage is cleared automatically when tab/browser closes
        sessionStorage.setItem('sci_active', 'true')
      } else {
        sessionStorage.removeItem('sci_active')
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const signUp = async (email, password, fullName) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } }
    })
    return { data, error }
  }

  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    return { data, error }
  }

  const signOut = async () => {
    sessionStorage.removeItem('sci_active')
    await supabase.auth.signOut()
  }

  return { user, loading, signUp, signIn, signOut }
}
