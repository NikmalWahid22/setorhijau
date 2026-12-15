import { Scale } from 'lucide-react'
import { kg } from '../../lib/format'
import Card from '../ui/Card'
import StatusBadge from '../ui/StatusBadge'
import FormTimbang from './FormTimbang'
import DetailSelesai from './DetailSelesai'

export default function PanelPenimbangan({ setoran, mengirim, onProses }) {
  if (!setoran) {
    return (
      <Card className="flex h-fit flex-col items-center gap-3 py-12 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-background text-primary">
          <Scale size={22} aria-hidden="true" />
        </span>
        <h2 className="font-semibold">Panel Penimbangan</h2>
        <p className="max-w-xs text-sm text-muted">Pilih salah satu setoran dari daftar untuk menimbang dan memverifikasinya.</p>
      </Card>
    )
  }

  const menunggu = setoran.status === 'menunggu'
  return (
    <Card className="h-fit space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-semibold">{menunggu ? 'Panel Penimbangan' : 'Detail Setoran'}</h2>
        <StatusBadge status={setoran.status} kecil />
      </div>

      <div className="rounded-xl bg-background p-4">
        <p className="font-semibold">{setoran.nasabah?.nama ?? 'Nasabah'}</p>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span>{setoran.jenis_sampah?.nama}</span>
          <span>Perkiraan: {kg(setoran.berat_estimasi)}</span>
        </div>
      </div>

      {menunggu ? (
        <FormTimbang key={setoran.id} setoran={setoran} mengirim={mengirim} onProses={onProses} />
      ) : (
        <DetailSelesai setoran={setoran} />
      )}
    </Card>
  )
}