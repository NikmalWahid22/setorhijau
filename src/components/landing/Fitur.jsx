import { Calculator, Eye, ReceiptText } from 'lucide-react'

const daftar = [
  {
    Ikon: Eye,
    kartu: 'bg-primary text-white',
    bulat: 'bg-secondary text-primary',
    teks: 'text-white/80',
    judul: 'Saldo Transparan',
    isi: 'Setiap kilogram sampah yang diverifikasi tercatat dan menambah saldo tabungan tanpa potongan tersembunyi.',
  },
  {
    Ikon: Calculator,
    kartu: 'bg-secondary',
    bulat: 'bg-white text-primary',
    teks: 'text-primary',
    judul: 'Hitung Otomatis',
    isi: 'Nilai setoran dihitung otomatis mengikuti daftar harga yang berlaku saat admin memverifikasi beratnya.',
  },
  {
    Ikon: ReceiptText,
    kartu: 'border border-outline bg-white',
    bulat: 'bg-primary text-white',
    teks: 'text-muted',
    judul: 'Riwayat Lengkap',
    isi: 'Pantau catatan setoran, status verifikasi timbangan, hingga penarikan saldo dalam satu halaman rapi.',
  },
]

export default function Fitur() {
  return (
    <section id="fitur" className="mx-auto w-full max-w-[1200px] px-4 py-16 md:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="inline-block rounded-full border border-outline bg-white px-4 py-1 text-sm font-semibold text-primary">
          Fitur
        </p>
        <h2 className="mt-4 text-3xl font-bold text-balance md:text-4xl">
          Kelola tabungan sampah lebih rapi dan pasti
        </h2>
        <p className="mt-3 text-muted text-balance">
          Dirancang khusus untuk warga dan pengurus bank sampah di Indonesia.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {daftar.map(({ Ikon, judul, isi, kartu, bulat, teks }) => (
          <article
            key={judul}
            className={`group relative overflow-hidden rounded-3xl p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl ${kartu}`}
          >
            <Ikon
              size={150}
              strokeWidth={1}
              aria-hidden="true"
              className="absolute -right-8 -bottom-8 opacity-10 transition duration-300 group-hover:-rotate-12 group-hover:scale-110"
            />
            <span className={`flex size-14 items-center justify-center rounded-2xl ${bulat}`}>
              <Ikon size={26} aria-hidden="true" />
            </span>
            <h3 className="relative mt-16 text-xl font-bold">{judul}</h3>
            <p className={`relative mt-2 ${teks}`}>{isi}</p>
          </article>
        ))}
      </div>
    </section>
  )
}