import { Search } from 'lucide-react'

export default function KolomCari({ nilai, onUbah }) {
  return (
    <label className="relative block w-full sm:w-72">
      <span className="sr-only">Cari nasabah</span>
      <Search size={16} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" />
      <input
        type="search"
        value={nilai}
        maxLength={50}
        onChange={(e) => onUbah(e.target.value)}
        placeholder="Cari nama atau nomor HP..."
        className="h-11 w-full rounded-full border border-outline bg-white pl-11 pr-4 text-sm outline-none placeholder:text-muted/70 focus:ring-2 focus:ring-primary"
      />
    </label>
  )
}