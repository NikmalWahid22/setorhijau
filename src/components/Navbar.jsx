import { Link } from 'react-router-dom'
import { Recycle } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import MenuTengah from './dashboard/MenuTengah'
import MenuAkun from './dashboard/MenuAkun'

export default function Navbar({ menu }) {
  const { profile } = useAuth()

  return (
    <header className="sticky top-0 z-20 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:grid md:px-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <div className="flex items-center gap-3">
          <Link to={menu[0].to} className="flex items-center gap-2 font-semibold text-primary">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary text-white">
              <Recycle size={18} aria-hidden="true" />
            </span>
            SetorHijau
          </Link>
          <span aria-hidden="true" className="hidden h-4 w-px bg-outline lg:block" />
          <p className="hidden text-sm lg:block">
            {profile?.role === 'admin' ? 'Panel Petugas' : `Halo, ${profile?.nama}`}
          </p>
        </div>
        <MenuTengah menu={menu} />
        <div className="flex justify-end">
          <MenuAkun />
        </div>
      </div>
    </header>
  )
}