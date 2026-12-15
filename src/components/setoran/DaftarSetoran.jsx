import { Recycle } from 'lucide-react'
import { kg, rupiah } from '../../lib/format'
import { ikonStatus } from '../riwayat/ikonStatus'
import BarisRiwayat from '../riwayat/BarisRiwayat'
import KepalaTabel from '../riwayat/KepalaTabel'

const KOLOM = 'md:grid-cols-[2fr_1fr_1fr_1fr_1fr]'

export const tanggal = (t) =>
  new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })

export default function DaftarSetoran({ data }) {
  return (
    <>
      <KepalaTabel kolom={KOLOM} label={['Transaksi', 'Tanggal', 'Berat', 'Status', 'Nilai']} />
    <ul className="divide-y divide-outline">
      {data.map((s) => {
        const [ikon, warnaIkon] = ikonStatus(s.status, Recycle)
        const lolos = s.status === 'terverifikasi'
        const menunggu = s.status === 'menunggu'
        // menunggu: perkiraan dari harga sekarang; ditolak: tanpa angka
        const jumlah = lolos
          ? `+${rupiah(s.total)}`
          : menunggu
            ? rupiah(Math.round(s.berat_estimasi * (s.jenis_sampah?.harga_per_kg ?? 0)))
            : '—'
        return (
          <BarisRiwayat
            key={s.id}
            ikon={ikon}
            warnaIkon={warnaIkon}
            judul={`Setor ${s.jenis_sampah?.nama ?? 'Sampah'}`}
            tanggal={tanggal(s.created_at)}
            detail={`${kg(lolos ? s.berat_asli : s.berat_estimasi)}${menunggu ? ' (perkiraan)' : ''}`}
            kolom={KOLOM}
            status={s.status}
            jumlah={jumlah}
            warnaJumlah={lolos ? 'text-primary' : s.status === 'ditolak' ? 'text-muted' : ''}
          />
        )
      })}
    </ul>
    </>
  )
}