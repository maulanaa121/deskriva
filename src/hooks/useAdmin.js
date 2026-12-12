
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useAdmin() {
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    const checkAdmin = async () => {
      try {
        const { data: { user }, error } = await supabase.auth.getUser()

        if (error || !user) {
          if (active) setIsAdmin(false)
          return
        }

        const { data, error: adminError } = await supabase
          .from('admins')
          .select('user_id')
          .eq('user_id', user.id)
          .maybeSingle()

        if (active) {
          setIsAdmin(!adminError && !!data)
        }
      } catch {
        if (active) setIsAdmin(false)
      } finally {
        if (active) setLoading(false)
      }
    }

    checkAdmin()

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange(() => {
        checkAdmin()
      })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  return { isAdmin, loading }
}
