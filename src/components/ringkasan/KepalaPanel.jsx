// judul kartu: ikon kotak + judul, keterangan kecil di kanan
export default function KepalaPanel({ ikon: Ikon, judul, kanan }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-xl bg-orange-100 text-primary">
          <Ikon size={18} aria-hidden="true" />
        </span>
        <h2 className="font-semibold">{judul}</h2>
      </div>
      {kanan}
    </div>
  )
}