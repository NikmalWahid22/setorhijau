import { Calculator, Eye, ReceiptText } from 'lucide-react'

const daftar = [
  {
    Ikon: Eye,
    judul: 'Saldo Transparan',
    isi: 'Setiap kilogram sampah yang diverifikasi tercatat dan menambah saldo tabungan tanpa potongan tersembunyi.',
  },
  {
    Ikon: Calculator,
    judul: 'Hitung Otomatis',
    isi: 'Nilai setoran dihitung otomatis mengikuti daftar harga yang berlaku saat admin memverifikasi beratnya.',
  },
  {
    Ikon: ReceiptText,
    judul: 'Riwayat Lengkap',
    isi: 'Pantau catatan setoran, status verifikasi timbangan, hingga penarikan saldo dalam satu halaman rapi.',
  },
]

export default function Fitur() {
  return (
    <section id="fitur" className="mx-auto w-full max-w-[1200px] px-4 py-10 md:px-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 className="max-w-2xl text-3xl font-semibold text-balance">
          Kelola tabungan sampah lebih rapi dan pasti
        </h2>
        <p className="max-w-sm text-muted">
          Dirancang khusus untuk warga dan pengurus bank sampah di Indonesia.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {daftar.map(({ Ikon, judul, isi }) => (
          <article key={judul} className="rounded-3xl border border-outline bg-white p-6">
            <span className="flex size-11 items-center justify-center rounded-full bg-secondary">
              <Ikon size={20} aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-semibold">{judul}</h3>
            <p className="mt-2 text-muted">{isi}</p>
          </article>
        ))}
      </div>
    </section>
  )
}