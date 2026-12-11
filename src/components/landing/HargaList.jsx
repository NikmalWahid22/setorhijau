import { useEffect, useState } from 'react'
import { CupSoda, FileText, Milk, Package, Recycle, Wine, Wrench } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { rupiah } from '../../lib/format'

// jenis baru dari admin otomatis memakai ikon daur ulang
const ikon = {
  'Plastik PET': Milk,
  Kardus: Package,
  Kertas: FileText,
  'Kaleng Aluminium': CupSoda,
  Besi: Wrench,
  'Botol Kaca': Wine,
}

export default function HargaList() {
  const [daftar, setDaftar] = useState(null)
  const [gagal, setGagal] = useState(false)

  useEffect(() => {
    supabase
      .from('jenis_sampah')
      .select('id, nama, harga_per_kg')
      .eq('aktif', true)
      .order('id')
      .then(({ data, error }) => {
        setGagal(!!error)
        setDaftar(data ?? [])
      })
  }, [])

  const tertinggi = Math.max(0, ...(daftar ?? []).map((j) => j.harga_per_kg))

  return (
    <section id="harga-sampah" className="mx-auto w-full max-w-[1200px] px-4 py-12 md:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="inline-block rounded-full border border-outline bg-white px-4 py-1 text-sm font-semibold text-primary">
          Harga
        </p>
        <h2 className="mt-4 text-3xl font-bold md:text-4xl">Daftar Harga Sampah</h2>
        <p className="mt-3 text-muted text-balance">
          Harga acuan per kilogram untuk sampah dalam kondisi bersih dan terpilah.
        </p>
      </div>

      {daftar === null && <p className="mt-10 text-center text-muted">Memuat harga...</p>}
      {gagal && <p className="mt-10 text-center text-red-700">Gagal memuat harga.</p>}
      {!gagal && daftar?.length === 0 && <p className="mt-10 text-center text-muted">Belum ada daftar harga.</p>}

      <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 lg:grid-cols-3">
        {daftar?.map((j) => {
          const Ikon = ikon[j.nama] ?? Recycle
          const teratas = j.harga_per_kg === tertinggi
          return (
            <article
              key={j.id}
              className={`flex flex-col gap-3 rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-row sm:items-center ${
                teratas ? 'bg-primary text-white' : 'border border-outline bg-white'
              }`}
            >
              <span
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-primary ${
                  teratas ? 'bg-secondary' : 'bg-background'
                }`}
              >
                <Ikon size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold">
                  {j.nama}
                  {teratas && <span className="ml-2 text-xs text-secondary">Tertinggi</span>}
                </p>
                <p className="text-lg font-bold tabular-nums">
                  {rupiah(j.harga_per_kg)}
                  <span className={`text-xs font-semibold ${teratas ? 'text-white/70' : 'text-muted'}`}> /kg</span>
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}