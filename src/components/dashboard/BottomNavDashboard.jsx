import { NavLink } from 'react-router-dom'
import { ikonUntuk } from './ikonMenu'

// menu bawah seperti aplikasi, hanya di HP
export default function BottomNavDashboard({ menu }) {
  return (
    <nav aria-label="Menu bawah" className="fixed inset-x-0 bottom-0 z-30 flex border-t border-outline bg-white md:hidden">
      {menu.map((m) => {
        const Ikon = ikonUntuk(m.to)
        return (
          <NavLink
            key={m.to}
            to={m.to}
            end
            className={({ isActive }) =>
              `flex min-w-0 flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-semibold transition ${
                isActive ? 'text-primary' : 'text-muted'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`flex h-7 w-12 items-center justify-center rounded-full transition ${isActive ? 'bg-secondary' : ''}`}>
                  <Ikon size={18} aria-hidden="true" />
                </span>
                <span className="max-w-full truncate px-1">{m.label}</span>
              </>
            )}
          </NavLink>
        )
      })}
    </nav>
  )
}