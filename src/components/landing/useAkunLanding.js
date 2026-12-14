import { useAuth } from '../../context/useAuth'

// tombol di landing menyesuaikan: sudah login -> menuju aplikasi, belum -> daftar atau masuk
export default function useAkunLanding() {
  const { user, profile, loading } = useAuth()
  const admin = profile?.role === 'admin'
  return {
    masuk: !!user,
    memuat: !!loading, // sesi masih dicek, tombol disembunyikan sebentar supaya tidak berkedip
    tujuan: admin ? '/admin' : '/app',
    label: admin ? 'Panel Admin' : 'Ke Beranda',
  }
}