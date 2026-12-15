import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Banknote, CircleX, X } from 'lucide-react'
import { rupiah } from '../../lib/format'

// isi teks tergantung keputusan dan metode
function teks(p, setuju) {
  if (!setuju) {
    return {
      judul: 'Tolak penarikan ini?',
      isi: 'Saldo nasabah tidak dikurangi. Status akan langsung berubah menjadi Ditolak.',
      tombol: 'Ya, Tolak',
    }
  }
  return {
    judul: p.metode === 'transfer' ? 'Uang sudah ditransfer ke nasabah?' : 'Uang sudah diserahkan ke nasabah?',
    isi: 'Pastikan dana telah diterima nasabah sebelum menyetujui penarikan ini. Status akan langsung berubah menjadi Disetujui.',
    tombol: 'Ya, Setujui',
  }
}

export default function ModalKonfirmasi({ penarikan, setuju, mengirim, onBatal, onYa }) {
  useEffect(() => {
    const tutup = (e) => e.key === 'Escape' && !mengirim && onBatal()
    window.addEventListener('keydown', tutup)
    return () => window.removeEventListener('keydown', tutup)
  }, [mengirim, onBatal])

  const t = teks(penarikan, setuju)
  const Ikon = setuju ? Banknote : CircleX

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={() => !mengirim && onBatal()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-konfirmasi"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-center gap-3">
          <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${setuju ? 'bg-secondary text-primary' : 'bg-red-100 text-red-700'}`}>
            <Ikon size={18} aria-hidden="true" />
          </span>
          <h2 id="judul-konfirmasi" className="flex-1 font-bold leading-tight">{t.judul}</h2>
          <button
            type="button"
            aria-label="Tutup"
            disabled={mengirim}
            onClick={onBatal}
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background transition hover:bg-outline/50"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 rounded-xl bg-background p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="truncate font-semibold">{penarikan.nasabah?.nama ?? 'Nasabah'}</p>
            <p className="shrink-0 font-bold">{rupiah(penarikan.nominal)}</p>
          </div>
          <p className="mt-1 break-words text-xs text-muted">
            {penarikan.metode === 'transfer' ? `Transfer — ${penarikan.info_rekening ?? '-'}` : 'Tunai'}
          </p>
        </div>

        <p className="mt-4 text-sm text-muted">{t.isi}</p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={mengirim}
            onClick={onBatal}
            className="h-12 rounded-full border border-outline bg-white text-sm font-semibold transition hover:bg-background disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="button"
            autoFocus
            disabled={mengirim}
            onClick={onYa}
            className={`h-12 rounded-full text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-50 ${setuju ? 'bg-primary' : 'bg-red-700'}`}
          >
            {mengirim ? 'Memproses...' : t.tombol}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}