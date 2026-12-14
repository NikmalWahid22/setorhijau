import { Link } from 'react-router-dom'
import { CircleUser, House, LogIn } from 'lucide-react'
import { daftarId, menu } from './menu'
import useBagianAktif from './useBagianAktif'
import useAkunLanding from './useAkunLanding'

const gaya = 'flex flex-1 flex-col items-center gap-1 py-2 text-xs font-semibold active:scale-95'

function Isi({ Ikon, label, aktif }) {
  return (
    <>
      <span className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${aktif ? 'bg-secondary' : ''}`}>
        <Ikon size={20} aria-hidden="true" />
      </span>
      {label}
    </>
  )
}

// navigasi bawah, hanya tampil di HP
export default function BottomNav() {
  const aktif = useBagianAktif(daftarId)
  const akun = useAkunLanding()

  return (
    <nav
      aria-label="Navigasi bawah"
      className="fixed inset-x-0 bottom-0 z-20 flex border-t border-outline bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <a href="#" className={gaya}>
        <Isi Ikon={House} label="Beranda" aktif={aktif === ''} />
      </a>
      {menu.map((m) => (
        <a key={m.id} href={`#${m.id}`} className={gaya}>
          <Isi Ikon={m.Ikon} label={m.label.replace(' Sampah', '')} aktif={aktif === m.id} />
        </a>
      ))}
      <Link to={akun.masuk ? akun.tujuan : '/login'} className={`${gaya} ${akun.memuat ? 'invisible' : ''}`}>
        {akun.masuk ? <Isi Ikon={CircleUser} label="Aplikasi" /> : <Isi Ikon={LogIn} label="Masuk" />}
      </Link>
    </nav>
  )
}