import { CircleX, Hourglass } from 'lucide-react'

// ikon bulat di tiap baris: status menunggu dan ditolak punya ikon sendiri, selebihnya ikon jenis transaksi
export function ikonStatus(status, ikonBiasa) {
  if (status === 'menunggu') return [Hourglass, 'bg-orange-100 text-orange-700']
  if (status === 'ditolak') return [CircleX, 'bg-red-100 text-red-700']
  return [ikonBiasa, 'bg-background text-primary']
}