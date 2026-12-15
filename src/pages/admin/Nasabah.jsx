import { useState } from 'react'
import { useDaftarNasabah } from '../../components/nasabah/useDaftarNasabah'
import { cariNasabah } from '../../components/nasabah/cariNasabah'
import KolomCari from '../../components/nasabah/KolomCari'
import TabelNasabah from '../../components/nasabah/TabelNasabah'
import Card from '../../components/ui/Card'

export default function Nasabah() {
  const { daftar, error } = useDaftarNasabah()
  const [kata, setKata] = useState('')

  if (daftar === null) return <p>Memuat...</p>

  const hasil = cariNasabah(daftar, kata)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Daftar Nasabah</h1>
          <p className="mt-1 text-sm text-muted">{daftar.length} nasabah terdaftar.</p>
        </div>
        <KolomCari nilai={kata} onUbah={setKata} />
      </div>

      {error && <p role="status" className="text-sm font-semibold text-red-700">{error}</p>}

      <Card className="px-3 py-4 md:px-3">
        {hasil.length > 0 ? (
          <TabelNasabah daftar={hasil} />
        ) : (
          <div className="py-10 text-center text-sm text-muted">
            {daftar.length === 0 ? (
              <p>Belum ada nasabah terdaftar.</p>
            ) : (
              <>
                <p>Tidak ada nasabah yang cocok dengan pencarian.</p>
                <button type="button" onClick={() => setKata('')} className="mt-3 rounded-full border border-outline bg-white px-4 py-2 text-xs font-semibold transition hover:bg-background">
                  Hapus pencarian
                </button>
              </>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}