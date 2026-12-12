import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleAlert, MailCheck } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import AuthLayout from '../../components/auth/AuthLayout'
import KolomInput from '../../components/auth/KolomInput'

export default function Daftar() {
  const [error, setError] = useState('')
  const [mengirim, setMengirim] = useState(false)
  const [cekEmail, setCekEmail] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMengirim(true)
    const { email, password, nama, no_hp, alamat } = Object.fromEntries(new FormData(e.target))
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { nama, no_hp, alamat } },
    })
    setMengirim(false)
    if (error) {
      setError(
        error.message.includes('already registered')
          ? 'Email ini sudah terdaftar. Silakan masuk.'
          : 'Pendaftaran gagal: ' + error.message,
      )
      return
    }
    // kalau konfirmasi email aktif, belum ada sesi: minta user cek email
    if (!data.session) setCekEmail(true)
  }

  if (cekEmail) {
    return (
      <AuthLayout>
        <div className="text-center">
          <MailCheck size={48} className="mx-auto text-primary" aria-hidden="true" />
          <h1 className="mt-3 text-3xl font-bold">Cek Email Anda</h1>
          <p className="mt-2 text-sm text-muted">Kami mengirim tautan konfirmasi. Klik tautan itu, lalu masuk.</p>
          <Link to="/login" className="mt-6 flex h-12 items-center justify-center rounded-full bg-primary font-semibold text-white hover:opacity-90">
            Ke Halaman Masuk
          </Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold">Buat Akun Baru</h1>
      {error ? (
        <p role="alert" className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-red-700">
          <CircleAlert size={16} aria-hidden="true" /> {error}
        </p>
      ) : (
        <p className="mt-1 text-sm text-muted">Daftar gratis dan mulai menabung sampah.</p>
      )}

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <KolomInput label="Nama Lengkap" name="nama" placeholder="Masukkan nama lengkap" autoComplete="name" maxLength={100} required />
        <div className="grid gap-3 sm:grid-cols-2">
          <KolomInput label="No. HP" name="no_hp" type="tel" placeholder="08xxxxxxxxxx" autoComplete="tel" maxLength={20} />
          <KolomInput label="Alamat" name="alamat" placeholder="Alamat singkat" autoComplete="street-address" maxLength={200} />
        </div>
        <KolomInput label="Email" name="email" type="email" placeholder="nama@gmail.com" autoComplete="email" required />
        <KolomInput label="Kata Sandi" name="password" type="password" placeholder="Minimal 6 karakter" autoComplete="new-password" minLength={6} required />
        <button disabled={mengirim} className="h-12 w-full rounded-full bg-primary font-semibold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-50">
          {mengirim ? 'Memproses...' : 'Daftar'}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-muted">
        Sudah punya akun? <Link to="/login" className="font-semibold text-primary hover:underline">Masuk</Link>
      </p>
    </AuthLayout>
  )
}