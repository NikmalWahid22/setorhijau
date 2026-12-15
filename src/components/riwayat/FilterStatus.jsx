import { ChevronDown } from 'lucide-react'

export default function FilterStatus({ pilihan, nilai, onUbah }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-muted">Status:</span>
      <span className="relative">
        <select
          value={nilai}
          onChange={(e) => onUbah(e.target.value)}
          className="h-10 cursor-pointer appearance-none rounded-full bg-white pr-9 pl-4 text-sm font-semibold capitalize shadow-sm outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="semua">Semua Status</option>
          {pilihan.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted" />
      </span>
    </label>
  )
}