"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const revenueData = [
  { month: "Jan", revenue: 28500000 },
  { month: "Feb", revenue: 31200000 },
  { month: "Mar", revenue: 29800000 },
  { month: "Apr", revenue: 33400000 },
  { month: "Mei", revenue: 35100000 },
  { month: "Jun", revenue: 34200000 },
  { month: "Jul", revenue: 36800000 },
  { month: "Ags", revenue: 38500000 },
  { month: "Sep", revenue: 37200000 },
  { month: "Okt", revenue: 39800000 },
  { month: "Nov", revenue: 41200000 },
  { month: "Des", revenue: 45600000 },
]

const formatCurrency = (value: number) => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}jt`
  }
  return `${(value / 1000).toFixed(0)}rb`
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-card p-3 shadow-lg">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-lg font-bold text-primary">
          Rp {payload[0].value.toLocaleString("id-ID")}
        </p>
      </div>
    )
  }
  return null
}

export function RevenueChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Revenue 12 Bulan Terakhir
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={revenueData}
              margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                className="text-muted-foreground"
              />
              <YAxis
                tickFormatter={formatCurrency}
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                className="text-muted-foreground"
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="oklch(0.623 0.214 259.815)"
                strokeWidth={2.5}
                dot={{ fill: "oklch(0.623 0.214 259.815)", strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6, fill: "oklch(0.623 0.214 259.815)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
