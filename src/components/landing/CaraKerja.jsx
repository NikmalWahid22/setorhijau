import { NotebookPen, Scale, Wallet } from 'lucide-react'
import KartuSetoranTerbaru from './KartuSetoranTerbaru'

const langkah = [
  {
    Ikon: NotebookPen,
    judul: 'Ajukan setoran',
    isi: 'Pilih jenis sampah yang sudah dipilah di rumah dan catat perkiraan beratnya melalui aplikasi.',
  },
  {
    Ikon: Scale,
    judul: 'Timbang di bank sampah',
    isi: 'Bawa sampah ke bank sampah agar admin menimbang dan memverifikasi berat asli.',
  },
  {
    Ikon: Wallet,
    judul: 'Saldo bertambah',
    isi: 'Setelah terverifikasi, nominal rupiah masuk ke saldo tabungan dan siap ditarik.',
  },
]

export default function CaraKerja() {
  return (
    <section id="cara-kerja" className="bg-secondary py-16">
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-block rounded-full bg-white px-4 py-1 text-sm font-semibold text-primary">
            Cara Kerja
          </p>
          <h2 className="mt-4 text-3xl font-bold text-balance md:text-4xl">Cara Kerja dalam 3 Langkah</h2>
          <p className="mt-3 text-primary">Dari memilah di rumah sampai saldo masuk.</p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <KartuSetoranTerbaru />
          </div>

          <ol className="flex flex-col gap-4 lg:col-span-7">
            {langkah.map(({ Ikon, judul, isi }, i) => (
              <li
                key={judul}
                className="flex flex-1 items-center gap-4 rounded-3xl bg-white p-5 transition duration-300 hover:translate-x-2 hover:shadow-lg"
              >
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                  <Ikon size={24} aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-bold">{judul}</h3>
                  <p className="text-muted">{isi}</p>
                </div>
                <span aria-hidden="true" className="hidden text-5xl font-bold text-primary/10 sm:block">
                  0{i + 1}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}