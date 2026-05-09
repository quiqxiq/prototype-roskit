"use client"

import { useState, useMemo } from "react"
import { Search, Calendar, FileText, Send, Eye, CheckCircle } from "lucide-react"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { BillDetailModal } from "./bill-detail-modal"
import { ConfirmPaymentModal } from "./confirm-payment-modal"

// Sample bills data
const billsData = [
  {
    id: "INV-2024-001",
    customerId: "PLG-001",
    customerName: "Ahmad Suryadi",
    period: "Januari 2024",
    amount: 150000,
    status: "lunas" as const,
    dueDate: "2024-01-10",
    paidDate: "2024-01-08",
    paymentMethod: "Transfer",
  },
  {
    id: "INV-2024-002",
    customerId: "PLG-002",
    customerName: "Budi Santoso",
    period: "Januari 2024",
    amount: 200000,
    status: "belum_bayar" as const,
    dueDate: "2024-01-15",
    paidDate: null,
    paymentMethod: null,
  },
  {
    id: "INV-2024-003",
    customerId: "PLG-003",
    customerName: "Citra Dewi",
    period: "Januari 2024",
    amount: 350000,
    status: "jatuh_tempo" as const,
    dueDate: "2024-01-05",
    paidDate: null,
    paymentMethod: null,
  },
  {
    id: "INV-2024-004",
    customerId: "PLG-004",
    customerName: "Dedi Kurniawan",
    period: "Januari 2024",
    amount: 150000,
    status: "lunas" as const,
    dueDate: "2024-01-12",
    paidDate: "2024-01-11",
    paymentMethod: "QRIS",
  },
  {
    id: "INV-2024-005",
    customerId: "PLG-005",
    customerName: "Eka Putri",
    period: "Januari 2024",
    amount: 200000,
    status: "belum_bayar" as const,
    dueDate: "2024-01-20",
    paidDate: null,
    paymentMethod: null,
  },
  {
    id: "INV-2024-006",
    customerId: "PLG-006",
    customerName: "Fajar Hidayat",
    period: "Januari 2024",
    amount: 500000,
    status: "lunas" as const,
    dueDate: "2024-01-08",
    paidDate: "2024-01-07",
    paymentMethod: "Xendit",
  },
  {
    id: "INV-2024-007",
    customerId: "PLG-007",
    customerName: "Gita Permata",
    period: "Januari 2024",
    amount: 150000,
    status: "jatuh_tempo" as const,
    dueDate: "2024-01-03",
    paidDate: null,
    paymentMethod: null,
  },
  {
    id: "INV-2024-008",
    customerId: "PLG-008",
    customerName: "Hendra Wijaya",
    period: "Januari 2024",
    amount: 350000,
    status: "belum_bayar" as const,
    dueDate: "2024-01-25",
    paidDate: null,
    paymentMethod: null,
  },
]

const months = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
]

const years = ["2024", "2023", "2022"]

type Bill = typeof billsData[0]

export function BillsTab() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [monthFilter, setMonthFilter] = useState("Januari")
  const [yearFilter, setYearFilter] = useState("2024")
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null)
  const [detailModalOpen, setDetailModalOpen] = useState(false)
  const [confirmModalOpen, setConfirmModalOpen] = useState(false)

  const filteredBills = useMemo(() => {
    return billsData.filter((bill) => {
      const matchesSearch =
        bill.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bill.id.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === "all" || bill.status === statusFilter
      const matchesPeriod = bill.period.includes(monthFilter) && bill.period.includes(yearFilter)
      return matchesSearch && matchesStatus && matchesPeriod
    })
  }, [searchQuery, statusFilter, monthFilter, yearFilter])

  const summary = useMemo(() => {
    const total = filteredBills.reduce((sum, bill) => sum + bill.amount, 0)
    const paid = filteredBills
      .filter((bill) => bill.status === "lunas")
      .reduce((sum, bill) => sum + bill.amount, 0)
    const unpaid = filteredBills
      .filter((bill) => bill.status !== "lunas")
      .reduce((sum, bill) => sum + bill.amount, 0)
    return { total, paid, unpaid }
  }, [filteredBills])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "lunas":
        return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Lunas</Badge>
      case "belum_bayar":
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Belum Bayar</Badge>
      case "jatuh_tempo":
        return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">Jatuh Tempo</Badge>
      default:
        return null
    }
  }

  const handleSendReminder = (bill: Bill) => {
    // In real app, this would send a reminder
    alert(`Reminder terkirim ke ${bill.customerName}`)
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Tagihan</p>
                <p className="text-2xl font-bold text-blue-600">{formatCurrency(summary.total)}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Lunas</p>
                <p className="text-2xl font-bold text-emerald-600">{formatCurrency(summary.paid)}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Belum Bayar</p>
                <p className="text-2xl font-bold text-red-600">{formatCurrency(summary.unpaid)}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Cari nama pelanggan atau no. tagihan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <Select value={monthFilter} onValueChange={setMonthFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Bulan" />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month) => (
                    <SelectItem key={month} value={month}>
                      {month}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={yearFilter} onValueChange={setYearFilter}>
                <SelectTrigger className="w-[100px]">
                  <SelectValue placeholder="Tahun" />
                </SelectTrigger>
                <SelectContent>
                  {years.map((year) => (
                    <SelectItem key={year} value={year}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="lunas">Lunas</SelectItem>
                  <SelectItem value="belum_bayar">Belum Bayar</SelectItem>
                  <SelectItem value="jatuh_tempo">Jatuh Tempo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bills Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>No. Tagihan</TableHead>
                <TableHead>Nama Pelanggan</TableHead>
                <TableHead>Periode</TableHead>
                <TableHead className="text-right">Nominal</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Jatuh Tempo</TableHead>
                <TableHead>Metode Bayar</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBills.map((bill) => (
                <TableRow key={bill.id}>
                  <TableCell className="font-mono text-sm">{bill.id}</TableCell>
                  <TableCell className="font-medium">{bill.customerName}</TableCell>
                  <TableCell>{bill.period}</TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(bill.amount)}
                  </TableCell>
                  <TableCell>{getStatusBadge(bill.status)}</TableCell>
                  <TableCell>{new Date(bill.dueDate).toLocaleDateString("id-ID")}</TableCell>
                  <TableCell>
                    {bill.paymentMethod ? (
                      <Badge variant="outline">{bill.paymentMethod}</Badge>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          Aksi
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {bill.status !== "lunas" && (
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedBill(bill)
                              setConfirmModalOpen(true)
                            }}
                          >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Konfirmasi Bayar
                          </DropdownMenuItem>
                        )}
                        {bill.status !== "lunas" && (
                          <DropdownMenuItem onClick={() => handleSendReminder(bill)}>
                            <Send className="mr-2 h-4 w-4" />
                            Kirim Reminder
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedBill(bill)
                            setDetailModalOpen(true)
                          }}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          Lihat Detail
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {filteredBills.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                    Tidak ada data tagihan ditemukan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Modals */}
      <BillDetailModal
        bill={selectedBill}
        open={detailModalOpen}
        onOpenChange={setDetailModalOpen}
      />

      <ConfirmPaymentModal
        bill={selectedBill}
        open={confirmModalOpen}
        onOpenChange={setConfirmModalOpen}
      />
    </div>
  )
}
