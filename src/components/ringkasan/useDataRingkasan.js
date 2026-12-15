import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { hitungBulanan } from './hitungRingkasan'

const hitung = (tabel) => supabase.from(tabel).select('*', { count: 'exact', head: true })

// mengambil semua angka ringkasan admin; RLS hanya mengizinkan admin membaca data semua nasabah
export function useDataRingkasan() {
  const [hasil, setHasil] = useState({ data: null, error: '' })

  useEffect(() => {
    const sekarang = new Date()
    const awalBulan = new Date(sekarang.getFullYear(), sekarang.getMonth(), 1)
    const awalEnamBulan = new Date(sekarang.getFullYear(), sekarang.getMonth() - 5, 1)

    Promise.all([
      hitung('profiles').eq('role', 'nasabah'),
      hitung('profiles').eq('role', 'nasabah').gte('created_at', awalBulan.toISOString()),
      hitung('setoran').eq('status', 'menunggu'),
      hitung('penarikan').eq('status', 'menunggu'),
      supabase
        .from('setoran')
        .select('berat_asli, diproses_at')
        .eq('status', 'terverifikasi')
        .gte('diproses_at', awalEnamBulan.toISOString()),
      supabase
        .from('setoran')
        .select('id, created_at, berat_estimasi, profiles!setoran_nasabah_id_fkey(nama), jenis_sampah(nama)')
        .eq('status', 'menunggu')
        .order('created_at', { ascending: false })
        .limit(5),
    ]).then(([nasabah, baru, setoran, penarikan, lolos, terbaru]) => {
      if ([nasabah, baru, setoran, penarikan, lolos, terbaru].some((h) => h.error)) {
        setHasil({ data: null, error: 'Gagal memuat ringkasan.' })
        return
      }
      setHasil({
        error: '',
        data: {
          totalNasabah: nasabah.count,
          nasabahBaru: baru.count,
          setoranMenunggu: setoran.count,
          penarikanMenunggu: penarikan.count,
          terbaru: terbaru.data,
          ...hitungBulanan(lolos.data),
        },
      })
    })
  }, [])

  return hasil
}