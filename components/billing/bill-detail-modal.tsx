"use client"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { FileText, User, Calendar, CreditCard, CheckCircle, AlertCircle } from "lucide-react"

interface Bill {
  id: string
  customerId: string
  customerName: string
  period: string
  amount: number
  status: "lunas" | "belum_bayar" | "jatuh_tempo"
  dueDate: string
  paidDate: string | null
  paymentMethod: string | null
}

interface BillDetailModalProps {
  bill: Bill | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BillDetailModal({ bill, open, onOpenChange }: BillDetailModalProps) {
  if (!bill) return null

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "lunas":
        return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Lunas</Badge>
      case "belum_bayar":
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Belum Bayar</Badge>
      case "jatuh_tempo":
        return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">Jatuh Tempo</Badge>
      default:
        return null
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Detail Tagihan
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Invoice Number & Status */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">No. Tagihan</p>
              <p className="font-mono font-semibold">{bill.id}</p>
            </div>
            {getStatusBadge(bill.status)}
          </div>

          <Separator />

          {/* Customer Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{bill.customerName}</p>
                <p className="text-sm text-muted-foreground">{bill.customerId}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Bill Details */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Periode</span>
              <span className="font-medium">{bill.period}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Nominal</span>
              <span className="text-xl font-bold text-primary">{formatCurrency(bill.amount)}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-muted-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Jatuh Tempo
              </span>
              <span className="font-medium">
                {new Date(bill.dueDate).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>

            {bill.status === "lunas" && bill.paidDate && (
              <>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    Tanggal Bayar
                  </span>
                  <span className="font-medium text-emerald-600">
                    {new Date(bill.paidDate).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    Metode Pembayaran
                  </span>
                  <Badge variant="outline">{bill.paymentMethod}</Badge>
                </div>
              </>
            )}

            {bill.status !== "lunas" && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-amber-800">Tagihan Belum Dibayar</p>
                  <p className="text-sm text-amber-700">
                    Segera lakukan pembayaran sebelum jatuh tempo untuk menghindari isolir.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
