const bulatkan = (n) => Math.round(n * 100) / 100

// semua angka di beranda dihitung dari data database, tidak ada yang ditulis tangan
export function hitungBeranda({ setoran, penarikan }) {
  const awalBulan = new Date()
  awalBulan.setDate(1)
  awalBulan.setHours(0, 0, 0, 0)

  const lolos = setoran.filter((s) => s.status === 'terverifikasi')
  const perJenis = {}
  for (const s of lolos) {
    const nama = s.jenis_sampah?.nama ?? 'Lainnya'
    perJenis[nama] = (perJenis[nama] ?? 0) + Number(s.berat_asli)
  }

  const transaksiSetoran = setoran.map((s) => {
    const nama = s.jenis_sampah?.nama ?? 'Sampah'
    const terverifikasi = s.status === 'terverifikasi'
    return {
      kunci: 's' + s.id,
      tipe: 'setor',
      waktu: s.created_at,
      status: s.status,
      judul: `Setor ${nama} ${terverifikasi ? s.berat_asli : s.berat_estimasi} kg`.replace('.', ','),
      // terverifikasi: total asli; menunggu: perkiraan dari harga sekarang; ditolak: tanpa angka
      jumlah: terverifikasi ? s.total : s.status === 'menunggu' ? Math.round(s.berat_estimasi * (s.jenis_sampah?.harga_per_kg ?? 0)) : null,
      tanda: terverifikasi ? '+' : '',
    }
  })
  const transaksiTarik = penarikan.map((p) => ({
    kunci: 'p' + p.id,
    tipe: 'tarik',
    waktu: p.created_at,
    status: p.status,
    judul: `Tarik ${p.metode === 'tunai' ? 'Tunai' : 'Transfer'}`,
    jumlah: p.nominal,
    tanda: p.status === 'disetujui' ? '-' : '',
  }))

  return {
    jumlahTerverifikasi: lolos.length,
    jumlahMenunggu: setoran.filter((s) => s.status === 'menunggu').length,
    kgBulanIni: bulatkan(lolos.filter((s) => new Date(s.diproses_at) >= awalBulan).reduce((a, s) => a + Number(s.berat_asli), 0)),
    komposisi: Object.entries(perJenis)
      .map(([nama, berat]) => ({ nama, berat: bulatkan(berat) }))
      .sort((a, b) => b.berat - a.berat),
    transaksi: [...transaksiSetoran, ...transaksiTarik].sort((a, b) => new Date(b.waktu) - new Date(a.waktu)).slice(0, 4),
  }
}