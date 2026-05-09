"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { CustomerTable } from "@/components/customer-table"
import { CustomerModal } from "@/components/customer-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, Plus } from "lucide-react"

export type Customer = {
  id: string
  nama: string
  noTelp: string
  paket: string
  router: string
  status: "active" | "isolir" | "suspend"
  tanggalDaftar: string
  alamat?: string
  email?: string
  pppUsername?: string
  pppPassword?: string
}

const mockCustomers: Customer[] = [
  {
    id: "PLG-001",
    nama: "Ahmad Wijaya",
    noTelp: "081234567890",
    paket: "Paket 10 Mbps",
    router: "Router Utama - 192.168.1.1",
    status: "active",
    tanggalDaftar: "2024-01-15",
    alamat: "Jl. Merdeka No. 123",
    email: "ahmad@email.com",
    pppUsername: "ahmad_ppp",
  },
  {
    id: "PLG-002",
    nama: "Siti Nurhaliza",
    noTelp: "082345678901",
    paket: "Paket 20 Mbps",
    router: "Router Backup - 192.168.1.2",
    status: "active",
    tanggalDaftar: "2024-02-20",
    alamat: "Jl. Sudirman No. 45",
    email: "siti@email.com",
    pppUsername: "siti_ppp",
  },
  {
    id: "PLG-003",
    nama: "Budi Santoso",
    noTelp: "083456789012",
    paket: "Paket 5 Mbps",
    router: "Router Utama - 192.168.1.1",
    status: "isolir",
    tanggalDaftar: "2023-11-10",
    alamat: "Jl. Ahmad Yani No. 78",
    email: "budi@email.com",
    pppUsername: "budi_ppp",
  },
  {
    id: "PLG-004",
    nama: "Dewi Lestari",
    noTelp: "084567890123",
    paket: "Paket 15 Mbps",
    router: "Router Cadangan - 192.168.1.3",
    status: "suspend",
    tanggalDaftar: "2024-03-05",
    alamat: "Jl. Gatot Subroto No. 90",
    email: "dewi@email.com",
    pppUsername: "dewi_ppp",
  },
  {
    id: "PLG-005",
    nama: "Eko Prasetyo",
    noTelp: "085678901234",
    paket: "Paket 10 Mbps",
    router: "Router Utama - 192.168.1.1",
    status: "active",
    tanggalDaftar: "2024-01-28",
    alamat: "Jl. Diponegoro No. 55",
    email: "eko@email.com",
    pppUsername: "eko_ppp",
  },
  {
    id: "PLG-006",
    nama: "Fitri Handayani",
    noTelp: "086789012345",
    paket: "Paket 25 Mbps",
    router: "Router Backup - 192.168.1.2",
    status: "active",
    tanggalDaftar: "2024-04-12",
    alamat: "Jl. Veteran No. 33",
    email: "fitri@email.com",
    pppUsername: "fitri_ppp",
  },
  {
    id: "PLG-007",
    nama: "Gunawan Salim",
    noTelp: "087890123456",
    paket: "Paket 10 Mbps",
    router: "Router Utama - 192.168.1.1",
    status: "isolir",
    tanggalDaftar: "2023-09-22",
    alamat: "Jl. Pemuda No. 67",
    email: "gunawan@email.com",
    pppUsername: "gunawan_ppp",
  },
  {
    id: "PLG-008",
    nama: "Hana Pertiwi",
    noTelp: "088901234567",
    paket: "Paket 50 Mbps",
    router: "Router Cadangan - 192.168.1.3",
    status: "active",
    tanggalDaftar: "2024-05-01",
    alamat: "Jl. Asia Afrika No. 12",
    email: "hana@email.com",
    pppUsername: "hana_ppp",
  },
]

const routers = [
  "Router Utama - 192.168.1.1",
  "Router Backup - 192.168.1.2",
  "Router Cadangan - 192.168.1.3",
]

export default function PelangganPage() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [routerFilter, setRouterFilter] = useState<string>("all")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.noTelp.includes(searchQuery)
    const matchesStatus =
      statusFilter === "all" || customer.status === statusFilter
    const matchesRouter =
      routerFilter === "all" || customer.router === routerFilter
    return matchesSearch && matchesStatus && matchesRouter
  })

  const handleAddCustomer = () => {
    setEditingCustomer(null)
    setIsModalOpen(true)
  }

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer)
    setIsModalOpen(true)
  }

  const handleSaveCustomer = (customerData: Partial<Customer>) => {
    if (editingCustomer) {
      setCustomers((prev) =>
        prev.map((c) =>
          c.id === editingCustomer.id ? { ...c, ...customerData } : c
        )
      )
    } else {
      const newCustomer: Customer = {
        id: `PLG-${String(customers.length + 1).padStart(3, "0")}`,
        nama: customerData.nama || "",
        noTelp: customerData.noTelp || "",
        paket: customerData.paket || "",
        router: customerData.router || "",
        status: "active",
        tanggalDaftar: new Date().toISOString().split("T")[0],
        alamat: customerData.alamat,
        email: customerData.email,
        pppUsername: customerData.pppUsername,
        pppPassword: customerData.pppPassword,
      }
      setCustomers((prev) => [...prev, newCustomer])
    }
    setIsModalOpen(false)
  }

  const handleIsolir = (customerId: string) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? { ...c, status: c.status === "isolir" ? "active" : "isolir" }
          : c
      )
    )
  }

  const handleDelete = (customerId: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== customerId))
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="pl-60">
        <Header
          title="Manajemen Pelanggan"
          breadcrumbs={[
            { label: "Dashboard", href: "/" },
            { label: "Pelanggan" },
          ]}
        />
        <main className="p-6">
          {/* Filters Bar */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
              {/* Search */}
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Cari pelanggan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Status Filter */}
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="isolir">Isolir</SelectItem>
                  <SelectItem value="suspend">Suspend</SelectItem>
                </SelectContent>
              </Select>

              {/* Router Filter */}
              <Select value={routerFilter} onValueChange={setRouterFilter}>
                <SelectTrigger className="w-full sm:w-56">
                  <SelectValue placeholder="Router" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Router</SelectItem>
                  {routers.map((router) => (
                    <SelectItem key={router} value={router}>
                      {router}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Add Customer Button */}
            <Button onClick={handleAddCustomer} className="shrink-0">
              <Plus className="mr-2 h-4 w-4" />
              Tambah Pelanggan
            </Button>
          </div>

          {/* Customer Table */}
          <CustomerTable
            customers={filteredCustomers}
            onEdit={handleEditCustomer}
            onIsolir={handleIsolir}
            onDelete={handleDelete}
          />
        </main>
      </div>

      {/* Add/Edit Customer Modal */}
      <CustomerModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        customer={editingCustomer}
        onSave={handleSaveCustomer}
        routers={routers}
      />
    </div>
  )
}
