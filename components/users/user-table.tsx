"use client"

import type { User } from "@/app/users/page"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Pencil, Trash2, ShieldCheck } from "lucide-react"

interface UserTableProps {
  users: User[]
  onEdit: (user: User) => void
  onDelete: (userId: string) => void
}

const roleConfig: Record<string, { className: string }> = {
  Admin: {
    className: "bg-violet-500/15 text-violet-600 hover:bg-violet-500/20 border-violet-500/30",
  },
  Teknisi: {
    className: "bg-blue-500/15 text-blue-600 hover:bg-blue-500/20 border-blue-500/30",
  },
  "Staff Billing": {
    className: "bg-amber-500/15 text-amber-600 hover:bg-amber-500/20 border-amber-500/30",
  },
  "Read-only": {
    className: "bg-slate-500/15 text-slate-600 hover:bg-slate-500/20 border-slate-500/30",
  },
}

const statusConfig = {
  active: {
    label: "Aktif",
    className: "bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/20 border-emerald-500/30",
  },
  inactive: {
    label: "Nonaktif",
    className: "bg-red-500/15 text-red-600 hover:bg-red-500/20 border-red-500/30",
  },
}

export function UserTable({ users, onEdit, onDelete }: UserTableProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="rounded-xl border bg-card shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Nama</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Last Login</TableHead>
            <TableHead className="w-20 text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-32 text-center">
                <p className="text-muted-foreground">Tidak ada data user</p>
              </TableCell>
            </TableRow>
          ) : (
            users.map((user) => {
              const status = statusConfig[user.status]
              const role = roleConfig[user.role] || roleConfig["Read-only"]
              return (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.nama}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={role.className}>
                      <ShieldCheck className="mr-1 h-3 w-3" />
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={status.className}>
                      {status.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(user.lastLogin)}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Buka menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEdit(user)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => onDelete(user.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}
