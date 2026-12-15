import { useAuth } from '../../context/useAuth'
import { useDataBeranda } from '../../components/beranda/useDataBeranda'
import KartuSaldo from '../../components/beranda/KartuSaldo'
import KartuTotalSampah from '../../components/beranda/KartuTotalSampah'
import KomposisiSampah from '../../components/beranda/KomposisiSampah'
import HargaHariIni from '../../components/beranda/HargaHariIni'
import TransaksiTerakhir from '../../components/beranda/TransaksiTerakhir'

export default function Dashboard() {
  const { user } = useAuth()
  const { data, error } = useDataBeranda(user.id)

  if (error) return <p className="text-red-700">{error}</p>
  if (!data) return <p>Memuat...</p>

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[3fr_2fr]">
        <KartuSaldo data={data} userId={user.id} />
        <KartuTotalSampah data={data} />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <KomposisiSampah data={data} />
        <HargaHariIni data={data} />
        <TransaksiTerakhir data={data} />
      </div>
    </div>
  )
}