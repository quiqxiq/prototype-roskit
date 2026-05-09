"use client"

import type { Role } from "@/app/users/page"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Pencil, Trash2, Shield } from "lucide-react"

export const permissionModules = [
  {
    module: "Pelanggan",
    permissions: ["View", "Create", "Edit", "Delete"],
  },
  {
    module: "Billing",
    permissions: ["View", "Approve"],
  },
  {
    module: "MikroTik",
    permissions: ["View", "Connect", "Disconnect"],
  },
  {
    module: "Laporan",
    permissions: ["View", "Export"],
  },
  {
    module: "Hotspot & Voucher",
    permissions: ["View", "Create", "Delete"],
  },
  {
    module: "Users & Roles",
    permissions: ["View", "Create", "Edit", "Delete"],
  },
]

interface RolesListProps {
  roles: Role[]
  onTogglePermission: (roleId: string, module: string, permission: string) => void
  onEditRole: (role: Role) => void
  onDeleteRole: (roleId: string) => void
}

const roleColorMap: Record<string, string> = {
  Admin: "bg-violet-500/15 text-violet-600 border-violet-500/30",
  Teknisi: "bg-blue-500/15 text-blue-600 border-blue-500/30",
  "Staff Billing": "bg-amber-500/15 text-amber-600 border-amber-500/30",
  "Read-only": "bg-slate-500/15 text-slate-600 border-slate-500/30",
}

export function RolesList({
  roles,
  onTogglePermission,
  onEditRole,
  onDeleteRole,
}: RolesListProps) {
  return (
    <div className="rounded-xl border bg-card shadow-sm">
      <Accordion type="multiple" className="w-full">
        {roles.map((role) => {
          const totalPermissions = permissionModules.reduce(
            (sum, m) => sum + m.permissions.length,
            0
          )
          const activePermissions = Object.values(role.permissions).reduce(
            (sum, perms) => sum + perms.length,
            0
          )
          const colorClass = roleColorMap[role.nama] || "bg-primary/10 text-primary border-primary/30"

          return (
            <AccordionItem key={role.id} value={role.id} className="px-4">
              <AccordionTrigger className="hover:no-underline">
                <div className="flex flex-1 items-center gap-3">
                  <Shield className="h-4 w-4 text-muted-foreground" />
                  <div className="flex flex-col items-start gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{role.nama}</span>
                      <Badge variant="outline" className={colorClass}>
                        {activePermissions}/{totalPermissions} permissions
                      </Badge>
                    </div>
                    {role.description && (
                      <span className="text-xs text-muted-foreground">
                        {role.description}
                      </span>
                    )}
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 mr-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onEditRole(role)}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit Role
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => onDeleteRole(role.id)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Hapus Role
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {permissionModules.map((mod) => (
                    <div
                      key={mod.module}
                      className="rounded-lg border bg-muted/30 p-3"
                    >
                      <p className="mb-2 text-sm font-semibold">{mod.module}</p>
                      <div className="flex flex-col gap-2">
                        {mod.permissions.map((perm) => {
                          const isChecked =
                            role.permissions[mod.module]?.includes(perm) ?? false
                          return (
                            <label
                              key={perm}
                              className="flex items-center gap-2 text-sm cursor-pointer"
                            >
                              <Checkbox
                                checked={isChecked}
                                onCheckedChange={() =>
                                  onTogglePermission(role.id, mod.module, perm)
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
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>
    </div>
  )
}
