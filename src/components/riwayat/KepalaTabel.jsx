// judul kolom, hanya tampil di layar lebar
export default function KepalaTabel({ kolom, label }) {
  return (
    <div className={`hidden gap-6 border-b border-outline pt-3 pb-3 text-xs font-semibold text-muted md:grid ${kolom}`}>
      {label.map((l, i) => (
        <span key={l} className={i === label.length - 1 ? 'text-right' : ''}>{l}</span>
      ))}
    </div>
  )
}