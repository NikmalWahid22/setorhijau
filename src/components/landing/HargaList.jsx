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

  return (
    <section id="harga-sampah" className="mx-auto w-full max-w-[1200px] px-4 py-10 md:px-6">
      <h2 className="text-3xl font-semibold">Daftar Harga Sampah</h2>
      <p className="mt-1 text-muted">Harga acuan per kilogram untuk sampah dalam kondisi bersih dan terpilah.</p>

      {daftar === null && <p className="mt-6 text-muted">Memuat harga...</p>}
      {gagal && <p className="mt-6 text-red-700">Gagal memuat harga.</p>}
      {!gagal && daftar?.length === 0 && <p className="mt-6 text-muted">Belum ada daftar harga.</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {daftar?.map((j) => {
          const Ikon = ikon[j.nama] ?? Recycle
          return (
            <article key={j.id} className="flex items-center justify-between gap-3 rounded-3xl border border-outline bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-primary">
                  <Ikon size={20} aria-hidden="true" />
                </span>
                <span className="font-semibold">{j.nama}</span>
              </div>
              <span className="shrink-0 font-semibold text-primary tabular-nums">{rupiah(j.harga_per_kg)}/kg</span>
            </article>
          )
        })}
      </div>
    </section>
  )
}