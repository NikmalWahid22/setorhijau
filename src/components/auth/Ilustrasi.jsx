import { CupSoda, FileText, Leaf, Milk, Package, Recycle, Wine } from 'lucide-react'

const sekeliling = [Milk, Package, CupSoda, Leaf, Wine, FileText]

// barang daur ulang yang melingkari simbol daur ulang
export default function Ilustrasi() {
  return (
    <div aria-hidden="true" className="relative size-48 rounded-full border-4 border-primary bg-white/40">
      <span className="absolute top-1/2 left-1/2 flex size-20 -translate-1/2 items-center justify-center rounded-full bg-primary text-secondary">
        <Recycle size={42} />
      </span>
      {sekeliling.map((Ikon, i) => {
        const sudut = (i / sekeliling.length) * 2 * Math.PI
        return (
          <span
            key={i}
            className="absolute flex size-10 -translate-1/2 items-center justify-center rounded-full bg-white text-primary"
            style={{ top: `${50 - 35 * Math.cos(sudut)}%`, left: `${50 + 35 * Math.sin(sudut)}%` }}
          >
            <Ikon size={20} />
          </span>
        )
      })}
    </div>
  )
}