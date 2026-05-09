"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Router, Eye, EyeOff, MessageCircle, LogIn } from "lucide-react"

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPw, setShowPw] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/")
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#0F172A] px-4">
      {/* Decorative gradient orbs */}
      <div className="absolute -top-32 -right-32 h-[400px] w-[400px] rounded-full bg-[#3B82F6]/15 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-[350px] w-[350px] rounded-full bg-[#3B82F6]/10 blur-3xl" />

      <div className="relative w-full max-w-sm">
        {/* Logo & Title */}
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#3B82F6] shadow-lg shadow-[#3B82F6]/30">
            <Router className="h-9 w-9 text-white" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-white">mikmongo</h1>
          <p className="mt-1 text-sm text-gray-400">Admin Dashboard</p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm shadow-xl">
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="admin-email" className="block text-sm font-medium text-gray-300 mb-1.5">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@mikmongo.id"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/30"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="admin-password" className="block text-sm font-medium text-gray-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPw ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-11 text-sm text-white placeholder-gray-500 outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#3B82F6] py-3.5 text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors shadow-lg shadow-[#3B82F6]/25"
            >
              <LogIn className="h-4 w-4" />
              Masuk
            </button>
          </form>
        </div>

        {/* WhatsApp link */}
        <div className="mt-6 text-center">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#25D366] transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Hubungi Admin
          </a>
        </div>
      </div>
    </div>
  )
}
