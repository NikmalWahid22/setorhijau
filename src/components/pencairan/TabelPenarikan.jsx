import { rupiah } from '../../lib/format'
import StatusBadge from '../ui/StatusBadge'

const KOLOM = 'md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.3fr)]'
const judul = ['Tanggal', 'Nasabah', 'Nominal', 'Metode', 'Rekening', 'Status', 'Aksi']
const tanggal = (t) => new Date(t).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
const metode = (m) => (m === 'transfer' ? 'Transfer' : 'Tunai')

export default function TabelPenarikan({ daftar, mengirim, onPilih }) {
  return (
    <div>
      <div className={`hidden gap-4 border-b border-outline px-3 pb-3 text-xs font-semibold text-muted md:grid ${KOLOM}`}>
        {judul.map((j, i) => (
          <span key={j} className={i === judul.length - 1 ? 'text-right' : ''}>{j}</span>
        ))}
      </div>
      <ul>
        {daftar.map((p) => {
          const menunggu = p.status === 'menunggu'
          return (
            <li key={p.id} className={`rounded-xl px-3 py-3 md:grid md:items-center md:gap-4 ${KOLOM}`}>
              <p className="hidden text-sm text-muted md:block">{tanggal(p.created_at)}</p>

              <div className="flex items-start justify-between gap-3 md:contents">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold md:font-normal">{p.nasabah?.nama ?? 'Nasabah'}</p>
                  <p className="truncate text-xs text-muted md:hidden">
                    {tanggal(p.created_at)} · {metode(p.metode)}{p.info_rekening ? ` · ${p.info_rekening}` : ''}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-bold md:text-base">{rupiah(p.nominal)}</p>
              </div>

              <p className="hidden text-sm md:block">{metode(p.metode)}</p>
              <p className="hidden truncate text-sm text-muted md:block">{p.info_rekening || '—'}</p>

              <div className="mt-2 flex items-center justify-between gap-2 md:contents">
                <span className="md:justify-self-start"><StatusBadge status={p.status} kecil /></span>
                <div className="flex items-center justify-end gap-2">
                  {menunggu ? (
                    <>
                      <button
                        type="button"
                        disabled={mengirim}
                        onClick={() => onPilih(p, true)}
                        className="rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white transition hover:opacity-90 active:scale-95 disabled:opacity-50"
                      >
                        Setujui
                      </button>
                      <button
                        type="button"
                        disabled={mengirim}
                        onClick={() => onPilih(p, false)}
                        className="rounded-full border border-outline bg-white px-4 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-50 active:scale-95 disabled:opacity-50"
                      >
                        Tolak
                      </button>
                    </>
                  ) : (
                    <span className="text-xs text-muted">Selesai</span>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}