import { CupSoda, FileText, Milk, Package, Recycle, Wine, Wrench } from 'lucide-react'

// ikon hanya hiasan, dipilih dari kata di nama jenis; jenis baru dari admin memakai ikon daur ulang
const daftar = [
  [/plastik/i, Milk],
  [/kardus|karton/i, Package],
  [/kertas|koran/i, FileText],
  [/kaleng|aluminium/i, CupSoda],
  [/besi|logam|tembaga/i, Wrench],
  [/kaca|beling/i, Wine],
]

export const ikonJenis = (nama) => daftar.find(([pola]) => pola.test(nama))?.[1] ?? Recycle