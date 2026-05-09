"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, FileSpreadsheet, FileText } from "lucide-react"
import { RevenueReport } from "@/components/reports/revenue-report"
import { CustomerReport } from "@/components/reports/customer-report"
import { HotspotReport } from "@/components/reports/hotspot-report"

export default function LaporanPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [dateRange, setDateRange] = useState({
    from: "2024-01-01",
    to: "2024-12-31"
  })

  const handleExportExcel = () => {
    // Export to Excel logic
    console.log("Exporting to Excel...")
  }

  const handleExportPDF = () => {
    // Export to PDF logic
    console.log("Exporting to PDF...")
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col lg:ml-64">
        <Header
          title="Laporan"
          breadcrumbs={[
            { label: "Dashboard", href: "/" },
            { label: "Laporan" }
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 lg:p-6 space-y-6">
          {/* Top Controls */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                {/* Date Range Picker */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Periode:</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="date"
                      value={dateRange.from}
                      onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                      className="h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <span className="text-muted-foreground">s/d</span>
                    <input
                      type="date"
                      value={dateRange.to}
                      onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                      className="h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>

                {/* Export Buttons */}
                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={handleExportExcel}>
                    <FileSpreadsheet className="h-4 w-4 mr-2" />
                    Export Excel
                  </Button>
                  <Button variant="outline" onClick={handleExportPDF}>
                    <FileText className="h-4 w-4 mr-2" />
                    Export PDF
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Report Tabs */}
          <Tabs defaultValue="pendapatan" className="space-y-4">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="pendapatan">Pendapatan</TabsTrigger>
              <TabsTrigger value="pelanggan">Pelanggan</TabsTrigger>
              <TabsTrigger value="hotspot">Hotspot</TabsTrigger>
            </TabsList>

            <TabsContent value="pendapatan">
              <RevenueReport dateRange={dateRange} />
            </TabsContent>

            <TabsContent value="pelanggan">
              <CustomerReport dateRange={dateRange} />
            </TabsContent>

            <TabsContent value="hotspot">
              <HotspotReport dateRange={dateRange} />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
