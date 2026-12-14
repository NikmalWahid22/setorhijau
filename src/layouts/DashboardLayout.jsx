import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import BottomNavDashboard from '../components/dashboard/BottomNavDashboard'

export default function DashboardLayout({ menu }) {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Navbar menu={menu} />
      {/* key membuat animasi masuk berulang setiap pindah halaman */}
      <main key={pathname} className="animasi-masuk mx-auto max-w-7xl px-4 py-4 md:px-6">
        <Outlet />
      </main>
      <BottomNavDashboard menu={menu} />
    </div>
  )
}