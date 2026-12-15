import { Link } from 'react-router-dom'
import { CircleX, Hourglass, Receipt, Recycle, Wallet } from 'lucide-react'
import { rupiah } from '../../lib/format'
import Card from '../ui/Card'
import StatusBadge from '../ui/StatusBadge'
import KepalaKartu from './KepalaKartu'

function ikonUntuk(t) {
  if (t.status === 'menunggu') return [Hourglass, 'bg-orange-100 text-orange-700']
  if (t.status === 'ditolak') return [CircleX, 'bg-red-100 text-red-700']
  return [t.tipe === 'tarik' ? Wallet : Recycle, 'bg-background text-primary']
}

function Baris({ t }) {
  const [Ikon, warnaIkon] = ikonUntuk(t)
  const warnaJumlah = t.tanda === '+' ? 'text-primary' : t.tanda === '-' ? 'text-red-700' : t.status === 'ditolak' ? 'text-muted' : ''
  return (
    <li className="flex items-center gap-3 py-3">
      <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${warnaIkon}`}>
        <Ikon size={16} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{t.judul}</p>
        <StatusBadge status={t.status} kecil />
      </div>
      <p className={`text-sm font-semibold ${warnaJumlah}`}>
        {t.jumlah === null ? '—' : `${t.tanda === '-' ? '−' : t.tanda}${rupiah(t.jumlah)}`}
      </p>
    </li>
  )
}

export default function TransaksiTerakhir({ data }) {
  return (
    <Card className="flex flex-col gap-2">
      <KepalaKartu ikon={Receipt} judul="Transaksi Terakhir" kanan={<Link to="/app/riwayat" className="text-xs font-semibold text-primary hover:underline">Lihat semua</Link>} />
      {data.transaksi.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">Belum ada transaksi.</p>
      ) : (
        <ul className="divide-y divide-outline">
          {data.transaksi.map((t) => <Baris key={t.kunci} t={t} />)}
        </ul>
      )}
    </Card>
  )
}