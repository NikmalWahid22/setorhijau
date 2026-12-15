import { useState } from 'react'
import { CircleCheck, CircleX } from 'lucide-react'
import { rupiah } from '../../lib/format'

export default function FormTimbang({ setoran, mengirim, onProses }) {
  const [berat, setBerat] = useState('')
  const harga = setoran.jenis_sampah.harga_per_kg
  // dibulatkan seperti di database: berat 2 desimal, lalu dikali harga
  const total = Number(berat) > 0 ? Math.round((Math.round(Number(berat) * 100) / 100) * harga) : 0

  function verifikasi(e) {
    e.preventDefault()
    onProses(true, Number(berat))
  }

  function tolak() {
    if (window.confirm('Tolak setoran ini?')) onProses(false, null)
  }

  return (
    <form onSubmit={verifikasi} className="space-y-4">
      <label className="block">
        <span className="text-xs font-semibold">Berat Asli (kg)</span>
        <span className="relative mt-2 block">
          <input
            type="number"
            min="0.1"
            max="1000"
            step="0.01"
            required
            placeholder="Contoh: 1,4"
            value={berat}
            onChange={(e) => setBerat(e.target.value)}
            className="h-12 w-full rounded-xl border border-outline bg-white px-4 pr-12 font-semibold outline-none placeholder:font-normal placeholder:text-muted/60 focus:ring-2 focus:ring-primary"
          />
          <span aria-hidden="true" className="absolute inset-y-0 right-4 flex items-center text-xs text-muted">kg</span>
        </span>
      </label>

      <div className="flex items-center justify-between border-t border-outline pt-4 text-sm">
        <span className="text-muted">Harga per kg</span>
        <span className="font-semibold">{rupiah(harga)}/kg</span>
      </div>

      <div>
        <p className="text-xs text-muted">Total Dihitung Otomatis</p>
        <p data-testid="total" className="mt-1 text-4xl font-bold text-primary">{rupiah(total)}</p>
      </div>

      <div className="space-y-2">
        <button
          disabled={mengirim}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
        >
          <CircleCheck size={16} aria-hidden="true" /> {mengirim ? 'Memproses...' : 'Verifikasi'}
        </button>
        <button
          type="button"
          disabled={mengirim}
          onClick={tolak}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-outline bg-white text-sm font-semibold transition hover:bg-red-50 active:scale-[0.98] disabled:opacity-50"
        >
          <CircleX size={16} className="text-red-700" aria-hidden="true" /> Tolak
        </button>
      </div>
    </form>
  )
}