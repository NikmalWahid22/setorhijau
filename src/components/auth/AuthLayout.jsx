import { Link } from 'react-router-dom'
import { Recycle } from 'lucide-react'
import Ilustrasi from './Ilustrasi'

function Logo({ className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2 font-semibold text-primary ${className}`}>
      <span className="flex size-8 items-center justify-center rounded-full bg-primary text-white">
        <Recycle size={16} aria-hidden="true" />
      </span>
      SetorHijau
    </Link>
  )
}

// layar dibagi dua: panel hijau di kiri, form di kanan
export default function AuthLayout({ children }) {
  return (
    <div className="animasi-masuk grid h-dvh lg:grid-cols-2">
      <aside className="hidden min-h-0 flex-col justify-between gap-4 overflow-hidden bg-secondary p-8 lg:flex">
        <Logo />
        <div className="flex flex-col items-center gap-5 text-center">
          <Ilustrasi />
          <p className="max-w-sm text-2xl font-bold text-balance">
            Dari sampah terpilah jadi tabungan masa depan
          </p>
          <p className="max-w-sm text-sm text-primary">
            Pantau setiap setoran dan saldo tabungan bank sampah Anda secara transparan.
          </p>
        </div>
        <p className="text-sm font-semibold text-primary">Bank Sampah Digital Indonesia</p>
      </aside>

      <main className="flex min-h-0 flex-col overflow-y-auto bg-white p-6">
        <Logo className="lg:hidden" />
        <div className="m-auto w-full max-w-sm py-4">{children}</div>
      </main>
    </div>
  )
}