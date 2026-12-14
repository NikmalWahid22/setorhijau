const gaya = {
  menunggu: 'bg-orange-100 text-orange-800',
  terverifikasi: 'bg-green-100 text-green-800',
  disetujui: 'bg-green-100 text-green-800',
  ditolak: 'bg-red-100 text-red-800',
}

export default function StatusBadge({ status, kecil = false }) {
  return (
    <span className={`rounded-full capitalize ${kecil ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'} ${gaya[status]}`}>
      {status}
    </span>
  )
}