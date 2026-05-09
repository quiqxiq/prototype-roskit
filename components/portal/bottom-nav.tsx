"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, CreditCard, Clock, User } from "lucide-react"

const navItems = [
  { label: "Beranda", href: "/portal", icon: Home },
  { label: "Tagihan", href: "/portal/tagihan", icon: CreditCard },
  { label: "Riwayat", href: "/portal/riwayat", icon: Clock },
  { label: "Profil", href: "/portal/profil", icon: User },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-1/2 z-50 w-full max-w-[420px] -translate-x-1/2 border-t border-gray-100 bg-white/90 backdrop-blur-lg">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive =
            item.href === "/portal"
              ? pathname === "/portal"
              : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium transition-colors ${
                isActive
                  ? "text-[#3B82F6]"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <item.icon
                className={`h-5 w-5 ${isActive ? "text-[#3B82F6]" : ""}`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              {item.label}
            </Link>
          )
        })}
      </div>
      {/* Safe area for iOS */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  )
}
