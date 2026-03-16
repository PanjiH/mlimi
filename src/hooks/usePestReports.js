import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function usePestReports(farmerId) {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchReports()
  }, [farmerId])

  async function fetchReports() {
    try {
      setLoading(true)
      let query = supabase.from('pest_reports').select('*')
      if (farmerId) query = query.eq('farmer_id', farmerId)
      
      const { data, error } = await query.order('created_at', { ascending: false })
      if (error) throw error
      setReports(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function uploadImage(file) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const filePath = `pest-images/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('pests')
      .upload(filePath, file)

    if (uploadError) throw uploadError

    const { data: { publicUrl } } = supabase.storage
      .from('pests')
      .getPublicUrl(filePath)

    return publicUrl
  }

  async function addReport(reportData, imageFile) {
    try {
      setLoading(true)
      let image_url = null
      if (imageFile) {
        image_url = await uploadImage(imageFile)
      }

      const { data, error } = await supabase
        .from('pest_reports')
        .insert([{ ...reportData, image_url, farmer_id: farmerId }])
        .select()

      if (error) throw error
      setReports([data[0], ...reports])
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }

  return { reports, loading, error, addReport, refresh: fetchReports }
}
