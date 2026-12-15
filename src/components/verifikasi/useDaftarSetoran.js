import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

const KOLOM =
  'id, created_at, status, berat_estimasi, berat_asli, harga_per_kg, total, jenis_sampah(nama, harga_per_kg), nasabah:profiles!setoran_nasabah_id_fkey(nama)'

// semua setoran yang menunggu, ditambah 30 yang sudah diproses terakhir; yang menunggu tidak akan terpotong
export function useDaftarSetoran() {
  const [daftar, setDaftar] = useState(null)
  const [error, setError] = useState('')

  const muat = useCallback(async () => {
    const [menunggu, selesai] = await Promise.all([
      supabase.from('setoran').select(KOLOM).eq('status', 'menunggu').order('created_at', { ascending: false }),
      supabase.from('setoran').select(KOLOM).neq('status', 'menunggu').order('created_at', { ascending: false }).limit(30),
    ])
    if (menunggu.error || selesai.error) {
      setError('Gagal memuat setoran.')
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