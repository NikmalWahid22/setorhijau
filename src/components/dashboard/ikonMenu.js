import { ClipboardCheck, Circle, History, House, LayoutDashboard, Recycle, Tag, Users, Wallet } from 'lucide-react'

// ikon untuk bottom nav di HP, dicari dari alamat menu
const ikon = {
  '/app': House,
  '/app/setor': Recycle,
  '/app/riwayat': History,
  '/app/tarik': Wallet,
  '/admin': LayoutDashboard,
  '/admin/setoran': ClipboardCheck,
  '/admin/penarikan': Wallet,
  '/admin/harga': Tag,
  '/admin/nasabah': Users,
}

export const ikonUntuk = (to) => ikon[to] ?? Circle