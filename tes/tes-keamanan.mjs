// Tes keamanan SetorHijau (pendaftaran, login, hak akses). Jalankan dari folder project:
//   node tes/tes-keamanan.mjs
// Hanya ~20 permintaan, jadi bukan stres-tes. Kunci dan token TIDAK pernah dicetak.
import { readFileSync } from 'node:fs'

const env = Object.fromEntries(
  readFileSync('.env', 'utf8').split(/\r?\n/).filter((l) => l.includes('=') && !l.startsWith('#'))
    .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]),
)
const URL = env.VITE_SUPABASE_URL
const KEY = env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY
if (!URL || !KEY) { console.log('GAGAL: .env belum berisi URL dan kunci Supabase'); process.exit(1) }

const hasil = []
const cek = (nama, lolos, info = '') => {
  hasil.push(lolos)
  console.log(`${lolos ? 'LOLOS' : 'GAGAL'}  ${nama}${info ? '  -> ' + info : ''}`)
}
async function minta(path, { token, method = 'GET', body } = {}) {
  const res = await fetch(URL + path, {
    method,
    headers: {
      apikey: KEY,
      Authorization: 'Bearer ' + (token || KEY),
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  let data = null
  try { data = await res.json() } catch {}
  return { status: res.status, data }
}
const ditolak = (r) => r.status >= 400 || (Array.isArray(r.data) && r.data.length === 0)

const email = `tes.keamanan.${Date.now()}@example.com`
const sandi = 'SandiTes12345'

console.log('--- Pendaftaran ---')
const lemah = await minta('/auth/v1/signup', { method: 'POST', body: { email: `lemah.${Date.now()}@example.com`, password: '123' } })
cek('Kata sandi lemah ("123") ditolak', lemah.status >= 400, 'status ' + lemah.status)

const daftar = await minta('/auth/v1/signup', {
  method: 'POST',
  body: { email, password: sandi, data: { nama: 'Tes Keamanan', role: 'admin' } },
})
const token = daftar.data?.access_token
const uid = daftar.data?.user?.id
if (!token) {
  console.log('Tidak dapat sesi. Kemungkinan "Confirm email" masih aktif di Supabase. Matikan dulu, lalu ulangi.')
  process.exit(1)
}
const profil = await minta(`/rest/v1/profiles?id=eq.${uid}&select=role,nama`, { token })
cek('Daftar dengan role "admin" di data tambahan tetap jadi nasabah', profil.data?.[0]?.role === 'nasabah', 'role=' + profil.data?.[0]?.role)

console.log('--- Login ---')
const salahSandi = await minta('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password: 'salah-salah' } })
const tidakAda = await minta('/auth/v1/token?grant_type=password', { method: 'POST', body: { email: `tidak.ada.${Date.now()}@example.com`, password: 'salah-salah' } })
cek('Sandi salah ditolak', salahSandi.status === 400, 'status ' + salahSandi.status)
const pesan = (r) => r.data?.msg || r.data?.error_description || r.data?.message
cek('Pesan sama untuk email terdaftar dan tidak terdaftar (tidak membocorkan akun)', pesan(salahSandi) === pesan(tidakAda), pesan(salahSandi))

console.log('--- Akses tanpa login (anon) ---')
for (const t of ['profiles', 'setoran', 'penarikan', 'saldo_nasabah']) {
  const r = await minta(`/rest/v1/${t}?select=*`)
  cek(`Anon tidak bisa membaca ${t}`, ditolak(r), 'status ' + r.status)
}
const harga = await minta('/rest/v1/jenis_sampah?select=nama,harga_per_kg')
cek('Anon boleh membaca daftar harga (memang publik)', harga.status === 200 && harga.data.length > 0, harga.data?.length + ' jenis')
const stat = await minta('/rest/v1/rpc/statistik_publik', { method: 'POST', body: {} })
cek('Statistik publik tidak membuka nama orang', stat.status === 200 && !JSON.stringify(stat.data).toLowerCase().includes('nama'), 'status ' + stat.status)

console.log('--- Akses sebagai nasabah biasa ---')
const naik = await minta(`/rest/v1/profiles?id=eq.${uid}`, { token, method: 'PATCH', body: { role: 'admin' } })
const lagi = await minta(`/rest/v1/profiles?id=eq.${uid}&select=role`, { token })
cek('Nasabah tidak bisa mengubah role sendiri jadi admin', lagi.data?.[0]?.role === 'nasabah', 'PATCH status ' + naik.status)

const semua = await minta('/rest/v1/profiles?select=id', { token })
cek('Nasabah hanya melihat profil sendiri', Array.isArray(semua.data) && semua.data.length === 1, (semua.data?.length ?? '?') + ' baris')

const curang = await minta('/rest/v1/setoran', { token, method: 'POST', body: { jenis_id: 1, berat_estimasi: 1, status: 'terverifikasi', total: 999999 } })
cek('Nasabah tidak bisa membuat setoran langsung berstatus terverifikasi', curang.status >= 400, 'status ' + curang.status)

const tarikLangsung = await minta('/rest/v1/penarikan', { token, method: 'POST', body: { nasabah_id: uid, nominal: 20000, metode: 'tunai' } })
cek('Nasabah tidak bisa menambah penarikan lewat tabel langsung', tarikLangsung.status >= 400, 'status ' + tarikLangsung.status)

const tarikKosong = await minta('/rest/v1/rpc/ajukan_penarikan', { token, method: 'POST', body: { p_nominal: 20000, p_metode: 'tunai', p_info: null } })
cek('Tarik saldo ditolak saat saldo 0', tarikKosong.status >= 400, 'status ' + tarikKosong.status)

const verif = await minta('/rest/v1/rpc/verifikasi_setoran', { token, method: 'POST', body: { p_id: 1, p_setuju: true, p_berat: 1 } })
cek('Nasabah tidak bisa memverifikasi setoran', verif.status >= 400, 'status ' + verif.status)
const proses = await minta('/rest/v1/rpc/proses_penarikan', { token, method: 'POST', body: { p_id: 1, p_setuju: true } })
cek('Nasabah tidak bisa menyetujui penarikan', proses.status >= 400, 'status ' + proses.status)

const harga2 = await minta('/rest/v1/jenis_sampah?id=eq.1', { token, method: 'PATCH', body: { harga_per_kg: 1 } })
cek('Nasabah tidak bisa mengubah harga sampah', ditolak(harga2), 'status ' + harga2.status)

console.log('--- Validasi data (perlu 07-validasi-profil.sql sudah dijalankan) ---')
const panjang = await minta(`/rest/v1/profiles?id=eq.${uid}`, { token, method: 'PATCH', body: { nama: 'x'.repeat(300) } })
cek('Nama 300 karakter ditolak server', panjang.status >= 400, 'status ' + panjang.status)
const kosong = await minta(`/rest/v1/profiles?id=eq.${uid}`, { token, method: 'PATCH', body: { nama: '   ' } })
cek('Nama kosong ditolak server', kosong.status >= 400, 'status ' + kosong.status)
const negatif = await minta('/rest/v1/setoran', { token, method: 'POST', body: { jenis_id: 1, berat_estimasi: -5 } })
cek('Berat setoran negatif ditolak server', negatif.status >= 400, 'status ' + negatif.status)

const gagal = hasil.filter((x) => !x).length
console.log(`\n${hasil.length - gagal} lolos, ${gagal} gagal.`)
console.log(`Akun tes dibuat: ${email}  (hapus di Supabase > Authentication > Users)`)
process.exit(gagal ? 1 : 0)