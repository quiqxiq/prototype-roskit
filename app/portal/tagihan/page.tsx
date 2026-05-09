"use client"

import Link from "next/link"
import { invoices, formatRupiah, formatDate } from "@/components/portal/portal-data"
import { ChevronLeft, FileText } from "lucide-react"

const statusConfig = {
  belum_bayar: {
    label: "Belum Bayar",
    className: "bg-red-50 text-red-600 border-red-200",
  },
  lunas: {
    label: "Lunas",
    className: "bg-green-50 text-green-600 border-green-200",
  },
  jatuh_tempo: {
    label: "Jatuh Tempo",
    className: "bg-orange-50 text-orange-600 border-orange-200",
  },
}

export default function TagihanPage() {
  return (
    <div className="px-5 pt-5">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <Link
          href="/portal"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFC] border border-gray-100"
        >
          <ChevronLeft className="h-5 w-5 text-gray-600" />
        </Link>
        <h1 className="text-lg font-bold text-[#0F172A]">Tagihan Saya</h1>
      </div>

      {/* Invoice list */}
      <div className="space-y-3">
        {invoices.map((inv) => {
          const s = statusConfig[inv.status]
          const isUnpaid = inv.status !== "lunas"
          return (
            <div
              key={inv.id}
              className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8FAFC]">
                    <FileText className="h-5 w-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">
                      {inv.periode}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Jatuh tempo: {formatDate(inv.jatuhTempo)}
                    </p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${s.className}`}
                >
                  {s.label}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <p className="text-lg font-extrabold text-[#0F172A]">
                  {formatRupiah(inv.nominal)}
                </p>
                {isUnpaid && (
                  <Link
                    href={`/portal/tagihan/${inv.id}`}
                    className="rounded-xl bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB] transition-colors shadow-sm"
                  >
                    Bayar Sekarang
                  </Link>
                )}
              </div>

              {inv.status === "lunas" && inv.tanggalBayar && (
                <p className="mt-2 text-[11px] text-gray-400">
                  Dibayar {formatDate(inv.tanggalBayar)} via {inv.metodeBayar}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
