import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

export default function Login() {
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const form = Object.fromEntries(new FormData(e.target))
    const { error } = await supabase.auth.signInWithPassword(form)
    if (error) setError('Login gagal: ' + error.message)
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-16 flex max-w-sm flex-col gap-3 p-4">
      <h1 className="text-3xl font-semibold text-primary">Masuk</h1>
      <input className="rounded-xl border border-outline bg-white p-3" name="email" type="email" placeholder="Email" required />
      <input className="rounded-xl border border-outline bg-white p-3" name="password" type="password" placeholder="Kata Sandi" required />
      {error && <p className="text-red-700">{error}</p>}
      <button className="rounded-full bg-primary p-3 text-white">Masuk</button>
      <Link to="/daftar" className="text-muted underline">Belum punya akun? Daftar</Link>
    </form>
  )
}