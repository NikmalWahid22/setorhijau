import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Send } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/useAuth'
import Card from '../../components/ui/Card'
import KolomNominal from '../../components/penarikan/KolomNominal'
import PilihMetode from '../../components/penarikan/PilihMetode'
import KolomTeks from '../../components/penarikan/KolomTeks'
import KartuSaldoTersedia from '../../components/penarikan/KartuSaldoTersedia'

export default function TarikSaldo() {
  const { user } = useAuth()
  const [saldo, setSaldo] = useState(null) // { saldo, saldo_tersedia }
  const [nominal, setNominal] = useState('')
  const [metode, setMetode] = useState('tunai')
  const [bank, setBank] = useState('')
  const [noRek, setNoRek] = useState('')
  const [pesan, setPesan] = useState(null) // { ok, teks }
  const [mengirim, setMengirim] = useState(false)

  const muat = useCallback(async () => {
    const { data, error } = await supabase
      .from('saldo_nasabah')
      .select('saldo, saldo_tersedia')
      .eq('nasabah_id', user.id)
      .single()
    if (error) setPesan({ ok: false, teks: 'Gagal memuat saldo.' })
    setSaldo(data ?? { saldo: 0, saldo_tersedia: 0 })
  }, [user.id])

  useEffect(() => {
    muat()
  }, [muat])

  async function handleSubmit(e) {
    e.preventDefault()
    setPesan(null)
    if (Number(nominal) > saldo.saldo_tersedia) {
      setPesan({ ok: false, teks: 'Saldo tidak cukup.' })
      return
    }
    setMengirim(true)
    const { error } = await supabase.rpc('ajukan_penarikan', {
      p_nominal: Number(nominal),
      p_metode: metode,
      p_info: metode === 'transfer' ? `${bank.trim()} - ${noRek.trim()}` : null,
    })
    setMengirim(false)
    if (error) {
      setPesan({ ok: false, teks: error.message })
      return
    }
    setPesan({ ok: true, teks: 'Penarikan diajukan, menunggu persetujuan admin.' })
    setNominal('')
    setBank('')
    setNoRek('')
    muat()
  }

  if (saldo === null) return <p>Memuat...</p>

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Tarik Saldo</h1>
        <p className="mt-1 text-sm text-muted">
          Cairkan saldo tabungan sampah Anda secara tunai atau transfer ke rekening bank / e-wallet.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-[3fr_2fr]">
        <Card>
          <form onSubmit={handleSubmit} className="space-y-5">
            <KolomNominal value={nominal} onChange={(e) => setNominal(e.target.value)} onPilih={(n) => setNominal(String(n))} tersedia={saldo.saldo_tersedia} />
            <div className="border-t border-outline pt-5">
              <PilihMetode nilai={metode} onPilih={setMetode} />
            </div>
            {metode === 'transfer' && (
              <div className="grid gap-3 sm:grid-cols-2">
                <KolomTeks label="Nama Bank / E-Wallet" placeholder="Contoh: BCA" maxLength={40} required value={bank} onChange={(e) => setBank(e.target.value)} />
                <KolomTeks label="Nomor Rekening" placeholder="Nomor rekening / HP e-wallet" inputMode="numeric" maxLength={30} required value={noRek} onChange={(e) => setNoRek(e.target.value)} />
              </div>
            )}
            {pesan && (
              <p role="status" className={`text-sm font-semibold ${pesan.ok ? 'text-primary' : 'text-red-700'}`}>
                {pesan.teks}
                {pesan.ok && <> <Link to="/app/riwayat" className="underline">Lihat riwayat</Link></>}
              </p>
            )}
            <button
              disabled={mengirim}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-semibold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
            >
              <Send size={16} aria-hidden="true" /> {mengirim ? 'Mengirim...' : 'Ajukan Penarikan'}
            </button>
          </form>
        </Card>
        <div className="order-first md:order-none">
          <KartuSaldoTersedia saldo={saldo.saldo} tersedia={saldo.saldo_tersedia} />
        </div>
      </div>
    </div>
  )
}