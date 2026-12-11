import { useEffect, useState } from 'react'

// mencari bagian halaman yang sedang dilihat, untuk menyorot menu
export default function useBagianAktif(daftarId) {
  const [aktif, setAktif] = useState('')

  useEffect(() => {
    function cek() {
      let hasil = ''
      for (const id of daftarId) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) hasil = id
      }
      const mentokBawah = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      if (mentokBawah && window.scrollY > 0) hasil = daftarId[daftarId.length - 1]
      setAktif(hasil)
    }
    cek()
    window.addEventListener('scroll', cek, { passive: true })
    return () => window.removeEventListener('scroll', cek)
  }, [daftarId])

  return aktif
}