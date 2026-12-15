import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

// profil nasabah digabung dengan saldo dan total berat dari view saldo_nasabah; RLS hanya mengizinkan admin membaca semuanya
export function useDaftarNasabah() {
  const [hasil, setHasil] = useState({ daftar: null, error: '' })

  useEffect(() => {
    Promise.all([
      supabase.from('profiles').select('id, nama, no_hp, alamat, created_at').eq('role', 'nasabah').order('nama'),
      supabase.from('saldo_nasabah').select('nasabah_id, saldo, total_berat'),
    ]).then(([profil, saldo]) => {
      if (profil.error || saldo.error) {
        setHasil({ daftar: [], error: 'Gagal memuat data nasabah.' })
        return
      }
      const perId = new Map(saldo.data.map((s) => [s.nasabah_id, s]))
      setHasil({
        daftar: profil.data.map((p) => ({ ...p, saldo: perId.get(p.id)?.saldo ?? 0, total_berat: perId.get(p.id)?.total_berat ?? 0 })),
        error: '',
      })
    })
  }, [])

  return hasil
}