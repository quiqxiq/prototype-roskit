"use client"

import { useState } from "react"
import Link from "next/link"
import { pelanggan } from "@/components/portal/portal-data"
import {
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Check,
  Eye,
  EyeOff,
} from "lucide-react"

export default function ProfilPage() {
  const [form, setForm] = useState({
    nama: pelanggan.nama,
    noHp: pelanggan.noHp,
    alamat: pelanggan.alamat,
    email: pelanggan.email,
  })
  const [showPwSection, setShowPwSection] = useState(false)
  const [passwordOld, setPasswordOld] = useState("")
  const [passwordNew, setPasswordNew] = useState("")
  const [passwordConfirm, setPasswordConfirm] = useState("")
  const [showOld, setShowOld] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const inputClass =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20"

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
        <h1 className="text-lg font-bold text-[#0F172A]">Edit Profil</h1>
      </div>

      {/* Avatar */}
      <div className="flex flex-col items-center mb-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#3B82F6]/10 text-2xl font-bold text-[#3B82F6]">
          {pelanggan.nama
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)}
        </div>
        <p className="mt-2 text-sm font-semibold text-[#0F172A]">{pelanggan.nama}</p>
        <p className="text-xs text-gray-400">{pelanggan.pppUsername}</p>
      </div>

      {/* Success banner */}
      {saved && (
        <div className="mb-4 flex items-center gap-2 rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm font-medium text-green-700">
          <Check className="h-4 w-4" />
          Perubahan berhasil disimpan
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSave} className="space-y-4">
        {/* Nama */}
        <div>
          <label htmlFor="prof-nama" className="block text-sm font-medium text-gray-700 mb-1.5">
            Nama Lengkap
          </label>
          <input
            id="prof-nama"
            type="text"
            required
            value={form.nama}
            onChange={(e) => setForm((p) => ({ ...p, nama: e.target.value }))}
            className={inputClass}
          />
        </div>

        {/* No HP */}
        <div>
          <label htmlFor="prof-hp" className="block text-sm font-medium text-gray-700 mb-1.5">
            No. HP (WhatsApp)
          </label>
          <input
            id="prof-hp"
            type="tel"
            required
            value={form.noHp}
            onChange={(e) => setForm((p) => ({ ...p, noHp: e.target.value }))}
            className={inputClass}
          />
        </div>

        {/* Alamat */}
        <div>
          <label htmlFor="prof-alamat" className="block text-sm font-medium text-gray-700 mb-1.5">
            Alamat
          </label>
          <textarea
            id="prof-alamat"
            rows={2}
            required
            value={form.alamat}
            onChange={(e) => setForm((p) => ({ ...p, alamat: e.target.value }))}
            className={`${inputClass} resize-none`}
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="prof-email" className="block text-sm font-medium text-gray-700 mb-1.5">
            Email
          </label>
          <input
            id="prof-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            className={inputClass}
          />
        </div>

        {/* Change Password Accordion */}
        <div className="rounded-2xl border border-gray-100 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowPwSection(!showPwSection)}
            className="flex w-full items-center justify-between bg-[#F8FAFC] px-4 py-3"
          >
            <span className="text-sm font-semibold text-[#0F172A]">Ganti Password</span>
            {showPwSection ? (
              <ChevronUp className="h-4 w-4 text-gray-400" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gray-400" />
            )}
          </button>

          {showPwSection && (
            <div className="p-4 space-y-3 border-t border-gray-100">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Password Lama
                </label>
                <div className="relative">
                  <input
                    type={showOld ? "text" : "password"}
                    value={passwordOld}
                    onChange={(e) => setPasswordOld(e.target.value)}
                    placeholder="Masukkan password lama"
                    className={`${inputClass} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowOld(!showOld)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showOld ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Password Baru
                </label>
                <div className="relative">
                  <input
                    type={showNew ? "text" : "password"}
                    value={passwordNew}
                    onChange={(e) => setPasswordNew(e.target.value)}
                    placeholder="Masukkan password baru"
                    className={`${inputClass} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Konfirmasi Password Baru
                </label>
                <input
                  type="password"
                  value={passwordConfirm}
                  onChange={(e) => setPasswordConfirm(e.target.value)}
                  placeholder="Ulangi password baru"
                  className={inputClass}
                />
              </div>
            </div>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full rounded-xl bg-[#3B82F6] py-3.5 text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors shadow-lg shadow-[#3B82F6]/25"
        >
          Simpan Perubahan
        </button>
      </form>
    </div>
  )
}
