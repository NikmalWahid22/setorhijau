import { Wallet } from 'lucide-react'
import { rupiah } from '../../lib/format'
import { ikonStatus } from '../riwayat/ikonStatus'
import BarisRiwayat from '../riwayat/BarisRiwayat'
import KepalaTabel from '../riwayat/KepalaTabel'
import { tanggal } from '../setoran/DaftarSetoran'

const KOLOM = 'md:grid-cols-[2fr_1fr_1fr_1fr]'

export default function DaftarPenarikan({ data }) {
  return (
    <>
      <KepalaTabel kolom={KOLOM} label={['Transaksi', 'Tanggal', 'Status', 'Nominal']} />
    <ul className="divide-y divide-outline">
      {data.map((p) => {
        const [ikon, warnaIkon] = ikonStatus(p.status, Wallet)
        const disetujui = p.status === 'disetujui'
        return (
          <BarisRiwayat
            key={p.id}
            ikon={ikon}
            warnaIkon={warnaIkon}
            judul={`Tarik ${p.metode === 'tunai' ? 'Tunai' : 'Transfer'}`}
            tanggal={tanggal(p.created_at)}
            kolom={KOLOM}
            status={p.status}
            jumlah={`${disetujui ? '−' : ''}${rupiah(p.nominal)}`}
            warnaJumlah={disetujui ? 'text-red-700' : p.status === 'ditolak' ? 'text-muted' : ''}
          />
        )
      })}
    </ul>
    </>
  )
}