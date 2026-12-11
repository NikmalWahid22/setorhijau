import { ListChecks, Sparkles, Tags } from 'lucide-react'

export const menu = [
  { id: 'fitur', label: 'Fitur', Ikon: Sparkles },
  { id: 'cara-kerja', label: 'Cara Kerja', Ikon: ListChecks },
  { id: 'harga-sampah', label: 'Harga Sampah', Ikon: Tags },
]

export const daftarId = menu.map((m) => m.id)