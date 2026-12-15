import { kg, rupiah } from '../../lib/format'

const KOLOM = 'md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)_minmax(0,2fr)_minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,1.1fr)]'
const judul = ['Nama', 'No. HP', 'Alamat', 'Saldo', 'Total Berat', 'Tanggal Daftar']
const tanggal = (t) => new Date(t).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })

export default function TabelNasabah({ daftar }) {
  return (
    <div>
      <div className={`hidden gap-4 border-b border-outline px-3 pb-3 text-xs font-semibold text-muted md:grid ${KOLOM}`}>
        {judul.map((j, i) => (
          <span key={j} className={i >= 3 ? 'text-right' : ''}>{j}</span>
        ))}
      </div>
      <ul>
        {daftar.map((n) => (
          <li key={n.id} className={`border-b border-outline px-3 py-3 last:border-0 md:grid md:items-center md:gap-4 md:border-0 md:rounded-xl ${KOLOM}`}>
            <div className="flex items-start justify-between gap-3 md:contents">
              <p className="min-w-0 truncate text-sm font-semibold md:font-normal">{n.nama}</p>
              <p className="shrink-0 text-sm font-bold md:hidden">{rupiah(n.saldo)}</p>
            </div>
            <p className="truncate text-xs text-muted md:text-sm">{n.no_hp || '—'}</p>
            <p className="truncate text-xs text-muted md:text-sm">{n.alamat || '—'}</p>
            <p className="hidden text-right font-bold md:block">{rupiah(n.saldo)}</p>
            <p className="mt-1 text-xs text-muted md:mt-0 md:text-right md:text-sm md:text-inherit">
              <span className="md:hidden">Total berat </span>{kg(n.total_berat)}
            </p>
            <p className="text-xs text-muted md:text-right md:text-sm">
              <span className="md:hidden">Daftar </span>{tanggal(n.created_at)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}git 