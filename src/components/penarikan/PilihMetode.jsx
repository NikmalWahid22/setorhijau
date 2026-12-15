import { Banknote, Landmark } from 'lucide-react'

const metode = [
  ['tunai', 'Tunai', Banknote],
  ['transfer', 'Transfer', Landmark],
]

export default function PilihMetode({ nilai, onPilih }) {
  return (
    <div>
      <p className="text-xs font-semibold">Metode Penarikan</p>
      <div className="mt-2 grid grid-cols-2 gap-3">
        {metode.map(([kode, label, Ikon]) => (
          <button
            type="button"
            key={kode}
            onClick={() => onPilih(kode)}
            aria-pressed={nilai === kode}
            className={`flex h-12 items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition ${
              nilai === kode ? 'border-primary bg-secondary' : 'border-outline bg-white hover:bg-background'
            }`}
          >
            <Ikon size={16} aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
    </div>
  )
}