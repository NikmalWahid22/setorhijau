import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import KartuStatistik from './KartuStatistik'

export default function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-4 py-6 md:px-6 lg:grid-cols-2">
      <div className="flex flex-col items-start gap-6">
        <h1 className="max-w-md text-4xl font-semibold leading-tight text-balance md:text-5xl">
          Ubah Sampah Jadi Tabungan
        </h1>
        <p className="max-w-lg text-muted">
          Setorkan sampah terpilah ke bank sampah, pantau hasil timbangan, dan tarik saldo tabungan
          Anda dengan mudah.
        </p>
        <Link to="/daftar" className="flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white hover:opacity-90">
          Daftar Sekarang <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>

      <div className="flex justify-center lg:justify-end">
        <KartuStatistik />
      </div>
    </section>
  )
}