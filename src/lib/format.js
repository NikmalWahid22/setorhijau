export const rupiah = (n) => 'Rp' + Number(n || 0).toLocaleString('id-ID')
export const kg = (n) => Number(n || 0).toLocaleString('id-ID') + ' kg'