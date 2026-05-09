"use client"

import { useState, useEffect } from "react"
import type { User } from "@/app/users/page"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Eye, EyeOff } from "lucide-react"

interface UserModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  user: User | null
  onSave: (data: Partial<User> & { password?: string }) => void
  roles: string[]
}

export function UserModal({
  open,
  onOpenChange,
  user,
  onSave,
  roles,
}: UserModalProps) {
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    password: "",
    role: "",
  })
  const [showPassword, setShowPassword] = useState(false)

  const isEditing = !!user

  useEffect(() => {
    if (user) {
      setFormData({
        nama: user.nama,
        email: user.email,
        password: "",
        role: user.role,
      })
    } else {
      setFormData({
        nama: "",
        email: "",
        password: "",
        role: "",
      })
    }
    setShowPassword(false)
  }, [user, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit User" : "Tambah User"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Perbarui informasi user di bawah ini."
              : "Isi data user baru di bawah ini."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <FieldGroup className="gap-4">
            {/* Nama */}
            <Field>
              <FieldLabel htmlFor="user-nama">Nama</FieldLabel>
              <Input
                id="user-nama"
                value={formData.nama}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, nama: e.target.value }))
                }
                placeholder="Masukkan nama lengkap"
                required
              />
            </Field>

            {/* Email */}
            <Field>
              <FieldLabel htmlFor="user-email">Email</FieldLabel>
              <Input
                id="user-email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="email@example.com"
                required
              />
            </Field>

            {/* Password */}
            <Field>
              <FieldLabel htmlFor="user-password">
                Password{isEditing ? " (kosongkan jika tidak diubah)" : ""}
              </FieldLabel>
              <div className="relative">
                <Input
                  id="user-password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                  placeholder={isEditing ? "••••••••" : "Masukkan password"}
                  required={!isEditing}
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

            {/* Pilih Role */}
            <Field>
              <FieldLabel>Pilih Role</FieldLabel>
              <Select
                value={formData.role}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, role: value }))
                }
                required
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role} value={role}>
                      {role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
              {isEditing ? "Simpan Perubahan" : "Tambah User"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
