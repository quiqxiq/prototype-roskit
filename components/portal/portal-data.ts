/* ------------------------------------------------------------------ */
/*  TYPES                                                              */
/* ------------------------------------------------------------------ */

export type Pelanggan = {
  id: string
  nama: string
  noHp: string
  alamat: string
  email: string
  pppUsername: string
  paket: string
  kecepatan: string
  downloadSpeed: string
  uploadSpeed: string
  status: "aktif" | "isolir"
  tanggalMulai: string
  tanggalJatuhTempo: string
}

export type Invoice = {
  id: string
  periode: string
  nominal: number
  jatuhTempo: string
  status: "belum_bayar" | "lunas" | "jatuh_tempo"
  metodeBayar?: string
  tanggalBayar?: string
}

export type PaymentHistory = {
  id: string
  tanggal: string
  nominal: number
  metodeBayar: string
  status: "berhasil" | "pending" | "gagal"
  invoiceId: string
  periode: string
}

export type PackageHistory = {
  paket: string
  kecepatan: string
  mulai: string
  selesai: string
}

/* ------------------------------------------------------------------ */
/*  MOCK DATA                                                          */
/* ------------------------------------------------------------------ */

export const pelanggan: Pelanggan = {
  id: "PLG-001",
  nama: "Ahmad Wijaya",
  noHp: "081234567890",
  alamat: "Jl. Merdeka No. 123, RT 05 / RW 02, Kelurahan Sukamaju",
  email: "ahmad@email.com",
  pppUsername: "ahmad_ppp",
  paket: "Paket Keluarga",
  kecepatan: "25 Mbps",
  downloadSpeed: "25 Mbps",
  uploadSpeed: "10 Mbps",
  status: "aktif",
  tanggalMulai: "2024-01-15",
  tanggalJatuhTempo: "2025-06-15",
}

export const invoices: Invoice[] = [
  {
    id: "INV-2025-06",
    periode: "Juni 2025",
    nominal: 179000,
    jatuhTempo: "2025-06-15",
    status: "belum_bayar",
  },
  {
    id: "INV-2025-05",
    periode: "Mei 2025",
    nominal: 179000,
    jatuhTempo: "2025-05-15",
    status: "jatuh_tempo",
  },
  {
    id: "INV-2025-04",
    periode: "April 2025",
    nominal: 179000,
    jatuhTempo: "2025-04-15",
    status: "lunas",
    metodeBayar: "Transfer BCA",
    tanggalBayar: "2025-04-10",
  },
  {
    id: "INV-2025-03",
    periode: "Maret 2025",
    nominal: 179000,
    jatuhTempo: "2025-03-15",
    status: "lunas",
    metodeBayar: "QRIS",
    tanggalBayar: "2025-03-12",
  },
  {
    id: "INV-2025-02",
    periode: "Februari 2025",
    nominal: 179000,
    jatuhTempo: "2025-02-15",
    status: "lunas",
    metodeBayar: "Transfer BRI",
    tanggalBayar: "2025-02-11",
  },
  {
    id: "INV-2025-01",
    periode: "Januari 2025",
    nominal: 149000,
    jatuhTempo: "2025-01-15",
    status: "lunas",
    metodeBayar: "Transfer Mandiri",
    tanggalBayar: "2025-01-10",
  },
]

export const paymentHistory: PaymentHistory[] = [
  {
    id: "PAY-006",
    tanggal: "2025-04-10",
    nominal: 179000,
    metodeBayar: "Transfer BCA",
    status: "berhasil",
    invoiceId: "INV-2025-04",
    periode: "April 2025",
  },
  {
    id: "PAY-005",
    tanggal: "2025-03-12",
    nominal: 179000,
    metodeBayar: "QRIS",
    status: "berhasil",
    invoiceId: "INV-2025-03",
    periode: "Maret 2025",
  },
  {
    id: "PAY-004",
    tanggal: "2025-02-11",
    nominal: 179000,
    metodeBayar: "Transfer BRI",
    status: "berhasil",
    invoiceId: "INV-2025-02",
    periode: "Februari 2025",
  },
  {
    id: "PAY-003",
    tanggal: "2025-01-10",
    nominal: 149000,
    metodeBayar: "Transfer Mandiri",
    status: "berhasil",
    invoiceId: "INV-2025-01",
    periode: "Januari 2025",
  },
]

export const packageHistory: PackageHistory[] = [
  {
    paket: "Paket Keluarga",
    kecepatan: "25 Mbps",
    mulai: "2024-07-01",
    selesai: "Sekarang",
  },
  {
    paket: "Paket Dasar",
    kecepatan: "10 Mbps",
    mulai: "2024-01-15",
    selesai: "2024-06-30",
  },
]

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */

export function formatRupiah(n: number): string {
  return "Rp " + n.toLocaleString("id-ID")
}

export function formatDate(d: string): string {
  return new Date(d).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export function daysUntil(d: string): number {
  const now = new Date()
  const target = new Date(d)
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
}
