"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { UserTable } from "@/components/users/user-table"
import { UserModal } from "@/components/users/user-modal"
import { RolesList } from "@/components/users/roles-list"
import { RoleModal } from "@/components/users/role-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, Shield, Users } from "lucide-react"

export type User = {
  id: string
  nama: string
  email: string
  role: string
  status: "active" | "inactive"
  lastLogin: string
}

export type Role = {
  id: string
  nama: string
  description?: string
  permissions: Record<string, string[]>
}

const mockUsers: User[] = [
  {
    id: "USR-001",
    nama: "Andi Prasetyo",
    email: "andi@mikmongo.id",
    role: "Admin",
    status: "active",
    lastLogin: "2024-05-01T08:30:00",
  },
  {
    id: "USR-002",
    nama: "Budi Hartono",
    email: "budi@mikmongo.id",
    role: "Teknisi",
    status: "active",
    lastLogin: "2024-04-30T14:15:00",
  },
  {
    id: "USR-003",
    nama: "Citra Dewi",
    email: "citra@mikmongo.id",
    role: "Staff Billing",
    status: "active",
    lastLogin: "2024-04-29T09:45:00",
  },
  {
    id: "USR-004",
    nama: "Dedi Kurniawan",
    email: "dedi@mikmongo.id",
    role: "Teknisi",
    status: "inactive",
    lastLogin: "2024-03-15T11:20:00",
  },
  {
    id: "USR-005",
    nama: "Eka Putri",
    email: "eka@mikmongo.id",
    role: "Read-only",
    status: "active",
    lastLogin: "2024-05-01T07:00:00",
  },
]

const mockRoles: Role[] = [
  {
    id: "ROLE-001",
    nama: "Admin",
    description: "Akses penuh ke seluruh sistem",
    permissions: {
      Pelanggan: ["View", "Create", "Edit", "Delete"],
      Billing: ["View", "Approve"],
      MikroTik: ["View", "Connect", "Disconnect"],
      Laporan: ["View", "Export"],
      "Hotspot & Voucher": ["View", "Create", "Delete"],
      "Users & Roles": ["View", "Create", "Edit", "Delete"],
    },
  },
  {
    id: "ROLE-002",
    nama: "Teknisi",
    description: "Akses teknis untuk manajemen jaringan dan perangkat",
    permissions: {
      Pelanggan: ["View"],
      MikroTik: ["View", "Connect", "Disconnect"],
      Laporan: ["View"],
      "Hotspot & Voucher": ["View", "Create"],
    },
  },
  {
    id: "ROLE-003",
    nama: "Staff Billing",
    description: "Akses ke modul billing dan tagihan pelanggan",
    permissions: {
      Pelanggan: ["View"],
      Billing: ["View", "Approve"],
      Laporan: ["View", "Export"],
    },
  },
  {
    id: "ROLE-004",
    nama: "Read-only",
    description: "Hanya dapat melihat data tanpa melakukan perubahan",
    permissions: {
      Pelanggan: ["View"],
      Billing: ["View"],
      MikroTik: ["View"],
      Laporan: ["View"],
      "Hotspot & Voucher": ["View"],
      "Users & Roles": ["View"],
    },
  },
]

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [roles, setRoles] = useState<Role[]>(mockRoles)
  const [searchQuery, setSearchQuery] = useState("")
  const [isUserModalOpen, setIsUserModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)

  const roleNames = roles.map((r) => r.nama)

  // --- Users handlers ---
  const filteredUsers = users.filter((user) => {
    const q = searchQuery.toLowerCase()
    return (
      user.nama.toLowerCase().includes(q) ||
      user.email.toLowerCase().includes(q) ||
      user.role.toLowerCase().includes(q)
    )
  })

  const handleAddUser = () => {
    setEditingUser(null)
    setIsUserModalOpen(true)
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setIsUserModalOpen(true)
  }

  const handleSaveUser = (data: Partial<User> & { password?: string }) => {
    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id ? { ...u, ...data } : u
        )
      )
    } else {
      const newUser: User = {
        id: `USR-${String(users.length + 1).padStart(3, "0")}`,
        nama: data.nama || "",
        email: data.email || "",
        role: data.role || "Read-only",
        status: "active",
        lastLogin: new Date().toISOString(),
      }
      setUsers((prev) => [...prev, newUser])
    }
    setIsUserModalOpen(false)
  }

  const handleDeleteUser = (userId: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId))
  }

  // --- Roles handlers ---
  const handleTogglePermission = (
    roleId: string,
    module: string,
    permission: string
  ) => {
    setRoles((prev) =>
      prev.map((role) => {
        if (role.id !== roleId) return role
        const current = role.permissions[module] || []
        const updated = current.includes(permission)
          ? current.filter((p) => p !== permission)
          : [...current, permission]
        return {
          ...role,
          permissions: { ...role.permissions, [module]: updated },
        }
      })
    )
  }

  const handleAddRole = () => {
    setEditingRole(null)
    setIsRoleModalOpen(true)
  }

  const handleEditRole = (role: Role) => {
    setEditingRole(role)
    setIsRoleModalOpen(true)
  }

  const handleSaveRole = (data: {
    nama: string
    description: string
    permissions: Record<string, string[]>
  }) => {
    if (editingRole) {
      setRoles((prev) =>
        prev.map((r) =>
          r.id === editingRole.id
            ? { ...r, nama: data.nama, description: data.description, permissions: data.permissions }
            : r
        )
      )
    } else {
      const newRole: Role = {
        id: `ROLE-${String(roles.length + 1).padStart(3, "0")}`,
        nama: data.nama,
        description: data.description,
        permissions: data.permissions,
      }
      setRoles((prev) => [...prev, newRole])
    }
    setIsRoleModalOpen(false)
  }

  const handleDeleteRole = (roleId: string) => {
    setRoles((prev) => prev.filter((r) => r.id !== roleId))
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="pl-60">
        <Header
          title="Users & Role Management"
          breadcrumbs={[
            { label: "Dashboard", href: "/" },
            { label: "Users & Roles" },
          ]}
        />
        <main className="p-6">
          <Tabs defaultValue="users" className="w-full">
            <TabsList>
              <TabsTrigger value="users">
                <Users className="mr-1.5 h-4 w-4" />
                Users
              </TabsTrigger>
              <TabsTrigger value="roles">
                <Shield className="mr-1.5 h-4 w-4" />
                Roles & Permissions
              </TabsTrigger>
            </TabsList>

            {/* ===== Users Tab ===== */}
            <TabsContent value="users">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Cari user..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Button onClick={handleAddUser} className="shrink-0">
                  <Plus className="mr-2 h-4 w-4" />
                  Tambah User
                </Button>
              </div>

              <UserTable
                users={filteredUsers}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
              />
            </TabsContent>

            {/* ===== Roles & Permissions Tab ===== */}
            <TabsContent value="roles">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Daftar Role</h3>
                  <p className="text-sm text-muted-foreground">
                    Kelola role dan permissions untuk setiap modul
                  </p>
                </div>
                <Button onClick={handleAddRole} className="shrink-0">
                  <Plus className="mr-2 h-4 w-4" />
                  Tambah Role
                </Button>
              </div>

              <RolesList
                roles={roles}
                onTogglePermission={handleTogglePermission}
                onEditRole={handleEditRole}
                onDeleteRole={handleDeleteRole}
              />
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* User Modal */}
      <UserModal
        open={isUserModalOpen}
        onOpenChange={setIsUserModalOpen}
        user={editingUser}
        onSave={handleSaveUser}
        roles={roleNames}
      />

      {/* Role Modal */}
      <RoleModal
        open={isRoleModalOpen}
        onOpenChange={setIsRoleModalOpen}
        role={editingRole}
        onSave={handleSaveRole}
      />
    </div>
  )
}
