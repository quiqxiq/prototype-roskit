"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { StatCard } from "@/components/stat-card"
import { RevenueChart } from "@/components/revenue-chart"
import { CustomerStatusChart } from "@/components/customer-status-chart"
import { RecentBillsTable } from "@/components/recent-bills-table"
import { NewCustomersTable } from "@/components/new-customers-table"
import { Users, Wifi, CreditCard, TrendingUp } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="lg:pl-60 transition-all duration-300">
        <Header breadcrumb={["mikmongo", "Dashboard"]} />

        <main className="p-4 lg:p-6">
          {/* Page Title */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              Selamat datang kembali! Berikut ringkasan bisnis ISP Anda.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
            <StatCard
              title="Total Pelanggan"
              value="274"
              icon={Users}
              trend={{ value: 12.5, isPositive: true }}
              subtitle="dari bulan lalu"
            />
            <StatCard
              title="PPP Active"
              value="234"
              icon={Wifi}
              variant="success"
              subtitle="85.4% dari total"
            />
            <StatCard
              title="Tagihan Belum Dibayar"
              value="42"
              icon={CreditCard}
              variant="warning"
              subtitle="Rp 12.850.000"
            />
            <StatCard
              title="Total Revenue Bulan Ini"
              value="Rp 45,6jt"
              icon={TrendingUp}
              variant="primary"
              trend={{ value: 8.2, isPositive: true }}
              subtitle="dari bulan lalu"
            />
          </div>

          {/* Charts Row */}
          <div className="grid gap-4 lg:grid-cols-3 mb-6">
            <div className="lg:col-span-2">
              <RevenueChart />
            </div>
            <div className="lg:col-span-1">
              <CustomerStatusChart />
            </div>
          </div>

          {/* Tables Row */}
          <div className="grid gap-4 lg:grid-cols-2">
            <RecentBillsTable />
            <NewCustomersTable />
          </div>
        </main>
      </div>
    </div>
  )
}
