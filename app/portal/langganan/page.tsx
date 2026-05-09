"use client"

import { useState } from "react"
import Link from "next/link"
import {
  pelanggan,
  packageHistory,
  formatDate,
  daysUntil,
} from "@/components/portal/portal-data"
import {
  ChevronLeft,
  Wifi,
  Download,
  Upload,
  Calendar,
  Clock,
  User,
  KeyRound,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
} from "lucide-react"

export default function LanggananPage() {
  const daysToDue = daysUntil(pelanggan.tanggalJatuhTempo)
  const [showPpp, setShowPpp] = useState(false)
  const [showHistory, setShowHistory] = useState(false)

  const maskedPpp =
    pelanggan.pppUsername.slice(0, 3) +
    "•".repeat(Math.max(0, pelanggan.pppUsername.length - 3))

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
        <h1 className="text-lg font-bold text-[#0F172A]">Status Langganan</h1>
      </div>

      {/* Active Package Card */}
      <div className="rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#2563EB] p-5 text-white shadow-lg shadow-[#3B82F6]/20 mb-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-blue-200">Paket Aktif</p>
            <p className="mt-1 text-xl font-bold">{pelanggan.paket}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                pelanggan.status === "aktif" ? "bg-green-400" : "bg-red-400"
              }`}
            />
            <span className="text-sm font-semibold capitalize">{pelanggan.status}</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2.5">
            <Download className="h-4 w-4 text-blue-200" />
            <div>
              <p className="text-[11px] text-blue-200">Download</p>
              <p className="text-sm font-semibold">{pelanggan.downloadSpeed}</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Upload className="h-4 w-4 text-blue-200" />
            <div>
              <p className="text-[11px] text-blue-200">Upload</p>
              <p className="text-sm font-semibold">{pelanggan.uploadSpeed}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detail cards */}
      <div className="space-y-3">
        {/* Dates */}
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2.5 mb-3">
            <Calendar className="h-4 w-4 text-[#3B82F6]" />
            <p className="text-sm font-semibold text-[#0F172A]">Periode Langganan</p>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Tanggal Mulai</span>
              <span className="font-medium">{formatDate(pelanggan.tanggalMulai)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Jatuh Tempo</span>
              <span className="font-medium">{formatDate(pelanggan.tanggalJatuhTempo)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Sisa Waktu</span>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#3B82F6]" />
                <span
                  className={`font-bold ${
                    daysToDue <= 7 ? "text-red-500" : "text-[#0F172A]"
                  }`}
                >
                  {daysToDue > 0 ? `${daysToDue} hari` : "Jatuh tempo hari ini"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* PPP Info */}
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2.5 mb-3">
            <User className="h-4 w-4 text-[#3B82F6]" />
            <p className="text-sm font-semibold text-[#0F172A]">PPP Account</p>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-500">Username</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-medium">
                  {showPpp ? pelanggan.pppUsername : maskedPpp}
                </span>
                <button
                  type="button"
                  onClick={() => setShowPpp(!showPpp)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {showPpp ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
          >
            <KeyRound className="h-4 w-4" />
            Ganti Password PPP
          </button>
        </div>

        {/* Package History */}
        <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setShowHistory(!showHistory)}
            className="flex w-full items-center justify-between p-4"
          >
            <div className="flex items-center gap-2.5">
              <Wifi className="h-4 w-4 text-[#3B82F6]" />
              <p className="text-sm font-semibold text-[#0F172A]">Riwayat Paket</p>
            </div>
            {showHistory ? (
              <ChevronUp className="h-4 w-4 text-gray-400" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gray-400" />
            )}
          </button>

          {showHistory && (
            <div className="border-t border-gray-100 px-4 py-3">
              <div className="relative pl-5">
                {/* Timeline line */}
                <div className="absolute left-[7px] top-1 bottom-1 w-px bg-gray-200" />
                <div className="space-y-4">
                  {packageHistory.map((pkg, i) => (
                    <div key={i} className="relative">
                      <div
                        className={`absolute -left-5 top-1.5 h-3 w-3 rounded-full border-2 ${
                          i === 0
                            ? "border-[#3B82F6] bg-[#3B82F6]"
                            : "border-gray-300 bg-white"
                        }`}
                      />
                      <p className="text-sm font-semibold text-[#0F172A]">
                        {pkg.paket}
                        <span className="ml-1.5 text-xs font-normal text-gray-400">
                          {pkg.kecepatan}
                        </span>
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {formatDate(pkg.mulai)} — {pkg.selesai === "Sekarang" ? "Sekarang" : formatDate(pkg.selesai)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
