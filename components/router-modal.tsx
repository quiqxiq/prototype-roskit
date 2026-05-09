"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff } from "lucide-react"
import type { Router } from "@/app/mikrotik/page"

interface RouterModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (router: Partial<Router>) => void
  router: Router | null
}

export function RouterModal({ isOpen, onClose, onSave, router }: RouterModalProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    ipAddress: "",
    apiPort: "8728",
    username: "admin",
    password: "",
  })

  useEffect(() => {
    if (router) {
      setFormData({
        name: router.name,
        ipAddress: router.ipAddress,
        apiPort: String(router.apiPort),
        username: router.username,
        password: "",
      })
    } else {
      setFormData({
        name: "",
        ipAddress: "",
        apiPort: "8728",
        username: "admin",
        password: "",
      })
    }
  }, [router, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      name: formData.name,
      ipAddress: formData.ipAddress,
      apiPort: parseInt(formData.apiPort),
      username: formData.username,
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>
            {router ? "Edit Router" : "Tambah Router Baru"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Router</Label>
            <Input
              id="name"
              placeholder="MikroTik RB750Gr3 - Utama"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ipAddress">IP Address</Label>
              <Input
                id="ipAddress"
                placeholder="192.168.1.1"
                value={formData.ipAddress}
                onChange={(e) =>
                  setFormData({ ...formData, ipAddress: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apiPort">API Port</Label>
              <Input
                id="apiPort"
                type="number"
                placeholder="8728"
                value={formData.apiPort}
                onChange={(e) =>
                  setFormData({ ...formData, apiPort: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="username">Username API</Label>
            <Input
              id="username"
              placeholder="admin"
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password API</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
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
            <p className="text-xs text-muted-foreground">
              Password diperlukan untuk koneksi API MikroTik
            </p>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit">
              {router ? "Simpan Perubahan" : "Tambah Router"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
