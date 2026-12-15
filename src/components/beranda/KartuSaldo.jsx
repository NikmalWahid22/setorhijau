import { Link } from 'react-router-dom'
import { Recycle, Wallet } from 'lucide-react'
import { rupiah } from '../../lib/format'
import Card from '../ui/Card'

export default function KartuSaldo({ data, userId }) {
  const tertahan = data.saldo - data.saldo_tersedia

  return (
    <Card className="flex flex-col justify-between gap-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-background text-primary">
            <Wallet size={16} aria-hidden="true" />
          </span>
          Saldo Tabungan
        </span>
        <span className="whitespace-nowrap">ID Nasabah: SH-{userId.slice(0, 6).toUpperCase()}</span>
      </div>
      <div>
        <p data-testid="saldo" className="text-5xl font-semibold">{rupiah(data.saldo)}</p>
        <p className="mt-2 text-sm text-muted">
          Siap ditarik {rupiah(data.saldo_tersedia)}
          {tertahan > 0 && ` · ${rupiah(tertahan)} menunggu persetujuan`}
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/app/setor" className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90">
          <Recycle size={16} aria-hidden="true" /> Setor Sampah
        </Link>
        <Link to="/app/tarik" className="rounded-full border border-outline px-5 py-2.5 text-sm font-semibold transition hover:bg-background">
          Tarik Saldo
        </Link>
      </div>
    </Card>
  )
}