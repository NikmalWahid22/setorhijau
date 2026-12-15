import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Recycle, Wallet } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/useAuth'
import DaftarSetoran from '../../components/setoran/DaftarSetoran'
import DaftarPenarikan from '../../components/penarikan/DaftarPenarikan'
import TabRiwayat from '../../components/riwayat/TabRiwayat'
import FilterStatus from '../../components/riwayat/FilterStatus'
import KosongRiwayat from '../../components/riwayat/KosongRiwayat'
import Card from '../../components/ui/Card'

const STATUS = {
  setoran: ['menunggu', 'terverifikasi', 'ditolak'],
  penarikan: ['menunggu', 'disetujui', 'ditolak'],
}

const tombol = 'flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90'

export default function Riwayat() {
  const { user } = useAuth()
  const [tab, setTab] = useState('setoran')
  const [status, setStatus] = useState('semua')
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([
      supabase
        .from('setoran')
        .select('id, created_at, berat_estimasi, berat_asli, total, status, jenis_sampah(nama, harga_per_kg)')
        .eq('nasabah_id', user.id)
        .order('created_at', { ascending: false }),
      supabase
        .from('penarikan')
        .select('id, created_at, nominal, metode, status')
        .eq('nasabah_id', user.id)
        .order('created_at', { ascending: false }),
    ]).then(([setoran, penarikan]) => {
      if (setoran.error || penarikan.error) setError('Gagal memuat riwayat.')
      else setData({ setoran: setoran.data, penarikan: penarikan.data })
    })
  }, [user.id])

  function gantiTab(t) {
    setTab(t)
    setStatus('semua')
  }

  if (error) return <p className="text-red-700">{error}</p>
  if (!data) return <p>Memuat...</p>

  const semua = data[tab]
  const tampil = status === 'semua' ? semua : semua.filter((x) => x.status === status)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Riwayat Transaksi</h1>
        <p className="mt-1 text-sm text-muted">Pantau seluruh catatan setoran sampah dan penarikan saldo Anda.</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <TabRiwayat aktif={tab} onPilih={gantiTab} />
        <FilterStatus pilihan={STATUS[tab]} nilai={status} onUbah={setStatus} />
      </div>

      <Card className="py-2">
        {semua.length === 0 ? (
          <KosongRiwayat
            judul="Belum ada transaksi"
            teks="Setoran sampah atau penarikan saldo yang Anda ajukan akan tampil di halaman ini."
          >
            {tab === 'setoran' ? (
              <Link to="/app/setor" className={tombol}><Recycle size={16} aria-hidden="true" /> Setor Sampah</Link>
            ) : (
              <Link to="/app/tarik" className={tombol}><Wallet size={16} aria-hidden="true" /> Tarik Saldo</Link>
            )}
          </KosongRiwayat>
        ) : tampil.length === 0 ? (
          <KosongRiwayat judul="Tidak ada hasil" teks={`Belum ada transaksi berstatus ${status}.`}>
            <button onClick={() => setStatus('semua')} className={tombol}>Tampilkan Semua</button>
          </KosongRiwayat>
        ) : tab === 'setoran' ? (
          <DaftarSetoran data={tampil} />
        ) : (
          <DaftarPenarikan data={tampil} />
        )}
      </Card>
    </div>
  )
}