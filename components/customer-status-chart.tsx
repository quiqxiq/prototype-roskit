"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

const statusData = [
  { name: "Active", value: 234, color: "oklch(0.723 0.191 142.495)" },
  { name: "Isolir", value: 28, color: "oklch(0.795 0.184 86.047)" },
  { name: "Expired", value: 12, color: "oklch(0.577 0.245 27.325)" },
]

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: { color: string } }> }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-card p-3 shadow-lg">
        <p className="text-sm font-medium">{payload[0].name}</p>
        <p className="text-lg font-bold" style={{ color: payload[0].payload.color }}>
          {payload[0].value} Pelanggan
        </p>
      </div>
    )
  }
  return null
}

const renderLegend = ({ payload }: { payload?: Array<{ value: string; color: string }> }) => {
  return (
    <ul className="flex flex-col gap-2 mt-4">
      {payload?.map((entry, index) => (
        <li key={`legend-${index}`} className="flex items-center gap-2 text-sm">
          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-muted-foreground">{entry.value}</span>
          <span className="font-medium ml-auto">
            {statusData[index].value}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function CustomerStatusChart() {
  const total = statusData.reduce((acc, curr) => acc + curr.value, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">Status Pelanggan</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="45%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend content={renderLegend} />
              <text
                x="50%"
                y="45%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-foreground"
              >
                <tspan x="50%" dy="-0.5em" className="text-2xl font-bold">{total}</tspan>
                <tspan x="50%" dy="1.5em" className="text-sm fill-muted-foreground">Total</tspan>
              </text>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
