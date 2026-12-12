const gaya = {
  menunggu: 'bg-orange-100 text-orange-800',
  terverifikasi: 'bg-green-100 text-green-800',
  disetujui: 'bg-green-100 text-green-800',
  ditolak: 'bg-red-100 text-red-800',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`rounded-full px-3 py-1 text-sm capitalize ${gaya[status]}`}>{status}</span>
  )
}