import { Link } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'
import { kg } from '../../lib/format'
import Card from '../ui/Card'
import StatusBadge from '../ui/StatusBadge'
import KepalaPanel from './KepalaPanel'

export default function SetoranMenungguTerbaru({ data }) {
  return (
    <Card className="flex flex-col gap-2">
      <KepalaPanel
        ikon={ClipboardList}
        judul="Setoran Menunggu Terbaru"
        kanan={<Link to="/admin/setoran" className="shrink-0 text-xs font-semibold whitespace-nowrap text-primary hover:underline">Lihat semua</Link>}
      />
      {data.terbaru.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">Tidak ada setoran yang menunggu.</p>
      ) : (
        <ul className="divide-y divide-outline">
          {data.terbaru.map((s, i) => (
            <li key={s.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{s.profiles?.nama ?? 'Nasabah'}</p>
                <p className="truncate text-xs text-muted">{s.jenis_sampah?.nama} · {kg(s.berat_estimasi)}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <StatusBadge status="menunggu" kecil />
                <Link
                  to="/admin/setoran"
                  className={`rounded-full border px-4 py-1 text-xs font-semibold transition ${
                    i === 0 ? 'border-primary bg-primary text-white hover:opacity-90' : 'border-outline hover:bg-background'
                  }`}
                >
                  Timbang
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}