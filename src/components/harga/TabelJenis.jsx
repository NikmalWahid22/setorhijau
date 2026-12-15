import { Pencil } from 'lucide-react'
import { rupiah } from '../../lib/format'

const KOLOM = 'md:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1.2fr)_minmax(0,1fr)]'
const judul = ['Jenis', 'Harga per kg', 'Status', 'Aksi']

function Status({ aktif }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs ${aktif ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'}`}>
      {aktif ? 'Aktif' : 'Nonaktif'}
    </span>
  )
}

export default function TabelJenis({ daftar, onUbah }) {
  return (
    <div>
      <div className={`hidden gap-4 border-b border-outline px-3 pb-3 text-xs font-semibold text-muted md:grid ${KOLOM}`}>
        {judul.map((j, i) => (
          <span key={j} className={i === judul.length - 1 ? 'text-right' : ''}>{j}</span>
        ))}
      </div>
      <ul>
        {daftar.map((j) => (
          <li key={j.id} className={`flex items-center gap-3 rounded-xl px-3 py-3 md:grid md:gap-4 ${KOLOM}`}>
            <div className="min-w-0 flex-1 md:flex-none">
              <p className="truncate text-sm font-semibold md:font-normal">{j.nama}</p>
              <p className="text-xs text-muted md:hidden">{rupiah(j.harga_per_kg)}/kg</p>
            </div>
            <p className="hidden font-bold md:block">{rupiah(j.harga_per_kg)}/kg</p>
            <span className="md:justify-self-start"><Status aktif={j.aktif} /></span>
            <button
              type="button"
              onClick={() => onUbah(j)}
              aria-label={`Ubah ${j.nama}`}
              className="flex shrink-0 items-center gap-1 rounded-full border border-outline bg-white px-3 py-1 text-xs font-semibold transition hover:bg-background active:scale-95 md:justify-self-end"
            >
              <Pencil size={12} aria-hidden="true" /> Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}