import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function DashboardLayout({ menu }) {
  return (
    <div className="mx-auto max-w-6xl p-4">
      <Navbar menu={menu} />
      <main className="mt-6">
        <Outlet />
      </main>
    </div>
  )
}