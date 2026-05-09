"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Router,
  Check,
  Star,
  Wifi,
  Shield,
  Clock,
  MapPin,
  Users,
  Activity,
  FileText,
  Calendar,
  Zap,
  Phone,
  Mail,
  ChevronRight,
  MessageCircle,
  Menu,
  X,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const packages = [
  {
    name: "Paket Dasar",
    speed: "10",
    price: "99.000",
    features: [
      "Bandwidth 10 Mbps",
      "Unlimited Kuota",
      "Gratis Pemasangan",
      "Dukungan Teknis via WA",
    ],
    popular: false,
  },
  {
    name: "Paket Keluarga",
    speed: "25",
    price: "179.000",
    features: [
      "Bandwidth 25 Mbps",
      "Unlimited Kuota",
      "Gratis Pemasangan",
      "Prioritas Support",
      "IP Statis (Opsional)",
    ],
    popular: true,
  },
  {
    name: "Paket Bisnis",
    speed: "50",
    price: "299.000",
    features: [
      "Bandwidth 50 Mbps",
      "Unlimited Kuota",
      "Gratis Pemasangan",
      "Dedicated Support 24/7",
      "IP Statis",
      "SLA 99.9% Uptime",
    ],
    popular: false,
  },
]

const steps = [
  {
    icon: FileText,
    title: "Isi Form Pendaftaran",
    desc: "Lengkapi data diri dan pilih paket yang sesuai",
  },
  {
    icon: Shield,
    title: "Validasi oleh Admin",
    desc: "Tim kami memverifikasi data dan lokasi Anda",
  },
  {
    icon: Calendar,
    title: "Jadwal Pemasangan",
    desc: "Atur waktu pemasangan yang nyaman bagi Anda",
  },
  {
    icon: Zap,
    title: "Langsung Terkoneksi!",
    desc: "Nikmati internet cepat dan stabil di rumah Anda",
  },
]

const testimonials = [
  {
    name: "Ibu Sari Wulandari",
    area: "RT 05 / RW 02, Kelurahan Sukamaju",
    rating: 5,
    text: "Sejak pakai mikmongo, streaming dan meeting online jadi lancar. Teknisi juga cepat tanggap kalau ada masalah!",
  },
  {
    name: "Pak Hendra Gunawan",
    area: "RT 03 / RW 01, Perumahan Griya Asri",
    rating: 5,
    text: "Harga terjangkau untuk kecepatan segini. Anak-anak bisa belajar online tanpa buffering. Recommended!",
  },
  {
    name: "Rizky Aditya",
    area: "RT 08 / RW 04, Komplek Harmoni",
    rating: 4,
    text: "Sudah 1 tahun langganan, jarang sekali ada gangguan. Kalau pun ada, biasanya cepat diperbaiki.",
  },
]

const stats = [
  { value: "500+", label: "Pelanggan Aktif", icon: Users },
  { value: "99.9%", label: "Uptime", icon: Activity },
  { value: "<2 Jam", label: "Respon Teknis", icon: Clock },
  { value: "4", label: "Area Terlayani", icon: MapPin },
]

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  const [mobileMenu, setMobileMenu] = useState(false)
  const [form, setForm] = useState({
    nama: "",
    hp: "",
    alamat: "",
    paket: "",
    keterangan: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-white text-[#0F172A] font-sans">
      {/* ============================================================ */}
      {/* 1. NAVBAR                                                     */}
      {/* ============================================================ */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/landing" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#3B82F6]">
                <Router className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">mikmongo</span>
            </Link>

            {/* Desktop menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#paket" className="text-sm font-medium text-gray-600 hover:text-[#0F172A] transition-colors">
                Paket
              </a>
              <a href="#cara-daftar" className="text-sm font-medium text-gray-600 hover:text-[#0F172A] transition-colors">
                Cara Daftar
              </a>
              <a href="#kontak" className="text-sm font-medium text-gray-600 hover:text-[#0F172A] transition-colors">
                Kontak
              </a>
            </div>

            {/* Desktop buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/login"
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Masuk
              </Link>
              <a
                href="#daftar"
                className="rounded-lg bg-[#3B82F6] px-4 py-2 text-sm font-medium text-white hover:bg-[#2563EB] transition-colors"
              >
                Daftar Sekarang
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenu && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 pb-4 pt-2 space-y-3">
            <a href="#paket" onClick={() => setMobileMenu(false)} className="block text-sm font-medium text-gray-600 py-2">Paket</a>
            <a href="#cara-daftar" onClick={() => setMobileMenu(false)} className="block text-sm font-medium text-gray-600 py-2">Cara Daftar</a>
            <a href="#kontak" onClick={() => setMobileMenu(false)} className="block text-sm font-medium text-gray-600 py-2">Kontak</a>
            <div className="flex gap-3 pt-2">
              <Link href="/login" className="flex-1 text-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium">Masuk</Link>
              <a href="#daftar" onClick={() => setMobileMenu(false)} className="flex-1 text-center rounded-lg bg-[#3B82F6] px-4 py-2 text-sm font-medium text-white">Daftar</a>
            </div>
          </div>
        )}
      </nav>

      {/* ============================================================ */}
      {/* 2. HERO                                                       */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-[#0F172A]">
        {/* Subtle gradient orbs */}
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#3B82F6]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#3B82F6]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left text */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#3B82F6]/15 px-4 py-1.5 text-sm font-medium text-[#60A5FA] mb-6">
                <Wifi className="h-4 w-4" />
                Powered by MikroTik
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
                Internet Cepat &amp; Stabil untuk{" "}
                <span className="text-[#3B82F6]">Rumah dan Usahamu</span>
              </h1>
              <p className="mt-6 text-lg text-gray-400 leading-relaxed max-w-xl">
                Layanan ISP terpercaya dengan teknologi MikroTik, harga terjangkau, dan dukungan teknis cepat.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#paket"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors shadow-lg shadow-[#3B82F6]/25"
                >
                  Lihat Paket Internet
                  <ChevronRight className="h-4 w-4" />
                </a>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#25D366] px-6 py-3.5 text-sm font-semibold text-[#25D366] hover:bg-[#25D366]/10 transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  Hubungi Kami via WhatsApp
                </a>
              </div>
            </div>

            {/* Right illustration */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                {/* Central hub */}
                <div className="relative z-10 flex h-40 w-40 items-center justify-center rounded-full bg-[#3B82F6]/20 border-2 border-[#3B82F6]/30">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#3B82F6]/30 border border-[#3B82F6]/40">
                    <Router className="h-12 w-12 text-[#60A5FA]" />
                  </div>
                </div>
                {/* Orbiting nodes */}
                {[0, 60, 120, 180, 240, 300].map((deg, i) => {
                  const rad = (deg * Math.PI) / 180
                  const x = Math.cos(rad) * 130
                  const y = Math.sin(rad) * 130
                  const icons = [Wifi, Phone, Users, Shield, Activity, Zap]
                  const Icon = icons[i]
                  return (
                    <div
                      key={deg}
                      className="absolute z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E293B] border border-gray-700 shadow-lg"
                      style={{
                        left: `calc(50% + ${x}px - 24px)`,
                        top: `calc(50% + ${y}px - 24px)`,
                      }}
                    >
                      <Icon className="h-5 w-5 text-[#60A5FA]" />
                    </div>
                  )
                })}
                {/* Connection lines (decorative ring) */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-[280px] w-[280px] rounded-full border border-dashed border-gray-700" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. STATS BAR                                                  */}
      {/* ============================================================ */}
      <section className="relative -mt-8 z-20 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-2xl bg-white p-6 shadow-xl border border-gray-100">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center gap-1 py-2">
              <s.icon className="h-6 w-6 text-[#3B82F6] mb-1" />
              <span className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">{s.value}</span>
              <span className="text-xs sm:text-sm text-gray-500 font-medium">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. PAKET & HARGA                                              */}
      {/* ============================================================ */}
      <section id="paket" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-[#3B82F6]/10 px-4 py-1 text-sm font-semibold text-[#3B82F6] mb-4">
              Paket Internet
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Pilih Paket yang Sesuai Kebutuhanmu
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              Semua paket sudah termasuk pemasangan gratis, kuota unlimited, dan dukungan teknis via WhatsApp.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative flex flex-col rounded-2xl border p-8 transition-shadow hover:shadow-xl ${
                  pkg.popular
                    ? "border-[#3B82F6] shadow-lg shadow-[#3B82F6]/10 ring-1 ring-[#3B82F6]"
                    : "border-gray-200"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full bg-[#3B82F6] px-4 py-1 text-xs font-bold text-white uppercase tracking-wider">
                    Populer
                  </span>
                )}
                <h3 className="text-lg font-bold">{pkg.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tracking-tight">{pkg.speed}</span>
                  <span className="text-xl font-semibold text-gray-500">Mbps</span>
                </div>
                <div className="mt-3">
                  <span className="text-sm text-gray-500">Mulai dari</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-semibold text-gray-500">Rp</span>
                    <span className="text-2xl font-extrabold">{pkg.price}</span>
                    <span className="text-sm text-gray-500">/bulan</span>
                  </div>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-gray-600">
                      <Check className="h-5 w-5 shrink-0 text-[#3B82F6]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#daftar"
                  className={`mt-8 block w-full rounded-xl py-3 text-center text-sm font-semibold transition-colors ${
                    pkg.popular
                      ? "bg-[#3B82F6] text-white hover:bg-[#2563EB] shadow-lg shadow-[#3B82F6]/25"
                      : "bg-[#0F172A] text-white hover:bg-[#1E293B]"
                  }`}
                >
                  Pilih Paket
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. CARA MENDAFTAR                                             */}
      {/* ============================================================ */}
      <section id="cara-daftar" className="py-20 lg:py-28 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-[#3B82F6]/10 px-4 py-1 text-sm font-semibold text-[#3B82F6] mb-4">
              Cara Daftar
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Proses Mudah, Internet Langsung Aktif
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              Cukup 4 langkah sederhana, internet cepat langsung tersedia di rumah Anda.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.title} className="relative flex flex-col items-center text-center">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-gradient-to-r from-[#3B82F6]/40 to-[#3B82F6]/10" />
                )}
                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white border border-gray-200 shadow-sm mb-5">
                  <step.icon className="h-8 w-8 text-[#3B82F6]" />
                  <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#3B82F6] text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-base font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-gray-500 max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. FORM REGISTRASI                                            */}
      {/* ============================================================ */}
      <section id="daftar" className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full bg-[#3B82F6]/10 px-4 py-1 text-sm font-semibold text-[#3B82F6] mb-4">
              Pendaftaran
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Daftar Pasang Internet Sekarang
            </h2>
            <p className="mt-4 text-gray-500">
              Isi form di bawah ini dan admin kami akan segera menghubungi Anda.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-lg">
            {submitted ? (
              <div className="flex flex-col items-center text-center py-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mb-4">
                  <Check className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-green-700">Pendaftaran Berhasil!</h3>
                <p className="mt-2 text-gray-500 max-w-md">
                  Terima kasih telah mendaftar. Admin kami akan menghubungi Anda via WhatsApp dalam 1×24 jam untuk konfirmasi dan penjadwalan pemasangan.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ nama: "", hp: "", alamat: "", paket: "", keterangan: "" }) }}
                  className="mt-6 text-sm font-medium text-[#3B82F6] hover:underline"
                >
                  Kirim pendaftaran lagi
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Nama */}
                <div>
                  <label htmlFor="reg-nama" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    id="reg-nama"
                    type="text"
                    required
                    value={form.nama}
                    onChange={(e) => setForm((p) => ({ ...p, nama: e.target.value }))}
                    placeholder="Masukkan nama lengkap"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20"
                  />
                </div>

                {/* No HP */}
                <div>
                  <label htmlFor="reg-hp" className="block text-sm font-medium text-gray-700 mb-1.5">
                    No. HP (WhatsApp)
                  </label>
                  <input
                    id="reg-hp"
                    type="tel"
                    required
                    value={form.hp}
                    onChange={(e) => setForm((p) => ({ ...p, hp: e.target.value }))}
                    placeholder="08xxxxxxxxxx"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20"
                  />
                </div>

                {/* Alamat */}
                <div>
                  <label htmlFor="reg-alamat" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Alamat Lengkap
                  </label>
                  <input
                    id="reg-alamat"
                    type="text"
                    required
                    value={form.alamat}
                    onChange={(e) => setForm((p) => ({ ...p, alamat: e.target.value }))}
                    placeholder="Jl. Contoh No. 123, RT/RW, Kelurahan, Kecamatan"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20"
                  />
                </div>

                {/* Pilih Paket */}
                <div>
                  <label htmlFor="reg-paket" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Pilih Paket
                  </label>
                  <select
                    id="reg-paket"
                    required
                    value={form.paket}
                    onChange={(e) => setForm((p) => ({ ...p, paket: e.target.value }))}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20"
                  >
                    <option value="">-- Pilih paket --</option>
                    {packages.map((pkg) => (
                      <option key={pkg.name} value={pkg.name}>
                        {pkg.name} — {pkg.speed} Mbps (Rp {pkg.price}/bln)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Keterangan */}
                <div>
                  <label htmlFor="reg-ket" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Keterangan Lokasi / RT-RW
                  </label>
                  <textarea
                    id="reg-ket"
                    rows={3}
                    value={form.keterangan}
                    onChange={(e) => setForm((p) => ({ ...p, keterangan: e.target.value }))}
                    placeholder="Contoh: RT 05 / RW 02, dekat masjid Al-Ikhlas, gang masuk ke kiri"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#3B82F6] py-3.5 text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors shadow-lg shadow-[#3B82F6]/25"
                >
                  Kirim Pendaftaran
                </button>

                <p className="text-center text-xs text-gray-400">
                  Admin akan menghubungi Anda via WhatsApp dalam 1×24 jam
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. TESTIMONIALS                                               */}
      {/* ============================================================ */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-[#3B82F6]/10 px-4 py-1 text-sm font-semibold text-[#3B82F6] mb-4">
              Testimoni
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Apa Kata Pelanggan Kami
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < t.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="flex-1 text-sm text-gray-600 leading-relaxed italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-gray-100 pt-4">
                  {/* Avatar */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3B82F6]/10 text-sm font-bold text-[#3B82F6]">
                    {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.area}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. FOOTER                                                     */}
      {/* ============================================================ */}
      <footer id="kontak" className="bg-[#0F172A] text-gray-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#3B82F6]">
                  <Router className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">mikmongo</span>
              </div>
              <p className="text-sm leading-relaxed">
                Sistem manajemen ISP untuk RT-RW Net dan operator kecil-menengah Indonesia.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Navigasi</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#paket" className="hover:text-white transition-colors">Paket Internet</a></li>
                <li><a href="#daftar" className="hover:text-white transition-colors">Daftar Pasang</a></li>
                <li><a href="#cara-daftar" className="hover:text-white transition-colors">Cara Daftar</a></li>
                <li><Link href="/portal/login" className="hover:text-white transition-colors">Login Portal Pelanggan</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Kontak</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    0812-3456-7890
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#3B82F6]" />
                  <a href="mailto:info@mikmongo.id" className="hover:text-white transition-colors">
                    info@mikmongo.id
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-[#3B82F6]" />
                  <span>Jl. Teknologi No. 10, Kecamatan Sukamaju, Kota Bandung</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Pasang Sekarang</h4>
              <p className="text-sm mb-4">Dapatkan internet cepat untuk rumah dan usahamu.</p>
              <a
                href="#daftar"
                className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors"
              >
                Daftar Sekarang
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-12 border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm">&copy; 2025 mikmongo. All rights reserved.</p>
            <p className="text-xs text-gray-500">
              Powered by MikroTik &bull; Built for RT-RW Net Indonesia
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
