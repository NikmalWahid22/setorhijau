import { Tag } from 'lucide-react'
import { rupiah } from '../../lib/format'
import Card from '../ui/Card'
import KepalaKartu from './KepalaKartu'

export default function HargaHariIni({ data }) {
  return (
    <Card className="flex flex-col gap-4">
      <KepalaKartu ikon={Tag} judul="Harga Hari Ini" kanan={<span className="rounded-full bg-background px-3 py-1 text-xs text-muted">Per kg</span>} />
      {data.harga.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">Belum ada harga sampah.</p>
      ) : (
        <ul className="divide-y divide-outline text-sm">
          {data.harga.map((h) => (
            <li key={h.id} className="flex justify-between py-3">
              <span>{h.nama}</span>
              <span className="font-semibold">{rupiah(h.harga_per_kg)}/kg</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}