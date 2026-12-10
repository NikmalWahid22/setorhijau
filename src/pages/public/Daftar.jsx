import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

const kolom = [
  { name: 'nama', label: 'Nama Lengkap' },
  { name: 'no_hp', label: 'No. HP' },
  { name: 'alamat', label: 'Alamat' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'password', label: 'Kata Sandi', type: 'password' },
]

export default function Daftar() {
  const [pesan, setPesan] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setPesan('')
    const { email, password, ...data } = Object.fromEntries(new FormData(e.target))
    const { data: hasil, error } = await supabase.auth.signUp({ email, password, options: { data } })
    if (error) setPesan('Gagal daftar: ' + error.message)
    else if (!hasil.session) setPesan('Cek email untuk konfirmasi akun.')
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-10 flex max-w-sm flex-col gap-3 p-4">
      <h1 className="text-3xl font-semibold text-primary">Daftar</h1>
      {kolom.map((k) => (
        <input key={k.name} className="rounded-xl border border-outline bg-white p-3" name={k.name} type={k.type || 'text'} placeholder={k.label} required />
      ))}
      {pesan && <p className="text-red-700">{pesan}</p>}
      <button className="rounded-full bg-primary p-3 text-white">Daftar</button>
      <Link to="/login" className="text-muted underline">Sudah punya akun? Masuk</Link>
    </form>
  )
}