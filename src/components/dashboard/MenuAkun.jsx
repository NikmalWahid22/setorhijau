import { useEffect, useRef, useState } from 'react'
import { LogOut } from 'lucide-react'
import { useAuth } from '../../context/useAuth'

const inisial = (nama = '') =>
  nama.trim().split(/\s+/).slice(0, 2).map((k) => k[0]).join('').toUpperCase() || '?'

// avatar di kanan atas; diklik untuk membuka menu Keluar
export default function MenuAkun() {
  const { profile, logout } = useAuth()
  const [buka, setBuka] = useState(false)
  const kotak = useRef(null)

  useEffect(() => {
    if (!buka) return
    const tutup = (e) => (e.type === 'keydown' ? e.key === 'Escape' : !kotak.current?.contains(e.target)) && setBuka(false)
    document.addEventListener('mousedown', tutup)
    document.addEventListener('keydown', tutup)
    return () => {
      document.removeEventListener('mousedown', tutup)
      document.removeEventListener('keydown', tutup)
    }
  }, [buka])

  return (
    <div ref={kotak} className="relative">
      <button
        onClick={() => setBuka(!buka)}
        aria-expanded={buka}
        aria-label="Menu akun"
        className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white transition hover:opacity-90"
      >
        {inisial(profile?.nama)}
      </button>
      {buka && (
        <div className="animasi-masuk absolute right-0 mt-2 w-48 rounded-2xl border border-outline bg-white p-2 shadow-lg">
          <p className="truncate px-3 py-2 text-sm font-semibold">{profile?.nama}</p>
          <button
            onClick={logout}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-red-700 hover:bg-red-50"
          >
            <LogOut size={16} aria-hidden="true" /> Keluar
          </button>
        </div>
      )}
    </div>
  )
}