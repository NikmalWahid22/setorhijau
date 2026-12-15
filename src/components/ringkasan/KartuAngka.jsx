import Card from '../ui/Card'

const gayaIkon = { hijau: 'bg-background text-primary', oranye: 'bg-orange-100 text-orange-700' }
const gayaTag = { hijau: 'text-primary', oranye: 'rounded-full bg-orange-100 px-3 py-1 text-orange-800' }

export default function KartuAngka({ ikon: Ikon, judul, nilai, tag, nada = 'hijau' }) {
  return (
    <Card className="flex flex-col justify-between gap-6">
      <div className="flex items-center justify-between gap-2 text-xs text-muted">
        {judul}
        <span className={`flex size-8 items-center justify-center rounded-full ${gayaIkon[nada]}`}>
          <Ikon size={16} aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <p data-testid={`angka-${judul}`} className="text-4xl font-semibold">{nilai}</p>
        <span className={`text-xs font-semibold ${gayaTag[nada]}`}>{tag}</span>
      </div>
    </Card>
  )
}