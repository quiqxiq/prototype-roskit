"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { HotspotProfile } from "@/app/hotspot/page"

interface HotspotProfileModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  profile: HotspotProfile | null
  onSave: (profile: Omit<HotspotProfile, "id">) => void
}

const durationOptions = [
  { label: "1 Jam", value: "1 Jam", minutes: 60 },
  { label: "3 Jam", value: "3 Jam", minutes: 180 },
  { label: "6 Jam", value: "6 Jam", minutes: 360 },
  { label: "12 Jam", value: "12 Jam", minutes: 720 },
  { label: "1 Hari", value: "1 Hari", minutes: 1440 },
  { label: "3 Hari", value: "3 Hari", minutes: 4320 },
  { label: "7 Hari", value: "7 Hari", minutes: 10080 },
  { label: "14 Hari", value: "14 Hari", minutes: 20160 },
  { label: "30 Hari", value: "30 Hari", minutes: 43200 },
]

export function HotspotProfileModal({ open, onOpenChange, profile, onSave }: HotspotProfileModalProps) {
  const [name, setName] = useState("")
  const [downloadRate, setDownloadRate] = useState("")
  const [uploadRate, setUploadRate] = useState("")
  const [duration, setDuration] = useState("")
  const [price, setPrice] = useState("")
  const [sharedUsers, setSharedUsers] = useState("1")

  useEffect(() => {
    if (profile) {
      setName(profile.name)
      const [down, up] = profile.rateLimit.split("/")
      setDownloadRate(down.replace("M", ""))
      setUploadRate(up.replace("M", ""))
      setDuration(profile.duration)
      setPrice(profile.price.toString())
      setSharedUsers(profile.sharedUsers.toString())
    } else {
      setName("")
      setDownloadRate("")
      setUploadRate("")
      setDuration("")
      setPrice("")
      setSharedUsers("1")
    }
  }, [profile, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const selectedDuration = durationOptions.find(d => d.value === duration)
    onSave({
      name,
      rateLimit: `${downloadRate}M/${uploadRate}M`,
      duration,
      durationMinutes: selectedDuration?.minutes || 60,
      price: parseInt(price),
      sharedUsers: parseInt(sharedUsers),
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {profile ? "Edit Profil Hotspot" : "Tambah Profil Hotspot"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Profil</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: 1 Hari Regular"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="download">Download Rate (Mbps)</Label>
              <Input
                id="download"
                type="number"
                value={downloadRate}
                onChange={(e) => setDownloadRate(e.target.value)}
                placeholder="5"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="upload">Upload Rate (Mbps)</Label>
              <Input
                id="upload"
                type="number"
                value={uploadRate}
                onChange={(e) => setUploadRate(e.target.value)}
                placeholder="5"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Durasi</Label>
            <Select value={duration} onValueChange={setDuration} required>
              <SelectTrigger>
                <SelectValue placeholder="Pilih durasi" />
              </SelectTrigger>
              <SelectContent>
                {durationOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Harga (IDR)</Label>
              <Input
                id="price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="10000"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="shared">Shared Users</Label>
              <Select value={sharedUsers} onValueChange={setSharedUsers}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 User</SelectItem>
                  <SelectItem value="2">2 Users</SelectItem>
                  <SelectItem value="3">3 Users</SelectItem>
                  <SelectItem value="5">5 Users</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button type="submit">
              {profile ? "Simpan Perubahan" : "Tambah Profil"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
