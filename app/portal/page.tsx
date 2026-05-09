"use client"

import Link from "next/link"
import { pelanggan, invoices, daysUntil } from "@/components/portal/portal-data"
import { Wifi, CreditCard, ClipboardList, Radio, UserCircle, ChevronRight } from "lucide-react"

export default function PortalHomePage() {
  const daysToDue = daysUntil(pelanggan.tanggalJatuhTempo)
  const unpaidCount = invoices.filter((i) => i.status !== "lunas").length

  const menuItems = [
    {
      emoji: "💳",
      label: "Tagihan Saya",
      href: "/portal/tagihan",
      badge: unpaidCount > 0 ? unpaidCount : null,
      icon: CreditCard,
    },
    {
      emoji: "📋",
      label: "Riwayat Pembayaran",
      href: "/portal/riwayat",
      badge: null,
      icon: ClipboardList,
    },
    {
      emoji: "📡",
      label: "Status Langganan",
      href: "/portal/langganan",
      badge: null,
      icon: Radio,
    },
    {
      emoji: "👤",
      label: "Edit Profil",
      href: "/portal/profil",
      badge: null,
      icon: UserCircle,
    },
  ]

  return (
    <div className="px-5 pt-6">
      {/* Greeting */}
      <p className="text-lg font-bold text-[#0F172A]">
        Halo, {pelanggan.nama.split(" ")[0]} 👋
      </p>
      <p className="text-sm text-gray-500 mt-0.5">Selamat datang di Portal Pelanggan</p>

      {/* Package Status Card */}
      <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#2563EB] p-5 text-white shadow-lg shadow-[#3B82F6]/20">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-blue-200">Paket Aktif</p>
            <p className="mt-1 text-xl font-bold">{pelanggan.paket}</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
            <Wifi className="h-5 w-5" />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4 text-sm">
          <div>
            <p className="text-blue-200 text-xs">Kecepatan</p>
            <p className="font-semibold">{pelanggan.kecepatan}</p>
          </div>
          <div className="h-8 w-px bg-white/20" />
          <div>
            <p className="text-blue-200 text-xs">Status</p>
            <div className="flex items-center gap-1.5">
              <span
                className={`h-2 w-2 rounded-full ${
                  pelanggan.status === "aktif" ? "bg-green-400" : "bg-red-400"
                }`}
              />
              <span className="font-semibold capitalize">{pelanggan.status}</span>
            </div>
          </div>
          <div className="h-8 w-px bg-white/20" />
          <div>
            <p className="text-blue-200 text-xs">Jatuh Tempo</p>
            <p className="font-semibold">
              {daysToDue > 0 ? `${daysToDue} hari lagi` : "Hari ini"}
            </p>
          </div>
        </div>

        {daysToDue <= 7 && (
          <Link
            href="/portal/tagihan"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-sm font-semibold text-[#3B82F6] hover:bg-blue-50 transition-colors"
          >
            Perpanjang Sekarang
            <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      {/* Menu Grid */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="relative flex flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-[#F8FAFC] p-5 text-center transition-all hover:border-[#3B82F6]/30 hover:shadow-sm active:scale-[0.98]"
          >
            {item.badge && (
              <span className="absolute top-3 right-3 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white">
                {item.badge}
              </span>
            )}
            <span className="text-2xl">{item.emoji}</span>
            <span className="text-sm font-medium text-[#0F172A]">{item.label}</span>
          </Link>
        ))}
      </div>

      {/* Quick info */}
      <div className="mt-6 rounded-2xl border border-gray-100 bg-[#F8FAFC] p-4">
        <p className="text-xs text-gray-500 text-center">
          Butuh bantuan?{" "}
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#25D366] hover:underline"
          >
            Hubungi Admin via WhatsApp
          </a>
        </p>
      </div>
    </div>
  )
}
