import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useDaftarPenarikan } from '../../components/pencairan/useDaftarPenarikan'
import TabelPenarikan from '../../components/pencairan/TabelPenarikan'
import ModalKonfirmasi from '../../components/pencairan/ModalKonfirmasi'
import Card from '../../components/ui/Card'

export default function Penarikan() {
  const { daftar, error, muat } = useDaftarPenarikan()
  const [pilihan, setPilihan] = useState(null) // { penarikan, setuju }
  const [pesan, setPesan] = useState(null) // { ok, teks }
  const [mengirim, setMengirim] = useState(false)

  async function proses() {
    setMengirim(true)
    setPesan(null)
    const { error } = await supabase.rpc('proses_penarikan', { p_id: pilihan.penarikan.id, p_setuju: pilihan.setuju })
    setMengirim(false)
    if (error) setPesan({ ok: false, teks: 'Gagal: ' + error.message })
    else setPesan({ ok: true, teks: pilihan.setuju ? 'Penarikan disetujui.' : 'Penarikan ditolak.' })
    setPilihan(null)
    muat()
  }

  if (daftar === null) return <p>Memuat...</p>

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Penarikan Saldo</h1>
        <p className="mt-1 text-sm text-muted">Tinjau pengajuan pencairan saldo warga dan konfirmasi penyerahan dana.</p>
      </div>

      {(pesan || error) && (
        <p role="status" className={`text-sm font-semibold ${pesan?.ok ? 'text-primary' : 'text-red-700'}`}>
          {pesan?.teks ?? error}
        </p>
      )}

      <Card className="px-3 py-4 md:px-3">
        {daftar.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted">Belum ada pengajuan penarikan.</p>
        ) : (
          <TabelPenarikan daftar={daftar} mengirim={mengirim} onPilih={(penarikan, setuju) => setPilihan({ penarikan, setuju })} />
        )}
      </Card>

      {pilihan && (
        <ModalKonfirmasi
          penarikan={pilihan.penarikan}
          setuju={pilihan.setuju}
          mengirim={mengirim}
          onBatal={() => setPilihan(null)}
          onYa={proses}
        />
      )}
    </div>
  )
}