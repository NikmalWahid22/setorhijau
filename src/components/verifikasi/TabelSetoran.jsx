import { kg } from '../../lib/format'
import StatusBadge from '../ui/StatusBadge'

const KOLOM = 'md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)_minmax(0,1.4fr)_minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,0.9fr)]'
const judul = ['Tanggal', 'Nasabah', 'Jenis', 'Perkiraan Berat', 'Status', 'Aksi']
const tanggal = (t) => new Date(t).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })

// di HP: satu baris ringkas. Di layar lebar: tabel dengan kolom
export default function TabelSetoran({ daftar, dipilihId, onPilih }) {
  return (
    <div>
      <div className={`hidden gap-4 border-b border-outline px-3 pb-3 text-xs font-semibold text-muted md:grid ${KOLOM}`}>
        {judul.map((j, i) => (
          <span key={j} className={i === judul.length - 1 ? 'text-right' : ''}>{j}</span>
        ))}
      </div>
      <ul>
        {daftar.map((s) => {
          const aktif = s.id === dipilihId
          const menunggu = s.status === 'menunggu'
          return (
            <li
              key={s.id}
              onClick={() => onPilih(s.id)}
              className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 transition md:grid md:gap-4 ${KOLOM} ${aktif ? 'bg-background' : 'hover:bg-background/60'}`}
            >
              <p className="hidden text-sm text-muted md:block">{tanggal(s.created_at)}</p>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold md:font-normal">{s.nasabah?.nama ?? 'Nasabah'}</p>
                <p className="truncate text-xs text-muted md:hidden">
                  {tanggal(s.created_at)} · {s.jenis_sampah?.nama} · {kg(s.berat_estimasi)}
                </p>
              </div>
              <p className="hidden truncate text-sm md:block">{s.jenis_sampah?.nama}</p>
              <p className="hidden text-sm md:block">{kg(s.berat_estimasi)}</p>
              <div className="flex shrink-0 items-center gap-2 md:contents">
                <span className="md:justify-self-start"><StatusBadge status={s.status} kecil /></span>
                <button
                  type="button"
                  aria-pressed={aktif}
                  className={`rounded-full border px-4 py-1 text-xs font-semibold transition md:justify-self-end ${
                    aktif ? 'border-primary bg-primary text-white' : 'border-outline bg-white hover:bg-background'
                  }`}
                >
                  {menunggu ? 'Timbang' : 'Detail'}
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}