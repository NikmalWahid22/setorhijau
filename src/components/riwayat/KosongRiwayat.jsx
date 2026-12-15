import { Receipt } from 'lucide-react'

export default function KosongRiwayat({ judul, teks, children }) {
  return (
    <div className="flex flex-col items-center px-4 py-12 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-background text-primary">
        <Receipt size={22} aria-hidden="true" />
      </span>
      <h2 className="mt-4 font-semibold">{judul}</h2>
      <p className="mt-1 max-w-xs text-sm text-muted">{teks}</p>
      <div className="mt-5">{children}</div>
    </div>
  )
}