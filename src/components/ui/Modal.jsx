import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

// jendela di tengah layar: Esc, tombol X, dan klik di luar kotak menutupnya (kecuali sedang mengirim)
export default function Modal({ judul, ikon: Ikon, sibuk = false, onTutup, children }) {
  useEffect(() => {
    const tutup = (e) => e.key === 'Escape' && !sibuk && onTutup()
    window.addEventListener('keydown', tutup)
    return () => window.removeEventListener('keydown', tutup)
  }, [sibuk, onTutup])

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => !sibuk && onTutup()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-modal"
        onClick={(e) => e.stopPropagation()}
        className="max-h-full w-full max-w-md overflow-y-auto rounded-3xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-center gap-3">
          {Ikon && (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <Ikon size={18} aria-hidden="true" />
            </span>
          )}
          <h2 id="judul-modal" className="flex-1 font-bold leading-tight">{judul}</h2>
          <button
            type="button"
            aria-label="Tutup"
            disabled={sibuk}
            onClick={onTutup}
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background transition hover:bg-outline/50"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  )
}