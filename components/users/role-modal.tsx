"use client"

import { useState, useEffect } from "react"
import type { Role } from "@/app/users/page"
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
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { permissionModules } from "./roles-list"

interface RoleModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  role: Role | null
  onSave: (data: { nama: string; description: string; permissions: Record<string, string[]> }) => void
}

export function RoleModal({
  open,
  onOpenChange,
  role,
  onSave,
}: RoleModalProps) {
  const [nama, setNama] = useState("")
  const [description, setDescription] = useState("")
  const [permissions, setPermissions] = useState<Record<string, string[]>>({})

  const isEditing = !!role

  useEffect(() => {
    if (role) {
      setNama(role.nama)
      setDescription(role.description || "")
      setPermissions(
        JSON.parse(JSON.stringify(role.permissions)) as Record<string, string[]>
      )
    } else {
      setNama("")
      setDescription("")
      setPermissions({})
    }
  }, [role, open])

  const togglePermission = (module: string, permission: string) => {
    setPermissions((prev) => {
      const current = prev[module] || []
      const updated = current.includes(permission)
        ? current.filter((p) => p !== permission)
        : [...current, permission]
      return { ...prev, [module]: updated }
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ nama, description, permissions })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Role" : "Tambah Role"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Perbarui informasi role di bawah ini."
              : "Buat role baru dan atur permissions-nya."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <FieldGroup className="gap-4">
            {/* Nama Role */}
            <Field>
              <FieldLabel htmlFor="role-nama">Nama Role</FieldLabel>
              <Input
                id="role-nama"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Masukkan nama role"
                required
              />
            </Field>

            {/* Deskripsi */}
            <Field>
              <FieldLabel htmlFor="role-desc">Deskripsi</FieldLabel>
              <Input
                id="role-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Deskripsi singkat role ini"
              />
            </Field>

            {/* Permissions */}
            <div>
              <p className="mb-3 text-sm font-medium">Permissions</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {permissionModules.map((mod) => (
                  <div
                    key={mod.module}
                    className="rounded-lg border bg-muted/30 p-3"
                  >
                    <p className="mb-2 text-sm font-semibold">{mod.module}</p>
                    <div className="flex flex-col gap-2">
                      {mod.permissions.map((perm) => {
                        const isChecked =
                          permissions[mod.module]?.includes(perm) ?? false
                        return (
                          <label
                            key={perm}
                            className="flex items-center gap-2 text-sm cursor-pointer"
                          >
                            <Checkbox
                              checked={isChecked}
                              onCheckedChange={() =>
                                togglePermission(mod.module, perm)
                              }
                            />
                            {perm}
                          </label>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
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
              {isEditing ? "Simpan Perubahan" : "Tambah Role"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
