import StatusBadge from '../ui/StatusBadge'

// di HP: satu baris ringkas. Di layar lebar: kolom rapi (jenis, tanggal, berat, status, nilai)
export default function BarisRiwayat({ ikon: Ikon, warnaIkon, judul, tanggal, detail, status, jumlah, warnaJumlah = '', kolom }) {
  return (
    <li className={`flex items-center gap-4 py-4 md:grid md:gap-6 ${kolom}`}>
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${warnaIkon}`}>
          <Ikon size={18} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold">{judul}</p>
          <p className="text-xs text-muted md:hidden">{[tanggal, detail].filter(Boolean).join(' · ')}</p>
        </div>
      </div>
      <p className="hidden text-sm text-muted md:block">{tanggal}</p>
      {detail !== undefined && <p className="hidden text-sm text-muted md:block">{detail}</p>}
      <div className="flex flex-col items-end gap-1 md:contents">
        <p className={`text-sm font-semibold md:order-last md:text-right ${warnaJumlah}`}>{jumlah}</p>
        <span className="md:justify-self-start"><StatusBadge status={status} kecil /></span>
      </div>
    </li>
  )
}