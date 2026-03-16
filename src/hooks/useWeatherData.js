import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useWeatherData(district) {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (district) fetchWeather()
  }, [district])

  async function fetchWeather() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('weather_data')
        .select('*')
        .eq('district', district)
        .order('timestamp', { ascending: false })
        .limit(1)
        .single()

      if (error && error.code !== 'PGRST116') throw error
      setWeather(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return { weather, loading, error, refresh: fetchWeather }
}

export function useSensorData(farmId) {
  const [sensors, setSensors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (farmId) fetchSensors()
  }, [farmId])

  async function fetchSensors() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('iot_sensors')
        .select('*')
        .eq('farm_id', farmId)
        .order('timestamp', { ascending: false })
      
      if (error) throw error
      setSensors(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function addSensorValue(sensorData) {
    const { data, error } = await supabase
      .from('iot_sensors')
      .insert([sensorData])
      .select()
    if (!error) setSensors([data[0], ...sensors])
    return { error }
  }

  return { sensors, loading, addSensorValue }
}
