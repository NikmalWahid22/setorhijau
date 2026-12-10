import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="text-4xl font-semibold text-primary">SetorHijau</h1>
      <p className="mt-2 text-muted">Ubah sampah jadi tabungan.</p>
      <div className="mt-6 flex gap-3">
        <Link to="/login" className="rounded-full bg-primary px-5 py-3 text-white">Masuk</Link>
        <Link to="/daftar" className="rounded-full border border-outline bg-white px-5 py-3">Daftar</Link>
      </div>
    </div>
  )
}