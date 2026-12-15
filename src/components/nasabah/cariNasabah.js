// cocokkan kata kunci dengan nama, atau dengan nomor HP (tanda "-" dan spasi diabaikan)
export function cariNasabah(daftar, kata) {
  const q = kata.trim().toLowerCase()
  if (!q) return daftar
  const angka = q.replace(/\D/g, '')
  return daftar.filter(
    (n) => n.nama.toLowerCase().includes(q) || (angka && (n.no_hp ?? '').replace(/\D/g, '').includes(angka)),
  )
}