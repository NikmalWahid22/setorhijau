import { useEffect, useRef, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useDaftarSetoran } from '../../components/verifikasi/useDaftarSetoran'
import TabelSetoran from '../../components/verifikasi/TabelSetoran'
import PanelPenimbangan from '../../components/verifikasi/PanelPenimbangan'
import Card from '../../components/ui/Card'

export default function VerifikasiSetoran() {
  const { daftar, error, muat } = useDaftarSetoran()
  const [dipilihId, setDipilihId] = useState(null)
  const [pesan, setPesan] = useState(null) // { ok, teks }
  const [mengirim, setMengirim] = useState(false)
  const panel = useRef(null)

  const dipilih = daftar?.find((s) => s.id === dipilihId)

  // di HP panel tampil di atas daftar; gulung ke sana saat sebuah setoran dipilih
  useEffect(() => {
    if (dipilihId && window.matchMedia('(max-width: 1023px)').matches) panel.current?.scrollIntoView({ block: 'start' })
  }, [dipilihId])

  async function proses(setuju, berat) {
    setMengirim(true)
    setPesan(null)
    const { error } = await supabase.rpc('verifikasi_setoran', { p_id: dipilihId, p_setuju: setuju, p_berat: berat })
    setMengirim(false)
    if (error) setPesan({ ok: false, teks: 'Gagal: ' + error.message })
    else setPesan({ ok: true, teks: setuju ? 'Setoran diverifikasi.' : 'Setoran ditolak.' })
    setDipilihId(null)
    muat()
  }

  if (daftar === null) return <p>Memuat...</p>

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Verifikasi Setoran</h1>
        <p className="mt-1 text-sm text-muted">Pilih baris setoran untuk menimbang berat asli dan memverifikasi nilai tabungan warga.</p>
      </div>

      {(pesan || error) && (
        <p role="status" className={`text-sm font-semibold ${pesan?.ok ? 'text-primary' : 'text-red-700'}`}>
          {pesan?.teks ?? error}
        </p>
      )}

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[3fr_2fr]">
        <Card className="px-3 py-4 md:px-3">
          {daftar.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted">Belum ada setoran.</p>
          ) : (
            <TabelSetoran daftar={daftar} dipilihId={dipilihId} onPilih={setDipilihId} />
          )}
        </Card>
        <div ref={panel} className={`order-first scroll-mt-20 lg:order-none ${dipilih ? '' : 'hidden lg:block'}`}>
          <PanelPenimbangan setoran={dipilih} mengirim={mengirim} onProses={proses} />
        </div>
      </div>
    </div>
  )
}