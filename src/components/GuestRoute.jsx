import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

// halaman login & daftar: kalau sudah login, langsung ke dashboard
export default function GuestRoute() {
  const { profile } = useAuth()
  if (profile) return <Navigate to={profile.role === 'admin' ? '/admin' : '/app'} replace />
  return <Outlet />
}