"use client"

import Link from "next/link"
import { paymentHistory, formatRupiah, formatDate } from "@/components/portal/portal-data"
import { ChevronLeft, Receipt } from "lucide-react"

const statusConfig = {
  berhasil: {
    label: "Berhasil",
    className: "bg-green-50 text-green-600 border-green-200",
  },
  pending: {
    label: "Pending",
    className: "bg-orange-50 text-orange-600 border-orange-200",
  },
  gagal: {
    label: "Gagal",
    className: "bg-red-50 text-red-600 border-red-200",
  },
}

export default function RiwayatPage() {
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
        <h1 className="text-lg font-bold text-[#0F172A]">Riwayat Pembayaran</h1>
      </div>

      {/* Payment list */}
      <div className="space-y-3">
        {paymentHistory.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Receipt className="h-10 w-10 text-gray-300 mb-3" />
            <p className="text-sm text-gray-500">Belum ada riwayat pembayaran</p>
          </div>
        ) : (
          paymentHistory.map((pay) => {
            const s = statusConfig[pay.status]
            return (
              <div
                key={pay.id}
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">{pay.periode}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {formatDate(pay.tanggal)}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${s.className}`}
                  >
                    {s.label}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="text-lg font-extrabold text-[#0F172A]">
                      {formatRupiah(pay.nominal)}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{pay.metodeBayar}</p>
                  </div>
                  <button
                    type="button"
                    className="rounded-xl border border-gray-200 px-3 py-1.5 text-xs font-medium text-[#3B82F6] hover:bg-[#3B82F6]/5 transition-colors"
                  >
                    Lihat Struk
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
