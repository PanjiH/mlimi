import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useAdvisories(district, cropType) {
  const [advisories, setAdvisories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchAdvisories()
  }, [district, cropType])

  async function fetchAdvisories() {
    try {
      setLoading(true)
      let query = supabase.from('advisories').select('*')
      
      if (district) {
        query = query.or(`district.eq.${district},district.is.null`)
      }
      
      if (cropType) {
        query = query.or(`crop_type.eq.${cropType},crop_type.is.null`)
      }

      const { data, error } = await query.order('created_at', { ascending: false })
      
      if (error) throw error
      setAdvisories(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return { advisories, loading, error, refresh: fetchAdvisories }
}
