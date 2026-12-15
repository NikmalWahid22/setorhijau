const tab = [
  ['setoran', 'Setoran'],
  ['penarikan', 'Penarikan'],
]

export default function TabRiwayat({ aktif, onPilih }) {
  return (
    <div className="flex rounded-full bg-white p-1 shadow-sm">
      {tab.map(([kode, label]) => (
        <button
          key={kode}
          onClick={() => onPilih(kode)}
          aria-pressed={aktif === kode}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            aktif === kode ? 'bg-secondary text-primary' : 'text-muted hover:text-primary'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}