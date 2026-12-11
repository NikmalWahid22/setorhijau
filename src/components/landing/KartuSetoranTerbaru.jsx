import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { kg, rupiah } from '../../lib/format'

export default function KartuSetoranTerbaru() {
  const [data, setData] = useState(null)

  useEffect(() => {
    supabase.rpc('statistik_publik').then(({ data }) => setData(data?.terbaru ?? null))
  }, [])

  const terverifikasi = data?.status === 'terverifikasi'

  return (
    <div className="rounded-3xl bg-[#161A15] p-6 text-white">
      <div className="flex items-center justify-between gap-2 text-sm font-semibold">
        <span className="text-secondary">Estimasi Setoran</span>
        {data && (
          <span className="rounded-full border border-muted px-3 py-1 capitalize">{data.status}</span>
        )}
      </div>

      <p className="mt-6 text-4xl font-semibold tabular-nums">{data ? '+' + rupiah(data.total) : '–'}</p>
      <p className="mt-1">{data ? `Total ${kg(data.berat)} sampah terpilah` : 'Belum ada setoran'}</p>

      <div className="mt-6 flex items-center justify-between gap-2 border-t border-muted pt-4">
        <span className="text-sm font-semibold">{data?.jenis ?? '–'}</span>
        <span
          className={`flex size-9 items-center justify-center rounded-full bg-secondary text-black ${
            terverifikasi ? '' : 'opacity-40'
          }`}
        >
          <Check size={18} aria-hidden="true" />
        </span>
      </div>
    </div>
  )
}