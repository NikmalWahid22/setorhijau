import { kg, rupiah } from '../../lib/format'

function Baris({ label, nilai, besar = false }) {
  return (
    <div className="flex items-center justify-between border-b border-outline py-3 text-sm">
      <span className="text-muted">{label}</span>
      <span className={besar ? 'text-lg font-bold text-primary' : 'font-semibold'}>{nilai}</span>
    </div>
  )
}

// setoran yang sudah diproses: hanya dibaca, harga yang tampil adalah harga saat diverifikasi
export default function DetailSelesai({ setoran }) {
  if (setoran.status === 'ditolak') {
    return <p className="rounded-xl bg-red-50 p-4 text-sm text-red-800">Setoran ini ditolak, tidak ada nilai yang dicatat ke saldo.</p>
  }
  return (
    <div>
      <Baris label="Berat asli" nilai={kg(setoran.berat_asli)} />
      <Baris label="Harga per kg" nilai={`${rupiah(setoran.harga_per_kg)}/kg`} />
      <Baris label="Total dicatat" nilai={rupiah(setoran.total)} besar />
    </div>
  )
}