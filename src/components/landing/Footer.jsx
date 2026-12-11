import { Recycle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-outline bg-white">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary text-white">
            <Recycle size={16} aria-hidden="true" />
          </span>
          <span className="text-lg font-semibold text-primary">SetorHijau</span>
        </div>
        <nav className="flex flex-wrap justify-center gap-6 text-sm font-semibold text-muted">
          <a href="#fitur" className="hover:text-primary">Fitur</a>
          <a href="#cara-kerja" className="hover:text-primary">Cara Kerja</a>
          <a href="#harga-sampah" className="hover:text-primary">Harga Sampah</a>
        </nav>
        <p className="text-sm text-muted">© 2026 SetorHijau. Bank Sampah Digital.</p>
      </div>
    </footer>
  )
}