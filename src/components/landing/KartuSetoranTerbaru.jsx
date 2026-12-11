import { useEffect, useState } from 'react'
import { Check, Recycle } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { kg, rupiah } from '../../lib/format'

export default function KartuSetoranTerbaru() {
  const [data, setData] = useState(null)

  useEffect(() => {
    supabase.rpc('statistik_publik').then(({ data }) => setData(data?.terbaru ?? null))
  }, [])

  const terverifikasi = data?.status === 'terverifikasi'

  return (
    <div className="relative flex h-full min-h-72 flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-[#161A15] p-8 text-white">
      <Recycle size={220} strokeWidth={1} aria-hidden="true" className="absolute -top-10 -right-12 text-secondary opacity-10" />

      <div className="relative flex items-center justify-between gap-2 text-sm font-semibold">
        <span className="text-secondary">Estimasi Setoran</span>
        <span className="rounded-full border border-white/25 px-3 py-1 capitalize">
          {data?.status ?? 'Belum ada'}
        </span>
      </div>

      <div className="relative">
        <p className="text-5xl font-bold tabular-nums">{data ? '+' + rupiah(data.total) : rupiah(0)}</p>
        <p className="mt-2 text-white/70">
          {data ? `Total ${kg(data.berat)} sampah terpilah` : 'Setoran pertama akan muncul di sini'}
        </p>
      </div>

      <div className="relative flex items-center justify-between gap-2 border-t border-white/15 pt-5">
        <span className="font-semibold">{data?.jenis ?? 'Belum ada setoran'}</span>
        <span
          className={`flex size-11 items-center justify-center rounded-full bg-secondary text-black ${
            terverifikasi ? '' : 'opacity-40'
          }`}
        >
          <Check size={20} aria-hidden="true" />
        </span>
      </div>
    </div>
  )
}