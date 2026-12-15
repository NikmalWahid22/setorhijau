import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

const KOLOM =
  'id, created_at, nominal, metode, info_rekening, status, nasabah:profiles!penarikan_nasabah_id_fkey(nama)'

// semua penarikan yang menunggu, ditambah 30 yang sudah diproses terakhir
export function useDaftarPenarikan() {
  const [daftar, setDaftar] = useState(null)
  const [error, setError] = useState('')

  const muat = useCallback(async () => {
    const [menunggu, selesai] = await Promise.all([
      supabase.from('penarikan').select(KOLOM).eq('status', 'menunggu').order('created_at', { ascending: false }),
      supabase.from('penarikan').select(KOLOM).neq('status', 'menunggu').order('created_at', { ascending: false }).limit(30),
    ])
    if (menunggu.error || selesai.error) {
      setError('Gagal memuat penarikan.')
      setDaftar([])
      return
    }
    setError('')
    setDaftar([...menunggu.data, ...selesai.data].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)))
  }, [])

  useEffect(() => {
    muat()
  }, [muat])

  return { daftar, error, muat }
}