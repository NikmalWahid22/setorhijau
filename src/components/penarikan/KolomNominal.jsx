import { rupiah } from '../../lib/format'

const PILIHAN = [20000, 50000, 100000]

// isian nominal dengan awalan Rp, plus tombol cepat
export default function KolomNominal({ value, onChange, onPilih, tersedia }) {
  return (
    <div>
      <label htmlFor="nominal" className="text-xs font-semibold">Nominal</label>
      <div className="relative mt-2">
        <span aria-hidden="true" className="absolute inset-y-0 left-4 flex items-center text-sm text-muted">Rp</span>
        <input
          id="nominal"
          type="number"
          min="20000"
          step="1"
          required
          placeholder="Masukkan nominal"
          value={value}
          onChange={onChange}
          className="h-12 w-full rounded-xl border border-outline bg-white pr-4 pl-11 font-semibold outline-none placeholder:font-normal placeholder:text-muted/60 focus:ring-2 focus:ring-primary"
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {PILIHAN.map((n) => (
          <button
            type="button"
            key={n}
            disabled={n > tersedia}
            onClick={() => onPilih(n)}
            aria-pressed={Number(value) === n}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition disabled:opacity-40 ${
              Number(value) === n ? 'border-primary bg-secondary' : 'border-outline bg-white hover:bg-background'
            }`}
          >
            {rupiah(n)}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted">Minimal penarikan {rupiah(20000)}</p>
    </div>
  )
}