import { Link } from 'react-router-dom'
import { Recycle } from 'lucide-react'

const menu = [
  { href: '#fitur', label: 'Fitur' },
  { href: '#cara-kerja', label: 'Cara Kerja' },
  { href: '#harga-sampah', label: 'Harga Sampah' },
]

export default function LandingNav() {
  return (
    <header className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-4 py-6 md:px-6">
      <Link to="/" className="flex items-center gap-2">
        <span className="flex size-10 items-center justify-center rounded-full bg-primary text-white">
          <Recycle size={20} aria-hidden="true" />
        </span>
        <span className="text-lg font-semibold text-primary">SetorHijau</span>
      </Link>

      <nav className="hidden gap-6 text-sm font-semibold md:flex">
        {menu.map((m) => (
          <a key={m.href} href={m.href} className="hover:text-primary">{m.label}</a>
        ))}
      </nav>

      <div className="flex gap-2 text-sm font-semibold">
        <Link to="/login" className="flex h-11 items-center rounded-full border border-outline bg-white px-6 text-primary">
          Masuk
        </Link>
        <Link to="/daftar" className="flex h-11 items-center rounded-full bg-primary px-6 text-white hover:opacity-90">
          Daftar
        </Link>
      </div>
    </header>
  )
}