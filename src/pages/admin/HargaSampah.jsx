import { useState } from 'react'
import { Plus, Tag } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useJenisSampah } from '../../components/harga/useJenisSampah'
import TabelJenis from '../../components/harga/TabelJenis'
import FormJenis from '../../components/harga/FormJenis'
import Modal from '../../components/ui/Modal'
import Card from '../../components/ui/Card'

function pesanGalat(error) {
  if (error.code === '23505') return 'Nama jenis sudah ada.'
  if (error.code === '23514') return 'Nama (1–50 huruf) atau harga (1–1.000.000) tidak valid.'
  return 'Gagal menyimpan: ' + error.message
}

export default function HargaSampah() {
  const { daftar, error, muat } = useJenisSampah()
  const [form, setForm] = useState(null) // null = tertutup, { awal } = terbuka (awal null = tambah)
  const [galat, setGalat] = useState('')
  const [mengirim, setMengirim] = useState(false)
  const [pesan, setPesan] = useState('')

  function buka(awal) {
    setGalat('')
    setForm({ awal })
  }

  async function simpan(nilai) {
    setMengirim(true)
    setGalat('')
    const tabel = supabase.from('jenis_sampah')
    const { error } = form.awal ? await tabel.update(nilai).eq('id', form.awal.id) : await tabel.insert(nilai)
    setMengirim(false)
    if (error) {
      setGalat(pesanGalat(error))
      return
    }
    setPesan(form.awal ? 'Perubahan tersimpan.' : 'Jenis sampah ditambahkan.')
    setForm(null)
    muat()
  }

  if (daftar === null) return <p>Memuat...</p>

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Harga Sampah</h1>
          <p className="mt-1 text-sm text-muted">Atur daftar jenis sampah dan tarif per kilogram yang berlaku untuk nasabah.</p>
        </div>
        <button
          type="button"
          onClick={() => buka(null)}
          className="flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.98]"
        >
          <Plus size={16} aria-hidden="true" /> Tambah Jenis
        </button>
      </div>

      {(pesan || error) && (
        <p role="status" className={`text-sm font-semibold ${error ? 'text-red-700' : 'text-primary'}`}>{error || pesan}</p>
      )}

      <Card className="px-3 py-4 md:px-3">
        {daftar.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted">Belum ada jenis sampah. Klik Tambah Jenis.</p>
        ) : (
          <TabelJenis daftar={daftar} onUbah={buka} />
        )}
      </Card>

      {form && (
        <Modal judul={form.awal ? 'Ubah Jenis Sampah' : 'Tambah Jenis Sampah'} ikon={Tag} sibuk={mengirim} onTutup={() => setForm(null)}>
          <FormJenis awal={form.awal} mengirim={mengirim} galat={galat} onSimpan={simpan} onBatal={() => setForm(null)} />
        </Modal>
      )}
    </div>
  )
}