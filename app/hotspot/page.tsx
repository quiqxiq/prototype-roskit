"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { HotspotProfilesTable } from "@/components/hotspot/hotspot-profiles-table"
import { VoucherGenerator } from "@/components/hotspot/voucher-generator"
import { HotspotProfileModal } from "@/components/hotspot/hotspot-profile-modal"

export interface HotspotProfile {
  id: string
  name: string
  rateLimit: string
  duration: string
  durationMinutes: number
  price: number
  sharedUsers: number
}

const initialProfiles: HotspotProfile[] = [
  { id: "HS001", name: "1 Jam Basic", rateLimit: "2M/2M", duration: "1 Jam", durationMinutes: 60, price: 3000, sharedUsers: 1 },
  { id: "HS002", name: "3 Jam Basic", rateLimit: "2M/2M", duration: "3 Jam", durationMinutes: 180, price: 7000, sharedUsers: 1 },
  { id: "HS003", name: "1 Hari Regular", rateLimit: "5M/5M", duration: "1 Hari", durationMinutes: 1440, price: 10000, sharedUsers: 1 },
  { id: "HS004", name: "3 Hari Regular", rateLimit: "5M/5M", duration: "3 Hari", durationMinutes: 4320, price: 25000, sharedUsers: 2 },
  { id: "HS005", name: "7 Hari Premium", rateLimit: "10M/10M", duration: "7 Hari", durationMinutes: 10080, price: 50000, sharedUsers: 2 },
  { id: "HS006", name: "30 Hari Unlimited", rateLimit: "15M/15M", duration: "30 Hari", durationMinutes: 43200, price: 150000, sharedUsers: 3 },
]

export default function HotspotPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profiles, setProfiles] = useState<HotspotProfile[]>(initialProfiles)
  const [profileModalOpen, setProfileModalOpen] = useState(false)
  const [editingProfile, setEditingProfile] = useState<HotspotProfile | null>(null)

  const handleAddProfile = () => {
    setEditingProfile(null)
    setProfileModalOpen(true)
  }

  const handleEditProfile = (profile: HotspotProfile) => {
    setEditingProfile(profile)
    setProfileModalOpen(true)
  }

  const handleSaveProfile = (profile: Omit<HotspotProfile, "id">) => {
    if (editingProfile) {
      setProfiles(profiles.map(p => 
        p.id === editingProfile.id ? { ...profile, id: editingProfile.id } : p
      ))
    } else {
      const newId = `HS${String(profiles.length + 1).padStart(3, "0")}`
      setProfiles([...profiles, { ...profile, id: newId }])
    }
    setProfileModalOpen(false)
  }

  const handleDeleteProfile = (id: string) => {
    setProfiles(profiles.filter(p => p.id !== id))
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col lg:ml-64">
        <Header
          title="Hotspot & Voucher"
          breadcrumbs={[
            { label: "Dashboard", href: "/" },
            { label: "Hotspot & Voucher" }
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />
        
        <main className="flex-1 p-4 lg:p-6 space-y-6">
          {/* Hotspot Profiles Section */}
          <HotspotProfilesTable
            profiles={profiles}
            onAdd={handleAddProfile}
            onEdit={handleEditProfile}
            onDelete={handleDeleteProfile}
          />

          {/* Voucher Generator Section */}
          <VoucherGenerator profiles={profiles} />
        </main>
      </div>

      <HotspotProfileModal
        open={profileModalOpen}
        onOpenChange={setProfileModalOpen}
        profile={editingProfile}
        onSave={handleSaveProfile}
      />
    </div>
  )
}
