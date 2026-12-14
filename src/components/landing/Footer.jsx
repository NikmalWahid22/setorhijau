import { Link } from 'react-router-dom'
import { ArrowRight, Recycle } from 'lucide-react'
import { menu } from './menu'
import useAkunLanding from './useAkunLanding'

export default function Footer() {
  const akun = useAkunLanding()

  return (
    <footer className="rounded-t-3xl bg-primary text-white">
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6">
        <div className="flex flex-col items-center justify-between gap-4 border-b border-white/15 py-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-xl font-bold">Mulai menabung dari sampahmu</h2>
            <p className="text-sm text-white/70">Buat akun, ajukan setoran, lalu bawa ke bank sampah.</p>
          </div>
          <Link
            to={akun.masuk ? akun.tujuan : '/daftar'}
            className={`flex h-10 shrink-0 items-center gap-2 rounded-full bg-secondary px-5 text-sm font-semibold text-primary transition hover:-translate-y-0.5 active:scale-95 ${akun.memuat ? 'invisible' : ''}`}
          >
            {akun.masuk ? akun.label : 'Daftar Sekarang'} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-primary">
              <Recycle size={16} aria-hidden="true" />
            </span>
            <span className="font-semibold">SetorHijau</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-6 text-sm font-semibold text-white/70">
            {menu.map((m) => (
              <a key={m.id} href={`#${m.id}`} className="transition hover:text-secondary">{m.label}</a>
            ))}
          </nav>
          <p className="text-sm text-white/70">© 2026 SetorHijau. Bank Sampah Digital.</p>
        </div>
      </div>
    </footer>
  )
}