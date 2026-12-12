import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import Button from './ui/Button'

export default function Navbar({ menu }) {
  const { profile, logout } = useAuth()

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <p className="text-xl font-semibold">Halo, {profile?.nama}</p>
      <nav className="flex flex-wrap gap-2">
        {menu.map((m) => (
          <NavLink
            key={m.to}
            to={m.to}
            end
            className={({ isActive }) => `rounded-full px-4 py-2 ${isActive ? 'bg-secondary' : 'text-muted'}`}
          >
            {m.label}
          </NavLink>
        ))}
      </nav>
      <Button variant="outline" onClick={logout}>Keluar</Button>
    </header>
  )
}