import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

export function useJenisSampah() {
  const [daftar, setDaftar] = useState(null)
  const [error, setError] = useState('')

  const muat = useCallback(async () => {
    const { data, error } = await supabase.from('jenis_sampah').select('id, nama, harga_per_kg, aktif').order('id')
    setError(error ? 'Gagal memuat jenis sampah.' : '')
    setDaftar(data ?? [])
  }, [])

  useEffect(() => {
    muat()
  }, [muat])

  return { daftar, error, muat }
}