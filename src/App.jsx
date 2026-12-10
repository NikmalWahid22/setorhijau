import { Navigate, Route, Routes } from 'react-router-dom'
import GuestRoute from './components/GuestRoute'
import ProtectedRoute from './components/ProtectedRoute'
import DashboardLayout from './layouts/DashboardLayout'

import Landing from './pages/public/Landing'
import Login from './pages/public/Login'
import Daftar from './pages/public/Daftar'

import Dashboard from './pages/nasabah/Dashboard'
import Setor from './pages/nasabah/Setor'
import Riwayat from './pages/nasabah/Riwayat'
import TarikSaldo from './pages/nasabah/TarikSaldo'

import Ringkasan from './pages/admin/Ringkasan'
import VerifikasiSetoran from './pages/admin/VerifikasiSetoran'
import Penarikan from './pages/admin/Penarikan'
import HargaSampah from './pages/admin/HargaSampah'
import Nasabah from './pages/admin/Nasabah'

const menuNasabah = [
  { to: '/app', label: 'Beranda' },
  { to: '/app/setor', label: 'Setor' },
  { to: '/app/riwayat', label: 'Riwayat' },
  { to: '/app/tarik', label: 'Tarik Saldo' },
]

const menuAdmin = [
  { to: '/admin', label: 'Ringkasan' },
  { to: '/admin/setoran', label: 'Setoran' },
  { to: '/admin/penarikan', label: 'Penarikan' },
  { to: '/admin/harga', label: 'Harga' },
  { to: '/admin/nasabah', label: 'Nasabah' },
]

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/daftar" element={<Daftar />} />
      </Route>

      <Route element={<ProtectedRoute role="nasabah" />}>
        <Route path="/app" element={<DashboardLayout menu={menuNasabah} />}>
          <Route index element={<Dashboard />} />
          <Route path="setor" element={<Setor />} />
          <Route path="riwayat" element={<Riwayat />} />
          <Route path="tarik" element={<TarikSaldo />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute role="admin" />}>
        <Route path="/admin" element={<DashboardLayout menu={menuAdmin} />}>
          <Route index element={<Ringkasan />} />
          <Route path="setoran" element={<VerifikasiSetoran />} />
          <Route path="penarikan" element={<Penarikan />} />
          <Route path="harga" element={<HargaSampah />} />
          <Route path="nasabah" element={<Nasabah />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}