import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { hitungBeranda } from './hitung'

// mengambil semua data beranda sekali, lalu menghitung ringkasannya
export function useDataBeranda(userId) {
  const [hasil, setHasil] = useState({ data: null, error: '' })

  useEffect(() => {
    Promise.all([
      supabase.from('saldo_nasabah').select('saldo, saldo_tersedia, total_berat').eq('nasabah_id', userId).single(),
      supabase
        .from('setoran')
        .select('id, created_at, diproses_at, berat_estimasi, berat_asli, total, status, jenis_sampah(nama, harga_per_kg)')
        .eq('nasabah_id', userId),
      supabase.from('penarikan').select('id, created_at, nominal, metode, status').eq('nasabah_id', userId),
      supabase.from('jenis_sampah').select('id, nama, harga_per_kg').eq('aktif', true).order('id'),
    ]).then(([saldo, setoran, penarikan, harga]) => {
      if (saldo.error || setoran.error || penarikan.error || harga.error) {
        setHasil({ data: null, error: 'Gagal memuat data.' })
        return
      }
      setHasil({
        error: '',
        data: { ...saldo.data, harga: harga.data, ...hitungBeranda({ setoran: setoran.data, penarikan: penarikan.data }) },
      })
    })
  }, [userId])

  return hasil
}