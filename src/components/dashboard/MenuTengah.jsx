import { NavLink } from 'react-router-dom'

// menu berbentuk pil di tengah navbar (layar lebar)
export default function MenuTengah({ menu }) {
  return (
    <nav aria-label="Menu utama" className="hidden gap-1 rounded-full bg-white p-1.5 shadow-sm md:flex">
      {menu.map((m) => (
        <NavLink
          key={m.to}
          to={m.to}
          end
          className={({ isActive }) =>
            `rounded-full px-5 py-2 text-sm font-semibold transition ${
              isActive ? 'bg-secondary text-primary' : 'text-muted hover:bg-background hover:text-primary'
            }`
          }
        >
          {m.label}
        </NavLink>
      ))}
    </nav>
  )
}