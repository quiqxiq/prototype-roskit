"use client"

import { Pencil, Trash2, Plus, Wifi } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal } from "lucide-react"
import type { HotspotProfile } from "@/app/hotspot/page"

interface HotspotProfilesTableProps {
  profiles: HotspotProfile[]
  onAdd: () => void
  onEdit: (profile: HotspotProfile) => void
  onDelete: (id: string) => void
}

export function HotspotProfilesTable({ profiles, onAdd, onEdit, onDelete }: HotspotProfilesTableProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Wifi className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle>Profil Hotspot</CardTitle>
            <p className="text-sm text-muted-foreground">
              Kelola profil dan paket hotspot
            </p>
          </div>
        </div>
        <Button onClick={onAdd}>
          <Plus className="mr-2 h-4 w-4" />
          Tambah Profil
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Nama Profil</TableHead>
              <TableHead>Rate Limit</TableHead>
              <TableHead>Durasi</TableHead>
              <TableHead>Shared Users</TableHead>
              <TableHead className="text-right">Harga</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {profiles.map((profile) => (
              <TableRow key={profile.id}>
                <TableCell className="font-mono text-sm text-muted-foreground">
                  {profile.id}
                </TableCell>
                <TableCell className="font-medium">{profile.name}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="font-mono">
                    {profile.rateLimit}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{profile.duration}</Badge>
                </TableCell>
                <TableCell>
                  <span className="text-muted-foreground">{profile.sharedUsers} user</span>
                </TableCell>
                <TableCell className="text-right font-semibold text-primary">
                  {formatPrice(profile.price)}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit(profile)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onDelete(profile.id)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Hapus
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
