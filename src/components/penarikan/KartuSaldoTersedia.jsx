import { Clock, Wallet } from 'lucide-react'
import { rupiah } from '../../lib/format'
import Card from '../ui/Card'

export default function KartuSaldoTersedia({ saldo, tersedia }) {
  const tertahan = saldo - tersedia

  return (
    <Card className="flex h-fit flex-col gap-5 bg-secondary!">
      <div className="flex items-center justify-between">
        <span className="text-sm">Saldo Tersedia</span>
        <span className="flex size-9 items-center justify-center rounded-full bg-white text-primary">
          <Wallet size={18} aria-hidden="true" />
        </span>
      </div>
      <div>
        <p data-testid="tersedia" className="text-5xl font-semibold">{rupiah(tersedia)}</p>
        {tertahan > 0 && (
          <p className="mt-2 text-sm">{rupiah(tertahan)} sedang menunggu persetujuan</p>
        )}
      </div>
      <p className="flex gap-2 rounded-xl bg-white p-3 text-sm text-muted">
        <Clock size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
        Penarikan diproses setelah disetujui admin. Tunai diambil di bank sampah, transfer dikirim ke rekening yang Anda isi.
      </p>
    </Card>
  )
}