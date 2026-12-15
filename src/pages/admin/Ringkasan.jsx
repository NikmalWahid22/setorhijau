import { Hourglass, Users, Wallet } from 'lucide-react'
import { useDataRingkasan } from '../../components/ringkasan/useDataRingkasan'
import KartuAngka from '../../components/ringkasan/KartuAngka'
import KartuSampahBulanIni from '../../components/ringkasan/KartuSampahBulanIni'
import GrafikBulanan from '../../components/ringkasan/GrafikBulanan'
import SetoranMenungguTerbaru from '../../components/ringkasan/SetoranMenungguTerbaru'

export default function Ringkasan() {
  const { data, error } = useDataRingkasan()

  if (error) return <p className="text-red-700">{error}</p>
  if (!data) return <p>Memuat...</p>

  const periode = new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Ringkasan Bank Sampah</h1>
        <p className="mt-1 text-sm text-muted">{periode}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KartuAngka ikon={Users} judul="Total Nasabah" nilai={data.totalNasabah} tag={`+${data.nasabahBaru} bulan ini`} />
        <KartuSampahBulanIni data={data} />
        <KartuAngka ikon={Hourglass} judul="Setoran Menunggu" nilai={data.setoranMenunggu} tag="Perlu ditimbang" nada="oranye" />
        <KartuAngka ikon={Wallet} judul="Penarikan Menunggu" nilai={data.penarikanMenunggu} tag="Perlu disetujui" nada="oranye" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[3fr_2fr]">
        <GrafikBulanan data={data} />
        <SetoranMenungguTerbaru data={data} />
      </div>
    </div>
  )
}