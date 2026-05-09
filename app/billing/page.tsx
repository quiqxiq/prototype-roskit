"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BillsTab } from "@/components/billing/bills-tab"
import { PaymentHistoryTab } from "@/components/billing/payment-history-tab"

export default function BillingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const breadcrumbs = [
    { label: "Dashboard", href: "/" },
    { label: "Billing & Tagihan" },
  ]

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col lg:ml-64">
        <Header
          title="Billing & Tagihan"
          breadcrumbs={breadcrumbs}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 lg:p-6">
          <Tabs defaultValue="tagihan" className="space-y-6">
            <TabsList className="bg-muted/50 p-1">
              <TabsTrigger value="tagihan" className="px-6">
                Tagihan
              </TabsTrigger>
              <TabsTrigger value="riwayat" className="px-6">
                Riwayat Pembayaran
              </TabsTrigger>
            </TabsList>

            <TabsContent value="tagihan">
              <BillsTab />
            </TabsContent>

            <TabsContent value="riwayat">
              <PaymentHistoryTab />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
