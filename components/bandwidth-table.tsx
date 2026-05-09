"use client"

import { MoreHorizontal, Pencil, Trash2, Download, Upload, Users } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { BandwidthProfile } from "@/app/bandwidth/page"

interface BandwidthTableProps {
  profiles: BandwidthProfile[]
  onEdit: (profile: BandwidthProfile) => void
  onDelete: (profileId: string) => void
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

function getPriorityLabel(priority: number): { label: string; variant: "default" | "secondary" | "destructive" | "outline" } {
  if (priority <= 2) return { label: "Sangat Tinggi", variant: "destructive" }
  if (priority <= 4) return { label: "Tinggi", variant: "default" }
  if (priority <= 6) return { label: "Normal", variant: "secondary" }
  return { label: "Rendah", variant: "outline" }
}

export function BandwidthTable({ profiles, onEdit, onDelete }: BandwidthTableProps) {
  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Nama Profil</TableHead>
                <TableHead className="font-semibold">
                  <div className="flex items-center gap-1">
                    <Download className="h-4 w-4 text-success" />
                    Rate Download
                  </div>
                </TableHead>
                <TableHead className="font-semibold">
                  <div className="flex items-center gap-1">
                    <Upload className="h-4 w-4 text-primary" />
                    Rate Upload
                  </div>
                </TableHead>
                <TableHead className="font-semibold">Burst Limit</TableHead>
                <TableHead className="font-semibold">Priority</TableHead>
                <TableHead className="font-semibold">Harga/bulan</TableHead>
                <TableHead className="font-semibold">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    Pelanggan
                  </div>
                </TableHead>
                <TableHead className="text-right font-semibold">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {profiles.map((profile) => {
                const priorityInfo = getPriorityLabel(profile.priority)
                return (
                  <TableRow key={profile.id} className="hover:bg-muted/30">
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{profile.name}</span>
                        <span className="text-xs text-muted-foreground">{profile.id}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-success font-medium">
                        {profile.downloadRate}bps
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-primary font-medium">
                        {profile.uploadRate}bps
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-sm text-muted-foreground">
                        {profile.burstLimit}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={priorityInfo.variant}>
                        {priorityInfo.label} ({profile.priority})
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold text-foreground">
                        {formatPrice(profile.price)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <span className="text-sm font-medium">{profile.customerCount}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Menu aksi</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onEdit(profile)}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit Profil
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => onDelete(profile.id)}
                            className="text-destructive focus:text-destructive"
                            disabled={profile.customerCount > 0}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Hapus
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
