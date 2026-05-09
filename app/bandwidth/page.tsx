"use client"

import { useState } from "react"
import { Plus, RefreshCw } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { BandwidthTable } from "@/components/bandwidth-table"
import { BandwidthModal } from "@/components/bandwidth-modal"
import { SyncRouterModal } from "@/components/sync-router-modal"

export interface BandwidthProfile {
  id: string
  name: string
  downloadRate: string
  uploadRate: string
  burstLimit: string
  priority: number
  price: number
  customerCount: number
}

const initialProfiles: BandwidthProfile[] = [
  {
    id: "PRF001",
    name: "Paket Basic 10 Mbps",
    downloadRate: "10M",
    uploadRate: "5M",
    burstLimit: "15M/8M",
    priority: 8,
    price: 100000,
    customerCount: 45,
  },
  {
    id: "PRF002",
    name: "Paket Standard 20 Mbps",
    downloadRate: "20M",
    uploadRate: "10M",
    burstLimit: "30M/15M",
    priority: 6,
    price: 150000,
    customerCount: 78,
  },
  {
    id: "PRF003",
    name: "Paket Premium 50 Mbps",
    downloadRate: "50M",
    uploadRate: "25M",
    burstLimit: "75M/40M",
    priority: 4,
    price: 250000,
    customerCount: 42,
  },
  {
    id: "PRF004",
    name: "Paket Business 100 Mbps",
    downloadRate: "100M",
    uploadRate: "50M",
    burstLimit: "150M/75M",
    priority: 2,
    price: 500000,
    customerCount: 28,
  },
  {
    id: "PRF005",
    name: "Paket Gaming 30 Mbps",
    downloadRate: "30M",
    uploadRate: "30M",
    burstLimit: "50M/50M",
    priority: 3,
    price: 200000,
    customerCount: 35,
  },
  {
    id: "PRF006",
    name: "Paket Hemat 5 Mbps",
    downloadRate: "5M",
    uploadRate: "2M",
    burstLimit: "8M/4M",
    priority: 8,
    price: 75000,
    customerCount: 46,
  },
]

export default function BandwidthProfilePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profiles, setProfiles] = useState<BandwidthProfile[]>(initialProfiles)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false)
  const [editingProfile, setEditingProfile] = useState<BandwidthProfile | null>(null)

  const handleAddProfile = () => {
    setEditingProfile(null)
    setIsModalOpen(true)
  }

  const handleEditProfile = (profile: BandwidthProfile) => {
    setEditingProfile(profile)
    setIsModalOpen(true)
  }

  const handleDeleteProfile = (profileId: string) => {
    setProfiles(profiles.filter((p) => p.id !== profileId))
  }

  const handleSaveProfile = (profileData: Omit<BandwidthProfile, "id" | "customerCount">) => {
    if (editingProfile) {
      setProfiles(
        profiles.map((p) =>
          p.id === editingProfile.id
            ? { ...p, ...profileData }
            : p
        )
      )
    } else {
      const newProfile: BandwidthProfile = {
        ...profileData,
        id: `PRF${String(profiles.length + 1).padStart(3, "0")}`,
        customerCount: 0,
      }
      setProfiles([...profiles, newProfile])
    }
    setIsModalOpen(false)
  }

  const breadcrumbs = [
    { label: "Dashboard", href: "/" },
    { label: "Bandwidth Profile" },
  ]

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col lg:ml-64">
        <Header
          title="Bandwidth Profile"
          breadcrumbs={breadcrumbs}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 lg:p-6">
          {/* Top Actions */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-muted-foreground">
                Kelola profil bandwidth dan sinkronisasi ke router MikroTik
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => setIsSyncModalOpen(true)}
                className="gap-2"
              >
                <RefreshCw className="h-4 w-4" />
                Sinkronisasi ke MikroTik
              </Button>
              <Button onClick={handleAddProfile} className="gap-2">
                <Plus className="h-4 w-4" />
                Tambah Profil
              </Button>
            </div>
          </div>

          {/* Bandwidth Table */}
          <BandwidthTable
            profiles={profiles}
            onEdit={handleEditProfile}
            onDelete={handleDeleteProfile}
          />
        </main>
      </div>

      {/* Add/Edit Modal */}
      <BandwidthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProfile}
        profile={editingProfile}
      />

      {/* Sync to Router Modal */}
      <SyncRouterModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
      />
    </div>
  )
}
