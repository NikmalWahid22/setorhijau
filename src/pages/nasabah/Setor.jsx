import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import JenisPicker from '../../components/setoran/JenisPicker'
import RingkasanSetoran from '../../components/setoran/RingkasanSetoran'
import Card from '../../components/ui/Card'
import KolomBerat from '../../components/setoran/KolomBerat'

export default function Setor() {
  const [daftarJenis, setDaftarJenis] = useState(null) // null = masih memuat
  const [jenisId, setJenisId] = useState(null)
  const [berat, setBerat] = useState('')
  const [pesan, setPesan] = useState(null) // { ok, teks }
  const [mengirim, setMengirim] = useState(false)

  useEffect(() => {
    supabase
      .from('jenis_sampah')
      .select('id, nama, harga_per_kg')
      .eq('aktif', true)
      .order('id')
      .then(({ data, error }) => {
        if (error) setPesan({ ok: false, teks: 'Gagal memuat jenis sampah.' })
        setDaftarJenis(data ?? [])
      })
  }, [])

  const jenis = daftarJenis?.find((j) => j.id === jenisId)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!jenis) {
      setPesan({ ok: false, teks: 'Pilih jenis sampah dulu.' })
      return
    }
    setMengirim(true)
    setPesan(null)
    const { error } = await supabase
      .from('setoran')
      .insert({ jenis_id: jenis.id, berat_estimasi: Number(berat) })
    setMengirim(false)

    if (error) {
      setPesan({ ok: false, teks: 'Gagal mengajukan setoran: ' + error.message })
      return
    }
    setPesan({ ok: true, teks: 'Setoran diajukan. Bawa sampahmu ke bank sampah untuk ditimbang.' })
    setJenisId(null)
    setBerat('')
  }

  if (daftarJenis === null) return <p>Memuat...</p>

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Ajukan Setoran</h1>
        <p className="mt-1 text-sm text-muted">
          Pilih jenis sampah terpilah dan masukkan perkiraan berat sebelum ditimbang di bank sampah.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[3fr_2fr]">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Pilih Jenis Sampah</h2>
            <span className="text-xs text-muted">Harga per kg</span>
          </div>
          <JenisPicker daftar={daftarJenis} dipilih={jenisId} onPilih={setJenisId} />
          <div className="border-t border-outline pt-4">
            <KolomBerat value={berat} onChange={(e) => setBerat(e.target.value)} />
          </div>
        </Card>
        <RingkasanSetoran jenis={jenis} berat={berat} pesan={pesan} mengirim={mengirim} />
      </div>
    </form>
  )
}