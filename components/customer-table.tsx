"use client"

import type { Customer } from "@/app/pelanggan/page"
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
import { MoreHorizontal, Pencil, Router, Ban, Trash2 } from "lucide-react"

interface CustomerTableProps {
  customers: Customer[]
  onEdit: (customer: Customer) => void
  onIsolir: (customerId: string) => void
  onDelete: (customerId: string) => void
}

const statusConfig = {
  active: {
    label: "Active",
    variant: "default" as const,
    className: "bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/20 border-emerald-500/30",
  },
  isolir: {
    label: "Isolir",
    variant: "destructive" as const,
    className: "bg-red-500/15 text-red-600 hover:bg-red-500/20 border-red-500/30",
  },
  suspend: {
    label: "Suspend",
    variant: "secondary" as const,
    className: "bg-amber-500/15 text-amber-600 hover:bg-amber-500/20 border-amber-500/30",
  },
}

export function CustomerTable({
  customers,
  onEdit,
  onIsolir,
  onDelete,
}: CustomerTableProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  return (
    <div className="rounded-xl border bg-card shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-24">ID</TableHead>
            <TableHead>Nama Pelanggan</TableHead>
            <TableHead>No. Telp</TableHead>
            <TableHead>Paket/Layanan</TableHead>
            <TableHead>Router MikroTik</TableHead>
            <TableHead className="w-24">Status</TableHead>
            <TableHead>Tanggal Daftar</TableHead>
            <TableHead className="w-20 text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-32 text-center">
                <p className="text-muted-foreground">Tidak ada data pelanggan</p>
              </TableCell>
            </TableRow>
          ) : (
            customers.map((customer) => {
              const status = statusConfig[customer.status]
              return (
                <TableRow key={customer.id}>
                  <TableCell className="font-mono text-xs font-medium">
                    {customer.id}
                  </TableCell>
                  <TableCell className="font-medium">{customer.nama}</TableCell>
                  <TableCell>{customer.noTelp}</TableCell>
                  <TableCell>{customer.paket}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {customer.router}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={status.className}>
                      {status.label}
                    </Badge>
                  </TableCell>
                  <TableCell>{formatDate(customer.tanggalDaftar)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Buka menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEdit(customer)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Router className="mr-2 h-4 w-4" />
                          Kelola PPP
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => onIsolir(customer.id)}>
                          <Ban className="mr-2 h-4 w-4" />
                          {customer.status === "isolir" ? "Aktifkan" : "Isolir"}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => onDelete(customer.id)}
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
