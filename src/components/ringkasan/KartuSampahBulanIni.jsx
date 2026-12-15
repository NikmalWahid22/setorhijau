import { Weight } from 'lucide-react'
import { kg } from '../../lib/format'
import Card from '../ui/Card'

export default function KartuSampahBulanIni({ data }) {
  const { persen } = data
  return (
    <Card className="flex flex-col justify-between gap-6 bg-secondary!">
      <div className="flex items-center justify-between gap-2 text-xs">
        Sampah Bulan Ini
        <span className="flex size-8 items-center justify-center rounded-full bg-white text-primary">
          <Weight size={16} aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <p data-testid="angka-Sampah Bulan Ini" className="text-4xl font-semibold">{kg(data.kgIni)}</p>
        {persen !== null && (
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">
            {persen >= 0 ? '+' : '−'}{Math.abs(persen)}%
          </span>
        )}
      </div>
    </Card>
  )
}