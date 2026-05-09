"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Ticket, Wallet, TrendingUp, ShoppingCart } from "lucide-react"

interface HotspotReportProps {
  dateRange: { from: string; to: string }
}

const voucherSalesData = [
  { date: "2024-12-01", voucher1h: 45, voucher3h: 32, voucher1d: 28, voucher7d: 12, total: 117, revenue: 1755000 },
  { date: "2024-12-02", voucher1h: 52, voucher3h: 38, voucher1d: 25, voucher7d: 8, total: 123, revenue: 1680000 },
  { date: "2024-12-03", voucher1h: 38, voucher3h: 29, voucher1d: 31, voucher7d: 15, total: 113, revenue: 1890000 },
  { date: "2024-12-04", voucher1h: 61, voucher3h: 42, voucher1d: 22, voucher7d: 10, total: 135, revenue: 1720000 },
  { date: "2024-12-05", voucher1h: 48, voucher3h: 35, voucher1d: 27, voucher7d: 14, total: 124, revenue: 1845000 },
  { date: "2024-12-06", voucher1h: 72, voucher3h: 51, voucher1d: 35, voucher7d: 18, total: 176, revenue: 2380000 },
  { date: "2024-12-07", voucher1h: 85, voucher3h: 58, voucher1d: 42, voucher7d: 22, total: 207, revenue: 2890000 },
]

const voucherTypeSummary = [
  { type: "Voucher 1 Jam", price: 5000, sold: 401, revenue: 2005000, color: "bg-blue-500" },
  { type: "Voucher 3 Jam", price: 10000, sold: 285, revenue: 2850000, color: "bg-green-500" },
  { type: "Voucher 1 Hari", price: 25000, sold: 210, revenue: 5250000, color: "bg-amber-500" },
  { type: "Voucher 7 Hari", price: 75000, sold: 99, revenue: 7425000, color: "bg-purple-500" },
]

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export function HotspotReport({ dateRange }: HotspotReportProps) {
  const totalVouchers = voucherSalesData.reduce((sum, item) => sum + item.total, 0)
  const totalRevenue = voucherSalesData.reduce((sum, item) => sum + item.revenue, 0)
  const avgDaily = Math.round(totalVouchers / voucherSalesData.length)
  const avgRevenue = Math.round(totalRevenue / voucherSalesData.length)

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Ticket className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Voucher Terjual</p>
                <p className="text-xl font-bold">{totalVouchers.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <Wallet className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-xl font-bold">{formatCurrency(totalRevenue)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <ShoppingCart className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rata-rata Harian</p>
                <p className="text-xl font-bold">{avgDaily} voucher</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-500/10 rounded-lg">
                <TrendingUp className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Revenue/Hari</p>
                <p className="text-xl font-bold">{formatCurrency(avgRevenue)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Voucher Type Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Ringkasan per Jenis Voucher</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {voucherTypeSummary.map((item) => (
              <div 
                key={item.type}
                className="p-4 rounded-lg border border-border bg-card hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="font-medium text-sm">{item.type}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Harga</span>
                    <span className="font-medium">{formatCurrency(item.price)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Terjual</span>
                    <span className="font-medium">{item.sold} voucher</span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-border">
                    <span className="text-muted-foreground">Revenue</span>
                    <span className="font-bold text-primary">{formatCurrency(item.revenue)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Daily Sales Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Penjualan Voucher Harian</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tanggal</TableHead>
                <TableHead className="text-center">
                  <div className="flex flex-col items-center">
                    <span>1 Jam</span>
                    <Badge variant="outline" className="text-xs mt-1 bg-blue-500/10 text-blue-600 border-blue-200">Rp 5.000</Badge>
                  </div>
                </TableHead>
                <TableHead className="text-center">
                  <div className="flex flex-col items-center">
                    <span>3 Jam</span>
                    <Badge variant="outline" className="text-xs mt-1 bg-green-500/10 text-green-600 border-green-200">Rp 10.000</Badge>
                  </div>
                </TableHead>
                <TableHead className="text-center">
                  <div className="flex flex-col items-center">
                    <span>1 Hari</span>
                    <Badge variant="outline" className="text-xs mt-1 bg-amber-500/10 text-amber-600 border-amber-200">Rp 25.000</Badge>
                  </div>
                </TableHead>
                <TableHead className="text-center">
                  <div className="flex flex-col items-center">
                    <span>7 Hari</span>
                    <Badge variant="outline" className="text-xs mt-1 bg-purple-500/10 text-purple-600 border-purple-200">Rp 75.000</Badge>
                  </div>
                </TableHead>
                <TableHead className="text-center">Total</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {voucherSalesData.map((item) => (
                <TableRow key={item.date}>
                  <TableCell className="font-medium">{formatDate(item.date)}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-blue-200">
                      {item.voucher1h}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-200">
                      {item.voucher3h}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-amber-200">
                      {item.voucher1d}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline" className="bg-purple-500/10 text-purple-600 border-purple-200">
                      {item.voucher7d}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="font-bold">{item.total}</span>
                  </TableCell>
                  <TableCell className="text-right font-medium text-primary">
                    {formatCurrency(item.revenue)}
                  </TableCell>
                </TableRow>
              ))}
              {/* Total Row */}
              <TableRow className="bg-muted/50 font-bold">
                <TableCell>TOTAL</TableCell>
                <TableCell className="text-center">
                  {voucherSalesData.reduce((sum, item) => sum + item.voucher1h, 0)}
                </TableCell>
                <TableCell className="text-center">
                  {voucherSalesData.reduce((sum, item) => sum + item.voucher3h, 0)}
                </TableCell>
                <TableCell className="text-center">
                  {voucherSalesData.reduce((sum, item) => sum + item.voucher1d, 0)}
                </TableCell>
                <TableCell className="text-center">
                  {voucherSalesData.reduce((sum, item) => sum + item.voucher7d, 0)}
                </TableCell>
                <TableCell className="text-center">{totalVouchers}</TableCell>
                <TableCell className="text-right text-primary">
                  {formatCurrency(totalRevenue)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
