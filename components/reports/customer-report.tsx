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
import { Users, UserPlus, UserMinus, TrendingDown } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

interface CustomerReportProps {
  dateRange: { from: string; to: string }
}

const customerGrowthData = [
  { month: "Jan", baru: 12, churn: 3, net: 9 },
  { month: "Feb", baru: 18, churn: 2, net: 16 },
  { month: "Mar", baru: 15, churn: 4, net: 11 },
  { month: "Apr", baru: 22, churn: 3, net: 19 },
  { month: "Mei", baru: 19, churn: 5, net: 14 },
  { month: "Jun", baru: 25, churn: 4, net: 21 },
  { month: "Jul", baru: 28, churn: 6, net: 22 },
  { month: "Agu", baru: 24, churn: 3, net: 21 },
  { month: "Sep", baru: 20, churn: 5, net: 15 },
  { month: "Okt", baru: 26, churn: 4, net: 22 },
  { month: "Nov", baru: 30, churn: 3, net: 27 },
  { month: "Des", baru: 35, churn: 5, net: 30 },
]

const topPackagesData = [
  { rank: 1, name: "Paket 20 Mbps", subscribers: 98, percentage: 35.8, revenue: 19600000 },
  { rank: 2, name: "Paket 10 Mbps", subscribers: 72, percentage: 26.3, revenue: 10800000 },
  { rank: 3, name: "Paket 50 Mbps", subscribers: 54, percentage: 19.7, revenue: 16200000 },
  { rank: 4, name: "Paket 30 Mbps", subscribers: 32, percentage: 11.7, revenue: 8000000 },
  { rank: 5, name: "Paket 100 Mbps", subscribers: 18, percentage: 6.5, revenue: 9000000 },
]

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="font-medium text-sm mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value} pelanggan
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function CustomerReport({ dateRange }: CustomerReportProps) {
  const totalNew = customerGrowthData.reduce((sum, item) => sum + item.baru, 0)
  const totalChurn = customerGrowthData.reduce((sum, item) => sum + item.churn, 0)
  const totalNet = customerGrowthData.reduce((sum, item) => sum + item.net, 0)
  const churnRate = ((totalChurn / (totalNew + 274)) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Pelanggan</p>
                <p className="text-xl font-bold">274</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <UserPlus className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pelanggan Baru</p>
                <p className="text-xl font-bold">{totalNew}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500/10 rounded-lg">
                <UserMinus className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pelanggan Churn</p>
                <p className="text-xl font-bold">{totalChurn}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-500/10 rounded-lg">
                <TrendingDown className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Churn Rate</p>
                <p className="text-xl font-bold">{churnRate}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customer Growth Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Pertumbuhan Pelanggan per Bulan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={customerGrowthData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 12 }}
                  className="text-muted-foreground"
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  className="text-muted-foreground"
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="baru" 
                  name="Pelanggan Baru"
                  stroke="hsl(var(--chart-2))" 
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-2))", strokeWidth: 2 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="churn" 
                  name="Churn"
                  stroke="hsl(var(--destructive))" 
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--destructive))", strokeWidth: 2 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="net" 
                  name="Net Growth"
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Top Packages Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Paket Terpopuler</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">Rank</TableHead>
                <TableHead>Nama Paket</TableHead>
                <TableHead className="text-center">Jumlah Pelanggan</TableHead>
                <TableHead className="text-right">Persentase</TableHead>
                <TableHead className="text-right">Kontribusi Revenue</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topPackagesData.map((item) => (
                <TableRow key={item.rank}>
                  <TableCell>
                    <Badge 
                      variant={item.rank <= 3 ? "default" : "outline"}
                      className={
                        item.rank === 1 
                          ? "bg-amber-500 hover:bg-amber-500/80" 
                          : item.rank === 2 
                          ? "bg-slate-400 hover:bg-slate-400/80"
                          : item.rank === 3
                          ? "bg-amber-700 hover:bg-amber-700/80"
                          : ""
                      }
                    >
                      #{item.rank}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell className="text-center">
                    <span className="font-medium">{item.subscribers}</span>
                    <span className="text-muted-foreground text-sm"> pelanggan</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground w-12">
                        {item.percentage}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(item.revenue)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
