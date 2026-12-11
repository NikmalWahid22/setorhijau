import { CupSoda, FileText, Leaf, Milk, Package, Recycle, Trash2, Wine } from 'lucide-react'

// [ikon, posisi dari atas (%), posisi dari kiri (%), ukuran, kemiringan]
const hiasan = [
  [Milk, 8, 4, 44, -15],
  [Recycle, 6, 27, 34, 10],
  [Package, 10, 47, 48, 12],
  [CupSoda, 5, 68, 36, -10],
  [Leaf, 9, 92, 44, 20],
  [FileText, 45, 49, 36, -12],
  [Wine, 70, 44, 42, 14],
  [Trash2, 86, 6, 40, -8],
  [Leaf, 88, 28, 32, -25],
  [Recycle, 87, 62, 46, -15],
  [Milk, 84, 91, 38, 15],
  [Package, 44, 95, 34, -14],
]

export default function PolaSampah() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-primary opacity-10">
      {hiasan.map(([Ikon, atas, kiri, ukuran, miring], i) => (
        <Ikon
          key={i}
          size={ukuran}
          strokeWidth={1.5}
          className="absolute"
          style={{ top: `${atas}%`, left: `${kiri}%`, transform: `rotate(${miring}deg)` }}
        />
      ))}
    </div>
  )
}