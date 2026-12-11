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
    <section id="cara-kerja" className="bg-secondary py-10">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-4 md:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <KartuSetoranTerbaru />
        </div>

        <div className="lg:col-span-7">
          <h2 className="text-3xl font-semibold">Cara Kerja dalam 3 Langkah</h2>
          <ol className="mt-6 space-y-4">
            {langkah.map(({ Ikon, judul, isi }) => (
              <li key={judul} className="flex items-start gap-4 rounded-3xl bg-white p-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <Ikon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{judul}</h3>
                  <p className="text-muted">{isi}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}