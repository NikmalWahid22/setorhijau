const bulatkan = (n) => Math.round(n * 100) / 100
const namaBulan = (d) => d.toLocaleDateString('id-ID', { month: 'short' })

// berat terverifikasi per bulan untuk 6 bulan terakhir; semua angka turunan dihitung dari data
export function hitungBulanan(baris, sekarang = new Date()) {
  const bulan = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date(sekarang.getFullYear(), sekarang.getMonth() - i, 1)
    bulan.push({ kunci: `${d.getFullYear()}-${d.getMonth()}`, label: namaBulan(d), kg: 0 })
  }
  for (const b of baris) {
    const d = new Date(b.diproses_at)
    const sasaran = bulan.find((x) => x.kunci === `${d.getFullYear()}-${d.getMonth()}`)
    if (sasaran) sasaran.kg += Number(b.berat_asli)
  }
  bulan.forEach((b) => (b.kg = bulatkan(b.kg)))

  const ini = bulan[5].kg
  const lalu = bulan[4].kg
  return {
    bulan,
    kgIni: ini,
    selisih: bulatkan(ini - lalu),
    namaBulanLalu: bulan[4].label,
    // persen hanya ada kalau bulan lalu punya data (tidak bisa dibagi nol)
    persen: lalu > 0 ? Math.round(((ini - lalu) / lalu) * 100) : null,
    rataRata: bulatkan(bulan.reduce((a, b) => a + b.kg, 0) / bulan.length),
  }
}