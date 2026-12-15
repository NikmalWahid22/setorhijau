import { Link } from 'react-router-dom'
import { CircleCheck, Info, Receipt } from 'lucide-react'
import { kg, rupiah } from '../../lib/format'
import Card from '../ui/Card'

function Baris({ label, nilai, tebal = false }) {
  return (
    <div className="flex justify-between gap-4 border-b border-outline py-3 text-sm">
      <span className="text-muted">{label}</span>
      <span className={tebal ? 'font-semibold' : ''}>{nilai}</span>
    </div>
  )
}

export default function RingkasanSetoran({ jenis, berat, pesan, mengirim }) {
  const jumlah = Number(berat)
  const siap = jenis && jumlah > 0
  const estimasi = siap ? Math.round(jumlah * jenis.harga_per_kg) : 0

  return (
    <Card className="h-fit">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Ringkasan Setoran</h2>
        <span className="flex size-9 items-center justify-center rounded-xl bg-background text-primary">
          <Receipt size={18} aria-hidden="true" />
        </span>
      </div>

      <div className="mt-2">
        <Baris label="Jenis Sampah" nilai={jenis ? jenis.nama : '—'} tebal />
        <Baris label="Perhitungan" nilai={siap ? `${kg(jumlah)} × ${rupiah(jenis.harga_per_kg)}` : '—'} />
      </div>

      <p className="mt-4 text-xs text-muted">Perkiraan Nilai Setoran</p>
      <p data-testid="estimasi" className="mt-1 text-3xl font-bold break-words text-primary md:text-4xl">
        Estimasi {rupiah(estimasi)}
      </p>

      <p className="mt-4 flex items-center gap-2 rounded-xl bg-background p-3 text-sm text-muted">
        <Info size={16} className="shrink-0" aria-hidden="true" /> Nilai akhir mengikuti hasil timbangan petugas.
      </p>

      {pesan && (
        <p role="status" className={`mt-4 text-sm font-semibold ${pesan.ok ? 'text-primary' : 'text-red-700'}`}>
          {pesan.teks}
          {pesan.ok && <> <Link to="/app/riwayat" className="underline">Lihat riwayat</Link></>}
        </p>
      )}

      <button
        disabled={mengirim}
        className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-semibold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
      >
        <CircleCheck size={18} aria-hidden="true" /> {mengirim ? 'Mengirim...' : 'Ajukan Setoran'}
      </button>
    </Card>
  )
}