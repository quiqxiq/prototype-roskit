"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import {
  invoices,
  pelanggan,
  formatRupiah,
  formatDate,
} from "@/components/portal/portal-data"
import { ChevronLeft, Check, QrCode, Building2, CreditCard, Globe } from "lucide-react"

const paymentMethods = [
  { id: "qris", label: "QRIS", desc: "Scan QR dari e-wallet apapun", icon: QrCode },
  { id: "bri", label: "Transfer BRI", desc: "Bank Rakyat Indonesia", icon: Building2 },
  { id: "bca", label: "Transfer BCA", desc: "Bank Central Asia", icon: Building2 },
  { id: "mandiri", label: "Transfer Mandiri", desc: "Bank Mandiri", icon: Building2 },
  { id: "xendit", label: "Xendit", desc: "Online payment gateway", icon: Globe },
]

export default function BayarTagihanPage() {
  const params = useParams()
  const invoiceId = params.id as string
  const invoice = invoices.find((i) => i.id === invoiceId)

  const [selectedMethod, setSelectedMethod] = useState("")
  const [paid, setPaid] = useState(false)

  if (!invoice) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-5">
        <p className="text-gray-500">Tagihan tidak ditemukan</p>
        <Link href="/portal/tagihan" className="mt-3 text-sm font-medium text-[#3B82F6] hover:underline">
          Kembali ke Tagihan
        </Link>
      </div>
    )
  }

  if (paid) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        {/* Success checkmark */}
        <div className="relative mb-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 shadow-lg shadow-green-500/30">
              <Check className="h-8 w-8 text-white" strokeWidth={3} />
            </div>
          </div>
        </div>
        <h2 className="text-xl font-bold text-[#0F172A]">Pembayaran Berhasil!</h2>
        <p className="mt-2 text-sm text-gray-500">
          Pembayaran Anda sedang diproses dan akan dikonfirmasi segera.
        </p>

        {/* Receipt summary */}
        <div className="mt-6 w-full rounded-2xl border border-gray-100 bg-[#F8FAFC] p-5 text-left">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Nama</span>
              <span className="font-medium text-[#0F172A]">{pelanggan.nama}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Periode</span>
              <span className="font-medium text-[#0F172A]">{invoice.periode}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Nominal</span>
              <span className="font-bold text-[#0F172A]">{formatRupiah(invoice.nominal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Metode</span>
              <span className="font-medium text-[#0F172A]">
                {paymentMethods.find((m) => m.id === selectedMethod)?.label}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Tanggal</span>
              <span className="font-medium text-[#0F172A]">
                {new Date().toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>

        <Link
          href="/portal"
          className="mt-6 w-full rounded-xl bg-[#3B82F6] py-3.5 text-center text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors shadow-lg shadow-[#3B82F6]/25 block"
        >
          Kembali ke Beranda
        </Link>
      </div>
    )
  }

  return (
    <div className="px-5 pt-5">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <Link
          href="/portal/tagihan"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFC] border border-gray-100"
        >
          <ChevronLeft className="h-5 w-5 text-gray-600" />
        </Link>
        <h1 className="text-lg font-bold text-[#0F172A]">Bayar Tagihan</h1>
      </div>

      {/* Invoice detail card */}
      <div className="rounded-2xl border border-gray-100 bg-[#F8FAFC] p-5 mb-5">
        <div className="space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Pelanggan</span>
            <span className="font-medium text-[#0F172A]">{pelanggan.nama}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Periode</span>
            <span className="font-medium text-[#0F172A]">{invoice.periode}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Jatuh Tempo</span>
            <span className="font-medium text-[#0F172A]">{formatDate(invoice.jatuhTempo)}</span>
          </div>
          <div className="border-t border-gray-200 pt-2.5 flex justify-between">
            <span className="text-gray-500">Total</span>
            <span className="text-lg font-extrabold text-[#0F172A]">
              {formatRupiah(invoice.nominal)}
            </span>
          </div>
        </div>
      </div>

      {/* Payment methods */}
      <p className="text-sm font-semibold text-[#0F172A] mb-3">Pilih Metode Pembayaran</p>
      <div className="space-y-2.5">
        {paymentMethods.map((method) => {
          const isSelected = selectedMethod === method.id
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => setSelectedMethod(method.id)}
              className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                isSelected
                  ? "border-[#3B82F6] bg-[#3B82F6]/5 ring-1 ring-[#3B82F6]"
                  : "border-gray-100 bg-white hover:border-gray-200"
              }`}
            >
              {/* Radio dot */}
              <div
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                  isSelected ? "border-[#3B82F6]" : "border-gray-300"
                }`}
              >
                {isSelected && (
                  <div className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
                )}
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8FAFC]">
                <method.icon className="h-5 w-5 text-[#3B82F6]" />
              </div>

              <div>
                <p className="text-sm font-semibold text-[#0F172A]">{method.label}</p>
                <p className="text-[11px] text-gray-400">{method.desc}</p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Pay button */}
      <button
        type="button"
        disabled={!selectedMethod}
        onClick={() => setPaid(true)}
        className="mt-6 w-full rounded-xl bg-[#3B82F6] py-3.5 text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors shadow-lg shadow-[#3B82F6]/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
      >
        Bayar Sekarang
      </button>
    </div>
  )
}
