import { useState } from 'react'

const MAKS_NAMA = 50
const MAKS_HARGA = 1000000

export default function FormJenis({ awal, mengirim, galat, onSimpan, onBatal }) {
  const [nama, setNama] = useState(awal?.nama ?? '')
  const [harga, setHarga] = useState(awal?.harga_per_kg ?? '')
  const [aktif, setAktif] = useState(awal?.aktif ?? true)

  function kirim(e) {
    e.preventDefault()
    onSimpan({ nama: nama.trim(), harga_per_kg: Number(harga), aktif })
  }

  const kotak = 'h-12 w-full rounded-xl border border-outline bg-white px-4 outline-none placeholder:text-muted/60 focus:ring-2 focus:ring-primary'

  return (
    <form onSubmit={kirim} className="mt-5 space-y-4">
      <label className="block">
        <span className="text-xs font-semibold">Nama Jenis</span>
        <input
          required
          maxLength={MAKS_NAMA}
          placeholder="Contoh: Minyak Jelantah"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          className={`mt-2 ${kotak}`}
        />
      </label>

      <label className="block">
        <span className="text-xs font-semibold">Harga per kg</span>
        <span className="relative mt-2 block">
          <span aria-hidden="true" className="absolute inset-y-0 left-4 flex items-center text-sm text-muted">Rp</span>
          <input
            type="number"
            required
            min="1"
            max={MAKS_HARGA}
            step="1"
            placeholder="5500"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            className={`${kotak} pl-11 pr-12 font-semibold`}
          />
          <span aria-hidden="true" className="absolute inset-y-0 right-4 flex items-center text-xs text-muted">/kg</span>
        </span>
      </label>

      <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-background p-4">
        <span>
          <span className="block text-xs font-semibold">Status Aktif</span>
          <span className="block text-xs text-muted">Tampilkan di pilihan setor warga</span>
        </span>
        <input type="checkbox" role="switch" checked={aktif} onChange={(e) => setAktif(e.target.checked)} className="peer sr-only" />
        <span aria-hidden="true" className="relative h-7 w-12 shrink-0 rounded-full bg-gray-300 transition peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 after:absolute after:left-1 after:top-1 after:size-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
      </label>

      {awal && <p className="text-xs text-muted">Perubahan harga berlaku untuk setoran yang diverifikasi setelah ini. Setoran yang sudah diverifikasi tidak berubah.</p>}
      {galat && <p role="alert" className="text-sm font-semibold text-red-700">{galat}</p>}

      <div className="grid grid-cols-2 gap-3 pt-1">
        <button type="button" disabled={mengirim} onClick={onBatal} className="h-12 rounded-full border border-outline bg-white text-sm font-semibold transition hover:bg-background disabled:opacity-50">
          Batal
        </button>
        <button disabled={mengirim} className="h-12 rounded-full bg-primary text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-50">
          {mengirim ? 'Menyimpan...' : 'Simpan'}
        </button>
      </div>
    </form>
  )
}