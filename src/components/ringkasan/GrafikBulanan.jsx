import { ChartColumn } from 'lucide-react'
import { kg } from '../../lib/format'
import Card from '../ui/Card'
import KepalaPanel from './KepalaPanel'

const TINGGI_MAKS = 150 // piksel untuk bulan dengan berat terbesar

export default function GrafikBulanan({ data }) {
  const maks = Math.max(...data.bulan.map((b) => b.kg))
  const selisih = data.selisih

  return (
    <Card className="flex flex-col gap-6">
      <KepalaPanel ikon={ChartColumn} judul="Berat Sampah per Bulan" kanan={<span className="shrink-0 rounded-full bg-background px-3 py-1 text-xs whitespace-nowrap text-muted">6 bulan terakhir</span>} />

      <div className="flex flex-1 items-end justify-between gap-2" role="img" aria-label="Grafik berat sampah terverifikasi per bulan">
        {data.bulan.map((b, i) => {
          const ini = i === data.bulan.length - 1
          const lalu = i === data.bulan.length - 2
          return (
            <div key={b.kunci} className="flex min-w-0 flex-1 flex-col items-center gap-1">
              <span className={`text-[11px] ${ini ? 'font-bold' : 'text-muted'}`}>{kg(b.kg)}</span>
              <div
                className={`w-full max-w-14 rounded-t-2xl ${ini ? 'bg-primary' : lalu ? 'bg-secondary' : 'bg-background'}`}
                style={{ height: `${maks > 0 ? Math.max(4, Math.round((b.kg / maks) * TINGGI_MAKS)) : 4}px` }}
              />
              <span className={`text-xs ${ini || lalu ? 'font-semibold' : 'text-muted'}`}>{b.label}</span>
            </div>
          )
        })}
      </div>

      <div className="flex flex-wrap justify-between gap-2 border-t border-outline pt-4 text-xs">
        <span className="text-muted">Rata-rata bulanan: {kg(data.rataRata)}</span>
        <span className="font-semibold text-primary">
          {selisih >= 0 ? '+' : '−'}{kg(Math.abs(selisih))} dibanding {data.namaBulanLalu}
        </span>
      </div>
    </Card>
  )
}