import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useFarms(farmerId) {
  const [farms, setFarms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (farmerId) fetchFarms()
  }, [farmerId])

  async function fetchFarms() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('farms')
        .select('*')
        .eq('farmer_id', farmerId)
      
      if (error) throw error
      setFarms(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function addFarm(farmData) {
    try {
      const { data, error } = await supabase
        .from('farms')
        .insert([{ ...farmData, farmer_id: farmerId }])
        .select()
      
      if (error) throw error
      setFarms([...farms, ...data])
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  async function updateFarm(id, updates) {
    try {
      const { error } = await supabase
        .from('farms')
        .update(updates)
        .eq('id', id)
      
      if (error) throw error
      setFarms(farms.map(f => f.id === id ? { ...f, ...updates } : f))
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  async function deleteFarm(id) {
    try {
      const { error } = await supabase
        .from('farms')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      setFarms(farms.filter(f => f.id !== id))
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  return { farms, loading, error, addFarm, updateFarm, deleteFarm, refreshFarms: fetchFarms }
}
