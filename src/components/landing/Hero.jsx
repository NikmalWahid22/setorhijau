import { Link } from 'react-router-dom'
import { ArrowRight, Recycle } from 'lucide-react'
import KartuStatistik from './KartuStatistik'
import PolaSampah from './PolaSampah'
import useAkunLanding from './useAkunLanding'

export default function Hero() {
  const akun = useAkunLanding()

  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden">
      <PolaSampah />

      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-10 px-4 py-10 md:px-6 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <p className="flex items-center gap-2 rounded-full border border-outline bg-white px-4 py-2 text-sm font-semibold text-primary">
            <Recycle size={16} aria-hidden="true" /> Bank Sampah Digital
          </p>
          <h1 className="text-4xl font-bold leading-tight text-balance md:text-6xl">
            Ubah Sampah Jadi{' '}
            <span className="rounded-2xl bg-secondary box-decoration-clone px-3 text-primary">Tabungan</span>
          </h1>
          <p className="max-w-lg text-lg text-muted">
            Setorkan sampah terpilah ke bank sampah, pantau hasil timbangan, dan tarik saldo tabungan
            Anda dengan mudah.
          </p>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            <Link
              to={akun.masuk ? akun.tujuan : '/daftar'}
              className={`flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-white shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 active:scale-95 ${akun.memuat ? 'invisible' : ''}`}
            >
              {akun.masuk ? akun.label : 'Daftar Sekarang'} <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href="#harga-sampah" className="flex h-12 items-center rounded-full border border-outline bg-white px-6 text-primary transition hover:-translate-y-0.5 active:scale-95">
              Lihat Harga
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="flex w-full max-w-md justify-center drop-shadow-xl transition-transform duration-300 hover:-translate-y-1">
            <KartuStatistik />
          </div>
        </div>
      </div>
    </section>
  )
}