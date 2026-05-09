"use client"

import { useState } from "react"
import { Ticket, Sparkles, Printer, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { VoucherPrintModal } from "./voucher-print-modal"
import type { HotspotProfile } from "@/app/hotspot/page"

interface GeneratedVoucher {
  code: string
  profile: HotspotProfile
  createdAt: Date
}

interface VoucherGeneratorProps {
  profiles: HotspotProfile[]
}

export function VoucherGenerator({ profiles }: VoucherGeneratorProps) {
  const [selectedProfileId, setSelectedProfileId] = useState("")
  const [quantity, setQuantity] = useState("10")
  const [prefix, setPrefix] = useState("WIFI")
  const [codeLength, setCodeLength] = useState("6")
  const [generatedVouchers, setGeneratedVouchers] = useState<GeneratedVoucher[]>([])
  const [printModalOpen, setPrintModalOpen] = useState(false)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const generateCode = (prefix: string, length: number): string => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    let code = ""
    for (let i = 0; i < length; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return `${prefix}-${code}`
  }

  const handleGenerate = () => {
    const profile = profiles.find(p => p.id === selectedProfileId)
    if (!profile) return

    const qty = parseInt(quantity)
    const len = parseInt(codeLength)
    const newVouchers: GeneratedVoucher[] = []

    for (let i = 0; i < qty; i++) {
      newVouchers.push({
        code: generateCode(prefix, len),
        profile,
        createdAt: new Date(),
      })
    }

    setGeneratedVouchers(newVouchers)
  }

  const copyCode = async (code: string) => {
    await navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const selectedProfile = profiles.find(p => p.id === selectedProfileId)

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
              <Ticket className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <CardTitle>Generate Voucher</CardTitle>
              <p className="text-sm text-muted-foreground">
                Buat kode voucher hotspot baru
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Generator Form */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label>Pilih Profil Hotspot</Label>
              <Select value={selectedProfileId} onValueChange={setSelectedProfileId}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih profil" />
                </SelectTrigger>
                <SelectContent>
                  {profiles.map((profile) => (
                    <SelectItem key={profile.id} value={profile.id}>
                      {profile.name} - {formatPrice(profile.price)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Jumlah Voucher</Label>
              <Input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                min="1"
                max="100"
              />
            </div>

            <div className="space-y-2">
              <Label>Prefix Kode</Label>
              <Input
                value={prefix}
                onChange={(e) => setPrefix(e.target.value.toUpperCase())}
                placeholder="WIFI"
                maxLength={6}
              />
            </div>

            <div className="space-y-2">
              <Label>Panjang Kode</Label>
              <Select value={codeLength} onValueChange={setCodeLength}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="4">4 Karakter</SelectItem>
                  <SelectItem value="6">6 Karakter</SelectItem>
                  <SelectItem value="8">8 Karakter</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleGenerate}
              disabled={!selectedProfileId}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Voucher
            </Button>
            {generatedVouchers.length > 0 && (
              <Button variant="outline" onClick={() => setPrintModalOpen(true)}>
                <Printer className="mr-2 h-4 w-4" />
                Cetak Voucher
              </Button>
            )}
          </div>

          {/* Generated Vouchers Preview */}
          {generatedVouchers.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">
                  Voucher yang Digenerate
                  <Badge variant="secondary" className="ml-2">
                    {generatedVouchers.length} voucher
                  </Badge>
                </h4>
                {selectedProfile && (
                  <div className="text-sm text-muted-foreground">
                    Total Nilai:{" "}
                    <span className="font-semibold text-primary">
                      {formatPrice(selectedProfile.price * generatedVouchers.length)}
                    </span>
                  </div>
                )}
              </div>

              <div className="max-h-[400px] overflow-auto rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">#</TableHead>
                      <TableHead>Kode Voucher</TableHead>
                      <TableHead>Profil</TableHead>
                      <TableHead>Durasi</TableHead>
                      <TableHead>Kecepatan</TableHead>
                      <TableHead className="text-right">Harga</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {generatedVouchers.map((voucher, index) => (
                      <TableRow key={voucher.code}>
                        <TableCell className="text-muted-foreground">
                          {index + 1}
                        </TableCell>
                        <TableCell>
                          <code className="rounded bg-muted px-2 py-1 font-mono font-bold">
                            {voucher.code}
                          </code>
                        </TableCell>
                        <TableCell>{voucher.profile.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{voucher.profile.duration}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="font-mono">
                            {voucher.profile.rateLimit}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {formatPrice(voucher.profile.price)}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => copyCode(voucher.code)}
                          >
                            {copiedCode === voucher.code ? (
                              <Check className="h-4 w-4 text-green-500" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <VoucherPrintModal
        open={printModalOpen}
        onOpenChange={setPrintModalOpen}
        vouchers={generatedVouchers}
      />
    </>
  )
}
