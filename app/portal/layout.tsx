"use client"

import { usePathname } from "next/navigation"
import { BottomNav } from "@/components/portal/bottom-nav"

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isLoginPage = pathname === "/portal/login"

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="mx-auto w-full max-w-[420px] min-h-screen bg-white shadow-sm relative">
        <div className={isLoginPage ? "" : "pb-20"}>
          {children}
        </div>
        {!isLoginPage && <BottomNav />}
      </div>
    </div>
  )
}
