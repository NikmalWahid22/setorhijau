import { Link } from 'react-router-dom'
import { Recycle } from 'lucide-react'
import { daftarId, menu } from './menu'
import useBagianAktif from './useBagianAktif'
import useAkunLanding from './useAkunLanding'

export default function LandingNav() {
  const aktif = useBagianAktif(daftarId)
  const akun = useAkunLanding()

  return (
    <header className="sticky top-0 z-20 border-b border-outline bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-4 md:px-6">
        <a href="#" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary text-white">
            <Recycle size={16} aria-hidden="true" />
          </span>
          <span className="font-semibold text-primary">SetorHijau</span>
        </a>

        <nav className="hidden gap-1 text-sm font-semibold md:flex">
          {menu.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              aria-current={aktif === m.id ? 'true' : undefined}
              className={`rounded-full px-4 py-2 transition-colors active:scale-95 ${
                aktif === m.id ? 'bg-secondary' : 'hover:bg-background hover:text-primary'
              }`}
            >
              {m.label}
            </a>
          ))}
        </nav>

        <div className={`flex gap-2 text-sm font-semibold ${akun.memuat ? 'invisible' : ''}`}>
          {akun.masuk ? (
            <Link
              to={akun.tujuan}
              className="flex h-9 items-center rounded-full bg-primary px-4 text-white transition hover:opacity-90 active:scale-95"
            >
              {akun.label}
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden h-9 items-center rounded-full border border-outline px-4 text-primary transition-colors hover:bg-background active:scale-95 md:flex"
              >
                Masuk
              </Link>
              <Link
                to="/daftar"
                className="flex h-9 items-center rounded-full bg-primary px-4 text-white transition hover:opacity-90 active:scale-95"
              >
                Daftar
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}