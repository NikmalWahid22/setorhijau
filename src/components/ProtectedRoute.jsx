import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function ProtectedRoute({ role }) {
  const { user, profile, loading, logout } = useAuth()

  if (loading) return <p className="p-8">Memuat...</p>
  if (!user) return <Navigate to="/login" replace />
  if (!profile) {
    return (
      <p className="p-8">
        Profil tidak bisa dimuat. <button className="underline" onClick={logout}>Keluar</button>
      </p>
    )
  }
  if (profile.role !== role) {
    return <Navigate to={profile.role === 'admin' ? '/admin' : '/app'} replace />
  }
  return <Outlet />
}