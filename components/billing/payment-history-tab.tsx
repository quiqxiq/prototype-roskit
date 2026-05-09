"use client"

import { useState, useMemo } from "react"
import { Search, Download, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// Sample payment history data
const paymentHistoryData = [
  {
    id: "PAY-2024-001",
    invoiceId: "INV-2024-001",
    customerName: "Ahmad Suryadi",
    amount: 150000,
    paymentDate: "2024-01-08",
    paymentMethod: "transfer" as const,
    bankName: "BCA",
    reference: "TRF001234567",
  },
  {
    id: "PAY-2024-002",
    invoiceId: "INV-2024-004",
    customerName: "Dedi Kurniawan",
    amount: 150000,
    paymentDate: "2024-01-11",
    paymentMethod: "qris" as const,
    bankName: null,
    reference: "QRIS98765432",
  },
  {
    id: "PAY-2024-003",
    invoiceId: "INV-2024-006",
    customerName: "Fajar Hidayat",
    amount: 500000,
    paymentDate: "2024-01-07",
    paymentMethod: "xendit" as const,
    bankName: null,
    reference: "XND00112233",
  },
  {
    id: "PAY-2024-004",
    invoiceId: "INV-2023-089",
    customerName: "Irfan Maulana",
    amount: 200000,
    paymentDate: "2023-12-28",
    paymentMethod: "cash" as const,
    bankName: null,
    reference: "CASH-DES-089",
  },
  {
    id: "PAY-2024-005",
    invoiceId: "INV-2023-092",
    customerName: "Joko Widodo",
    amount: 350000,
    paymentDate: "2023-12-30",
    paymentMethod: "transfer" as const,
    bankName: "Mandiri",
    reference: "TRF009876543",
  },
  {
    id: "PAY-2024-006",
    invoiceId: "INV-2024-010",
    customerName: "Kevin Pratama",
    amount: 150000,
    paymentDate: "2024-01-15",
    paymentMethod: "qris" as const,
    bankName: null,
    reference: "QRIS11223344",
  },
  {
    id: "PAY-2024-007",
    invoiceId: "INV-2024-012",
    customerName: "Lisa Andriani",
    amount: 200000,
    paymentDate: "2024-01-16",
    paymentMethod: "xendit" as const,
    bankName: null,
    reference: "XND44556677",
  },
  {
    id: "PAY-2024-008",
    invoiceId: "INV-2024-015",
    customerName: "Maya Sari",
    amount: 500000,
    paymentDate: "2024-01-18",
    paymentMethod: "transfer" as const,
    bankName: "BNI",
    reference: "TRF554433221",
  },
]

const months = [
  { value: "all", label: "Semua Bulan" },
  { value: "01", label: "Januari" },
  { value: "02", label: "Februari" },
  { value: "03", label: "Maret" },
  { value: "04", label: "April" },
  { value: "05", label: "Mei" },
  { value: "06", label: "Juni" },
  { value: "07", label: "Juli" },
  { value: "08", label: "Agustus" },
  { value: "09", label: "September" },
  { value: "10", label: "Oktober" },
  { value: "11", label: "November" },
  { value: "12", label: "Desember" },
]

export function PaymentHistoryTab() {
  const [searchQuery, setSearchQuery] = useState("")
  const [methodFilter, setMethodFilter] = useState("all")
  const [monthFilter, setMonthFilter] = useState("all")

  const filteredPayments = useMemo(() => {
    return paymentHistoryData.filter((payment) => {
      const matchesSearch =
        payment.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        payment.invoiceId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        payment.reference.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesMethod = methodFilter === "all" || payment.paymentMethod === methodFilter
      const paymentMonth = payment.paymentDate.split("-")[1]
      const matchesMonth = monthFilter === "all" || paymentMonth === monthFilter
      return matchesSearch && matchesMethod && matchesMonth
    })
  }, [searchQuery, methodFilter, monthFilter])

  const totalAmount = useMemo(() => {
    return filteredPayments.reduce((sum, payment) => sum + payment.amount, 0)
  }, [filteredPayments])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const getMethodBadge = (method: string) => {
    switch (method) {
      case "transfer":
        return (
          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
            <ArrowUpRight className="mr-1 h-3 w-3" />
            Transfer
          </Badge>
        )
      case "xendit":
        return (
          <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">
            <ArrowDownRight className="mr-1 h-3 w-3" />
            Xendit
          </Badge>
        )
      case "cash":
        return (
          <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
            Cash
          </Badge>
        )
      case "qris":
        return (
          <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">
            QRIS
          </Badge>
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full lg:w-auto">
              <div className="relative flex-1 sm:max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari pembayaran..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              <Select value={monthFilter} onValueChange={setMonthFilter}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Bulan" />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month) => (
                    <SelectItem key={month.value} value={month.value}>
                      {month.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={methodFilter} onValueChange={setMethodFilter}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Metode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Metode</SelectItem>
                  <SelectItem value="transfer">Transfer Bank</SelectItem>
                  <SelectItem value="xendit">Xendit</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="qris">QRIS</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button variant="outline" className="w-full sm:w-auto">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <div className="flex items-center justify-between px-1">
        <p className="text-sm text-muted-foreground">
          Menampilkan {filteredPayments.length} transaksi
        </p>
        <p className="text-sm font-medium">
          Total: <span className="text-emerald-600">{formatCurrency(totalAmount)}</span>
        </p>
      </div>

      {/* Payment History Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>ID Pembayaran</TableHead>
                <TableHead>No. Tagihan</TableHead>
                <TableHead>Nama Pelanggan</TableHead>
                <TableHead className="text-right">Nominal</TableHead>
                <TableHead>Tanggal Bayar</TableHead>
                <TableHead>Metode</TableHead>
                <TableHead>Bank/Referensi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-mono text-sm">{payment.id}</TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground">
                    {payment.invoiceId}
                  </TableCell>
                  <TableCell className="font-medium">{payment.customerName}</TableCell>
                  <TableCell className="text-right font-medium text-emerald-600">
                    {formatCurrency(payment.amount)}
                  </TableCell>
                  <TableCell>
                    {new Date(payment.paymentDate).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell>{getMethodBadge(payment.paymentMethod)}</TableCell>
                  <TableCell className="text-sm">
                    {payment.bankName && (
                      <span className="text-muted-foreground">{payment.bankName} - </span>
                    )}
                    <span className="font-mono text-xs">{payment.reference}</span>
                  </TableCell>
                </TableRow>
              ))}
              {filteredPayments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                    Tidak ada data pembayaran ditemukan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
