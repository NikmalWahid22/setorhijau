import { Leaf, Weight } from 'lucide-react'
import { kg } from '../../lib/format'
import Card from '../ui/Card'

function Angka({ judul, nilai }) {
  return (
    <div className="rounded-xl bg-white p-3">
      <p className="text-xs text-muted">{judul}</p>
      <p className="mt-1 font-semibold">{nilai} setoran</p>
    </div>
  )
}

export default function KartuTotalSampah({ data }) {
  return (
    <Card className="flex flex-col justify-between gap-6 bg-secondary!">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold">
          <Leaf size={14} aria-hidden="true" /> Total Sampah Terkumpul
        </span>
        <span className="flex size-9 items-center justify-center rounded-full bg-white text-primary">
          <Weight size={18} aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <p data-testid="total-berat" className="text-5xl font-semibold">{kg(data.total_berat)}</p>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">+{kg(data.kgBulanIni)} bulan ini</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Angka judul="Terverifikasi" nilai={data.jumlahTerverifikasi} />
        <Angka judul="Menunggu" nilai={data.jumlahMenunggu} />
      </div>
    </Card>
  )
}