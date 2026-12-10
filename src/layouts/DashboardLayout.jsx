import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function DashboardLayout({ menu }) {
  const { profile, logout } = useAuth()

  return (
    <div className="mx-auto max-w-6xl p-4">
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
        <button className="rounded-full border border-outline bg-white px-4 py-2" onClick={logout}>
          Keluar
        </button>
      </header>
      <main className="mt-6">
        <Outlet />
      </main>
    </div>
  )
}