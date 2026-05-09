"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Router, MessageCircle, Eye, EyeOff } from "lucide-react"

export default function PortalLoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPw, setShowPw] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/portal")
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      {/* Logo */}
      <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#3B82F6] shadow-lg shadow-[#3B82F6]/25">
        <Router className="h-9 w-9 text-white" />
      </div>
      <h1 className="mt-3 text-2xl font-bold text-[#0F172A]">mikmongo</h1>
      <p className="mt-1 text-sm text-gray-500">Portal Pelanggan</p>

      {/* Form */}
      <form onSubmit={handleLogin} className="mt-10 w-full space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1.5">
            Username PPP / No. HP
          </label>
          <input
            id="username"
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Masukkan username atau no. HP"
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPw ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-11 text-sm outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20"
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#3B82F6] py-3.5 text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors shadow-lg shadow-[#3B82F6]/25"
        >
          Masuk
        </button>
      </form>

      {/* WhatsApp link */}
      <a
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#25D366] hover:underline"
      >
        <MessageCircle className="h-4 w-4" />
        Hubungi Admin
      </a>
    </div>
  )
}
