import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleAlert } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import AuthLayout from '../../components/auth/AuthLayout'
import KolomInput from '../../components/auth/KolomInput'

export default function Login() {
  const [error, setError] = useState('')
  const [mengirim, setMengirim] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMengirim(true)
    const form = Object.fromEntries(new FormData(e.target))
    const { error } = await supabase.auth.signInWithPassword(form)
    setMengirim(false)
    if (!error) return
    setError(
      error.message === 'Invalid login credentials'
        ? 'Email atau kata sandi salah'
        : 'Login gagal: ' + error.message,
    )
  }

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold">Masuk ke Akun Anda</h1>
      <p className="mt-1 text-sm text-muted">Masukkan email dan kata sandi yang terdaftar di SetorHijau.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {error && (
          <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">
            <CircleAlert size={18} aria-hidden="true" /> {error}
          </p>
        )}
        <KolomInput label="Email" name="email" type="email" placeholder="nama@gmail.com" autoComplete="email" salah={!!error} required />
        <KolomInput label="Kata Sandi" name="password" type="password" placeholder="Masukkan password" autoComplete="current-password" salah={!!error} required />
        <button disabled={mengirim} className="h-12 w-full rounded-full bg-primary font-semibold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-50">
          {mengirim ? 'Memproses...' : 'Masuk'}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-muted">
        Belum punya akun? <Link to="/daftar" className="font-semibold text-primary hover:underline">Daftar</Link>
      </p>
    </AuthLayout>
  )
}