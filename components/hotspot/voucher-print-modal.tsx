"use client"

import { useRef } from "react"
import { Printer, Wifi } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { HotspotProfile } from "@/app/hotspot/page"

interface GeneratedVoucher {
  code: string
  profile: HotspotProfile
  createdAt: Date
}

interface VoucherPrintModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  vouchers: GeneratedVoucher[]
}

export function VoucherPrintModal({ open, onOpenChange, vouchers }: VoucherPrintModalProps) {
  const printRef = useRef<HTMLDivElement>(null)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const handlePrint = () => {
    const printContent = printRef.current
    if (!printContent) return

    const printWindow = window.open("", "_blank")
    if (!printWindow) return

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Cetak Voucher</title>
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            body {
              font-family: system-ui, -apple-system, sans-serif;
              padding: 10mm;
              background: white;
            }
            .voucher-grid {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 8px;
            }
            .voucher-card {
              border: 2px dashed #d1d5db;
              border-radius: 8px;
              padding: 12px;
              text-align: center;
              background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
              page-break-inside: avoid;
            }
            .wifi-icon {
              width: 32px;
              height: 32px;
              margin: 0 auto 8px;
              background: #3b82f6;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              color: white;
            }
            .wifi-icon svg {
              width: 18px;
              height: 18px;
            }
            .brand {
              font-size: 10px;
              font-weight: 600;
              color: #64748b;
              text-transform: uppercase;
              letter-spacing: 1px;
              margin-bottom: 8px;
            }
            .voucher-code {
              font-family: 'Courier New', monospace;
              font-size: 14px;
              font-weight: 700;
              color: #1e293b;
              background: white;
              padding: 6px 8px;
              border-radius: 4px;
              border: 1px solid #e2e8f0;
              margin-bottom: 8px;
            }
            .voucher-info {
              font-size: 9px;
              color: #64748b;
              line-height: 1.4;
            }
            .voucher-info strong {
              color: #1e293b;
            }
            .voucher-price {
              font-size: 12px;
              font-weight: 700;
              color: #3b82f6;
              margin-top: 6px;
            }
            .divider {
              height: 1px;
              background: #e2e8f0;
              margin: 6px 0;
            }
            @media print {
              body {
                padding: 5mm;
              }
              .voucher-grid {
                gap: 5px;
              }
              .voucher-card {
                padding: 8px;
              }
            }
          </style>
        </head>
        <body>
          <div class="voucher-grid">
            ${vouchers.map(voucher => `
              <div class="voucher-card">
                <div class="wifi-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
                  </svg>
                </div>
                <div class="brand">WiFi Voucher</div>
                <div class="voucher-code">${voucher.code}</div>
                <div class="divider"></div>
                <div class="voucher-info">
                  <div><strong>Durasi:</strong> ${voucher.profile.duration}</div>
                  <div><strong>Kecepatan:</strong> ${voucher.profile.rateLimit}</div>
                </div>
                <div class="voucher-price">${formatPrice(voucher.profile.price)}</div>
              </div>
            `).join("")}
          </div>
          <script>
            window.onload = function() {
              window.print();
              window.onafterprint = function() {
                window.close();
              };
            };
          </script>
        </body>
      </html>
    `)
    printWindow.document.close()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Preview Cetak Voucher</DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 overflow-auto p-4 bg-muted/50 rounded-lg" ref={printRef}>
          <div className="grid grid-cols-4 gap-3">
            {vouchers.map((voucher) => (
              <div
                key={voucher.code}
                className="bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-dashed border-slate-300 rounded-lg p-3 text-center"
              >
                <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Wifi className="h-4 w-4" />
                </div>
                <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  WiFi Voucher
                </div>
                <div className="bg-white border border-slate-200 rounded px-2 py-1.5 mb-2">
                  <code className="font-mono text-sm font-bold text-foreground">
                    {voucher.code}
                  </code>
                </div>
                <div className="border-t border-slate-200 pt-2 space-y-0.5">
                  <div className="text-[10px] text-muted-foreground">
                    <span className="font-medium text-foreground">Durasi:</span> {voucher.profile.duration}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    <span className="font-medium text-foreground">Kecepatan:</span> {voucher.profile.rateLimit}
                  </div>
                </div>
                <div className="text-xs font-bold text-primary mt-2">
                  {formatPrice(voucher.profile.price)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <DialogFooter className="border-t pt-4">
          <div className="flex items-center justify-between w-full">
            <p className="text-sm text-muted-foreground">
              {vouchers.length} voucher siap dicetak (4 per baris)
            </p>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Batal
              </Button>
              <Button onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" />
                Cetak Voucher
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
