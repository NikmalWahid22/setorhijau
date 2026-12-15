import { Check } from 'lucide-react'
import { rupiah } from '../../lib/format'
import { ikonJenis } from './ikonJenis'

export default function JenisPicker({ daftar, dipilih, onPilih }) {
  if (daftar.length === 0) return <p className="text-muted">Belum ada jenis sampah.</p>

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {daftar.map((j) => {
        const aktif = j.id === dipilih
        const Ikon = ikonJenis(j.nama)
        return (
          <button
            type="button"
            key={j.id}
            onClick={() => onPilih(j.id)}
            aria-pressed={aktif}
            className={`relative rounded-xl border p-3 text-left transition ${
              aktif ? 'border-primary bg-secondary' : 'border-outline bg-white hover:bg-background'
            }`}
          >
            <span className={`flex size-8 items-center justify-center rounded-lg text-primary ${aktif ? 'bg-white' : 'bg-background'}`}>
              <Ikon size={16} aria-hidden="true" />
            </span>
            {aktif && (
              <span className="absolute top-3 right-3 flex size-6 items-center justify-center rounded-full bg-primary text-secondary">
                <Check size={14} aria-hidden="true" />
              </span>
            )}
            <span className="mt-4 block font-semibold">{j.nama}</span>
            <span className="text-xs">{rupiah(j.harga_per_kg)}/kg</span>
          </button>
        )
      })}
    </div>
  )
}