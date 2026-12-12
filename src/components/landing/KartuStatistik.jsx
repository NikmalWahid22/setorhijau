import { useEffect, useState } from 'react'
import { Leaf, Recycle, Wallet } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { kg, rupiah } from '../../lib/format'

export default function KartuStatistik() {
  const [data, setData] = useState(null) // null = memuat atau gagal

  useEffect(() => {
    supabase.rpc('statistik_publik').then(({ data }) => setData(data))
  }, [])

  const terakhir = data?.terakhir

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="rounded-3xl border border-outline bg-white p-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-muted">
          <span className="flex size-9 items-center justify-center rounded-full bg-background text-primary">
            <Wallet size={18} aria-hidden="true" />
          </span>
          Total Tabungan Warga
        </div>

        <p className="mt-4 text-5xl font-semibold tabular-nums">
          {data ? rupiah(data.total_tabungan) : '–'}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-outline pt-4">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-full bg-background text-primary">
              <Recycle size={16} aria-hidden="true" />
            </span>
            {terakhir ? `${terakhir.jenis} (${kg(terakhir.berat)})` : 'Belum ada setoran'}
          </div>
          {terakhir && (
            <span className="text-lg font-semibold text-green-700 tabular-nums">+{rupiah(terakhir.total)}</span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 rounded-3xl bg-secondary p-6">
        <div>
          <p className="text-sm font-semibold">Total Sampah Terkumpul</p>
          <p className="text-3xl font-semibold tabular-nums">{data ? kg(data.total_berat) : '–'}</p>
        </div>
        <span className="flex size-11 items-center justify-center rounded-full bg-white">
          <Leaf size={20} aria-hidden="true" />
        </span>
      </div>
    </div>
  )
}