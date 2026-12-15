import { ChartPie } from 'lucide-react'
import { kg } from '../../lib/format'
import Card from '../ui/Card'
import KepalaKartu from './KepalaKartu'

const warna = ['#B4EF6A', '#14461F', '#2E7D32', '#8FBF6A', '#5F675C', '#C9D1C0']

// lingkaran dibagi per jenis sampah; panjang tiap bagian = persen dari total berat
function Donat({ data, total }) {
  let mulai = 0
  return (
    <svg viewBox="0 0 100 100" className="size-40 -rotate-90" role="img" aria-label={`Total ${kg(total)}`}>
      <circle cx="50" cy="50" r="38" fill="none" stroke="#E3E7DF" strokeWidth="14" />
      {data.map((d, i) => {
        const persen = (d.berat / total) * 100
        const segmen = (
          <circle key={d.nama} cx="50" cy="50" r="38" fill="none" stroke={warna[i % warna.length]} strokeWidth="14"
            pathLength="100" strokeDasharray={`${persen} ${100 - persen}`} strokeDashoffset={-mulai} />
        )
        mulai += persen
        return segmen
      })}
    </svg>
  )
}

export default function KomposisiSampah({ data }) {
  const total = data.komposisi.reduce((a, d) => a + d.berat, 0)

  return (
    <Card className="flex flex-col gap-4">
      <KepalaKartu ikon={ChartPie} judul="Komposisi Sampah" kanan={<span className="rounded-full bg-background px-3 py-1 text-xs text-muted">Terverifikasi</span>} />
      {total === 0 ? (
        <p className="py-10 text-center text-sm text-muted">Belum ada setoran terverifikasi.</p>
      ) : (
        <>
          <div className="relative mx-auto">
            <Donat data={data.komposisi} total={total} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-semibold">{kg(total)}</span>
              <span className="text-xs text-muted">Total</span>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-outline pt-4 text-sm">
            {data.komposisi.map((d, i) => (
              <li key={d.nama} className="flex items-start gap-2">
                <span className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ background: warna[i % warna.length] }} />
                <span>
                  <span className="block font-semibold">{d.nama}</span>
                  <span className="text-xs text-muted">{kg(d.berat)}</span>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  )
}