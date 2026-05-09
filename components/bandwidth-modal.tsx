"use client"

import { useEffect, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import type { BandwidthProfile } from "@/app/bandwidth/page"

interface BandwidthModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (data: Omit<BandwidthProfile, "id" | "customerCount">) => void
  profile: BandwidthProfile | null
}

interface FormData {
  name: string
  maxDownload: string
  maxUpload: string
  burstDownload: string
  burstUpload: string
  burstThreshold: string
  burstTime: string
  price: string
  priority: string
}

const initialFormData: FormData = {
  name: "",
  maxDownload: "",
  maxUpload: "",
  burstDownload: "",
  burstUpload: "",
  burstThreshold: "80",
  burstTime: "10",
  price: "",
  priority: "6",
}

function parseRate(rate: string): string {
  return rate.replace(/[^0-9]/g, "")
}

export function BandwidthModal({ isOpen, onClose, onSave, profile }: BandwidthModalProps) {
  const [formData, setFormData] = useState<FormData>(initialFormData)

  useEffect(() => {
    if (profile) {
      const [burstDown, burstUp] = profile.burstLimit.split("/")
      setFormData({
        name: profile.name,
        maxDownload: parseRate(profile.downloadRate),
        maxUpload: parseRate(profile.uploadRate),
        burstDownload: parseRate(burstDown),
        burstUpload: parseRate(burstUp),
        burstThreshold: "80",
        burstTime: "10",
        price: profile.price.toString(),
        priority: profile.priority.toString(),
      })
    } else {
      setFormData(initialFormData)
    }
  }, [profile, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    onSave({
      name: formData.name,
      downloadRate: `${formData.maxDownload}M`,
      uploadRate: `${formData.maxUpload}M`,
      burstLimit: `${formData.burstDownload}M/${formData.burstUpload}M`,
      priority: parseInt(formData.priority),
      price: parseInt(formData.price),
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            {profile ? "Edit Profil Bandwidth" : "Tambah Profil Bandwidth"}
          </DialogTitle>
          <DialogDescription>
            {profile
              ? "Ubah konfigurasi profil bandwidth"
              : "Buat profil bandwidth baru untuk pelanggan"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 py-4">
            {/* Profile Name */}
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Nama Profil</FieldLabel>
                <Input
                  id="name"
                  placeholder="Paket Premium 50 Mbps"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </Field>
            </FieldGroup>

            {/* Max Rates */}
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="maxDownload">Max Download (Mbps)</FieldLabel>
                <Input
                  id="maxDownload"
                  type="number"
                  placeholder="50"
                  value={formData.maxDownload}
                  onChange={(e) => setFormData({ ...formData, maxDownload: e.target.value })}
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="maxUpload">Max Upload (Mbps)</FieldLabel>
                <Input
                  id="maxUpload"
                  type="number"
                  placeholder="25"
                  value={formData.maxUpload}
                  onChange={(e) => setFormData({ ...formData, maxUpload: e.target.value })}
                  required
                />
              </Field>
            </div>

            {/* Burst Rates */}
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="burstDownload">Burst Download (Mbps)</FieldLabel>
                <Input
                  id="burstDownload"
                  type="number"
                  placeholder="75"
                  value={formData.burstDownload}
                  onChange={(e) => setFormData({ ...formData, burstDownload: e.target.value })}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="burstUpload">Burst Upload (Mbps)</FieldLabel>
                <Input
                  id="burstUpload"
                  type="number"
                  placeholder="40"
                  value={formData.burstUpload}
                  onChange={(e) => setFormData({ ...formData, burstUpload: e.target.value })}
                />
              </Field>
            </div>

            {/* Burst Settings */}
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="burstThreshold">Burst Threshold (%)</FieldLabel>
                <Input
                  id="burstThreshold"
                  type="number"
                  placeholder="80"
                  min="1"
                  max="100"
                  value={formData.burstThreshold}
                  onChange={(e) => setFormData({ ...formData, burstThreshold: e.target.value })}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="burstTime">Burst Time (detik)</FieldLabel>
                <Input
                  id="burstTime"
                  type="number"
                  placeholder="10"
                  value={formData.burstTime}
                  onChange={(e) => setFormData({ ...formData, burstTime: e.target.value })}
                />
              </Field>
            </div>

            {/* Price and Priority */}
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="price">Harga Bulanan (IDR)</FieldLabel>
                <Input
                  id="price"
                  type="number"
                  placeholder="250000"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="priority">Priority (1-8)</FieldLabel>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData({ ...formData, priority: value })}
                >
                  <SelectTrigger id="priority">
                    <SelectValue placeholder="Pilih priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 - Sangat Tinggi</SelectItem>
                    <SelectItem value="2">2 - Sangat Tinggi</SelectItem>
                    <SelectItem value="3">3 - Tinggi</SelectItem>
                    <SelectItem value="4">4 - Tinggi</SelectItem>
                    <SelectItem value="5">5 - Normal</SelectItem>
                    <SelectItem value="6">6 - Normal</SelectItem>
                    <SelectItem value="7">7 - Rendah</SelectItem>
                    <SelectItem value="8">8 - Rendah</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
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
