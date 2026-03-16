import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useProfile(userId) {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (userId) fetchProfile()
  }, [userId])

  async function fetchProfile() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('farmers')
        .select('*')
        .eq('id', userId)
        .single()

      if (error && error.code !== 'PGRST116') throw error
      setProfile(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function updateProfile(updates) {
    try {
      setLoading(true)
      const { error } = await supabase
        .from('farmers')
        .upsert({ id: userId, ...updates, created_at: new Date() })

      if (error) throw error
      await fetchProfile()
      return { success: true }
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }

  return { profile, loading, error, updateProfile, refreshProfile: fetchProfile }
}
