"use client"

import { useState, useEffect } from "react"
import type { Customer } from "@/app/pelanggan/page"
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
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Eye, EyeOff } from "lucide-react"

interface CustomerModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  customer: Customer | null
  onSave: (data: Partial<Customer>) => void
  routers: string[]
}

const paketOptions = [
  "Paket 5 Mbps",
  "Paket 10 Mbps",
  "Paket 15 Mbps",
  "Paket 20 Mbps",
  "Paket 25 Mbps",
  "Paket 50 Mbps",
  "Paket 100 Mbps",
]

export function CustomerModal({
  open,
  onOpenChange,
  customer,
  onSave,
  routers,
}: CustomerModalProps) {
  const [formData, setFormData] = useState({
    nama: "",
    noTelp: "",
    alamat: "",
    email: "",
    paket: "",
    router: "",
    pppUsername: "",
    pppPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [autoGeneratePPP, setAutoGeneratePPP] = useState(false)

  const isEditing = !!customer

  useEffect(() => {
    if (customer) {
      setFormData({
        nama: customer.nama,
        noTelp: customer.noTelp,
        alamat: customer.alamat || "",
        email: customer.email || "",
        paket: customer.paket,
        router: customer.router,
        pppUsername: customer.pppUsername || "",
        pppPassword: customer.pppPassword || "",
      })
      setAutoGeneratePPP(false)
    } else {
      setFormData({
        nama: "",
        noTelp: "",
        alamat: "",
        email: "",
        paket: "",
        router: "",
        pppUsername: "",
        pppPassword: "",
      })
      setAutoGeneratePPP(false)
    }
  }, [customer, open])

  useEffect(() => {
    if (autoGeneratePPP && formData.nama) {
      const username = formData.nama
        .toLowerCase()
        .replace(/\s+/g, "_")
        .replace(/[^a-z0-9_]/g, "")
      const password = Math.random().toString(36).slice(-8)
      setFormData((prev) => ({
        ...prev,
        pppUsername: username + "_ppp",
        pppPassword: password,
      }))
    }
  }, [autoGeneratePPP, formData.nama])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Pelanggan" : "Tambah Pelanggan"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Perbarui informasi pelanggan di bawah ini."
              : "Isi data pelanggan baru di bawah ini."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <FieldGroup className="gap-4">
            {/* Nama */}
            <Field>
              <FieldLabel htmlFor="nama">Nama</FieldLabel>
              <Input
                id="nama"
                value={formData.nama}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, nama: e.target.value }))
                }
                placeholder="Masukkan nama pelanggan"
                required
              />
            </Field>

            {/* No HP */}
            <Field>
              <FieldLabel htmlFor="noTelp">No. HP</FieldLabel>
              <Input
                id="noTelp"
                type="tel"
                value={formData.noTelp}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, noTelp: e.target.value }))
                }
                placeholder="08xxxxxxxxxx"
                required
              />
            </Field>

            {/* Alamat */}
            <Field>
              <FieldLabel htmlFor="alamat">Alamat</FieldLabel>
              <Input
                id="alamat"
                value={formData.alamat}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, alamat: e.target.value }))
                }
                placeholder="Alamat lengkap"
              />
            </Field>

            {/* Email */}
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="email@example.com"
              />
            </Field>

            {/* Paket */}
            <Field>
              <FieldLabel>Pilih Paket</FieldLabel>
              <Select
                value={formData.paket}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, paket: value }))
                }
                required
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih paket layanan" />
                </SelectTrigger>
                <SelectContent>
                  {paketOptions.map((paket) => (
                    <SelectItem key={paket} value={paket}>
                      {paket}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            {/* Router */}
            <Field>
              <FieldLabel>Pilih Router MikroTik</FieldLabel>
              <Select
                value={formData.router}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, router: value }))
                }
                required
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih router" />
                </SelectTrigger>
                <SelectContent>
                  {routers.map((router) => (
                    <SelectItem key={router} value={router}>
                      {router}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            {/* Auto Generate PPP Toggle */}
            <div className="flex items-center justify-between rounded-lg border p-3">
              <Label htmlFor="auto-ppp" className="cursor-pointer">
                Generate PPP Secret otomatis
              </Label>
              <Switch
                id="auto-ppp"
                checked={autoGeneratePPP}
                onCheckedChange={setAutoGeneratePPP}
              />
            </div>

            {/* PPP Username */}
            <Field>
              <FieldLabel htmlFor="pppUsername">PPP Username</FieldLabel>
              <Input
                id="pppUsername"
                value={formData.pppUsername}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    pppUsername: e.target.value,
                  }))
                }
                placeholder="username_ppp"
                disabled={autoGeneratePPP}
              />
            </Field>

            {/* PPP Password with eye toggle */}
            <Field>
              <FieldLabel htmlFor="pppPassword">PPP Password</FieldLabel>
              <div className="relative">
                <Input
                  id="pppPassword"
                  type={showPassword ? "text" : "password"}
                  value={formData.pppPassword}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      pppPassword: e.target.value,
                    }))
                  }
                  placeholder="Password PPP"
                  disabled={autoGeneratePPP}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </Field>
          </FieldGroup>

          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Batal
            </Button>
            <Button type="submit">
              {isEditing ? "Simpan Perubahan" : "Tambah Pelanggan"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
