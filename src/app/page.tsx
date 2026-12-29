import React from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  ArrowRight,
  Lock,
  Layers,
  Terminal,
  MessageSquare,
  Monitor,
  Download,
  Smartphone,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { WorkspaceMockup } from "@/components/WorkspaceMockup";
import { OsShowcase } from "@/components/OsShowcase";
import {
  HeroCtas,
  ServiceAuthButton,
  FooterModalButtons,
  BottomCtaButton,
} from "@/components/LandingActions";
import { APP_CONFIG } from "@/lib/config";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="pt-14 md:pt-24 pb-16 md:pb-24">
          <div className="thyo-pub-container">
            <div className="max-w-3xl">
              <h1
                className="text-[34px] sm:text-[46px] md:text-[54px] font-semibold tracking-[-0.03em] leading-[1.08]"
                style={{ textWrap: "balance" }}
              >
                Jalankan Windows, Linux, macOS, dan Steam Games dari browser.
              </h1>
              <p
                className="mt-5 max-w-2xl text-[16px] md:text-[18px] leading-[1.55]"
                style={{ color: "var(--text-muted)" }}
              >
                Siapkan komputer cloud untuk belajar, uji proyek, atau main game Steam lewat RDP, VNC, dan SSH — langsung dari web maupun aplikasi Android.
              </p>
              <HeroCtas />
            </div>

            <WorkspaceMockup />
          </div>
        </section>

        {/* 2. OS Environment Selector & Boot Preview */}
        <OsShowcase />

        {/* 3. Services Section */}
        <section className="py-16 md:py-24" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="thyo-pub-container">
            <div className="max-w-xl">
              <h2 className="text-[24px] md:text-[32px] font-semibold tracking-[-0.025em] leading-tight">
                Layanan dalam satu akun.
              </h2>
              <p className="mt-2.5 text-[14px] md:text-[15px]" style={{ color: "var(--text-muted)" }}>
                Semua alat cloud, media, dan aplikasi Android terhubung tanpa konfigurasi rumit.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {/* Card 1: Virtual Instance RDP */}
              <div className="thyo-card flex flex-col justify-between p-6">
                <div>
                  <div
                    className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border"
                    style={{
                      background: "var(--surface-elevated)",
                      borderColor: "var(--border)",
                      color: "var(--accent-bright)",
                    }}
                  >
                    <Monitor className="h-[18px] w-[18px]" />
                  </div>
                  <h3 className="text-[17px] font-semibold tracking-[-0.015em]">
                    Virtual Instance RDP
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    Komputer Windows Server, Ubuntu, dan macOS yang dijalankan dari Launcher dan diakses lewat Remote Desktop atau VNC.
                  </p>
                  <ul className="mt-5 flex flex-col gap-2.5 text-[13px]">
                    {[
                      "Windows, Ubuntu LTS, dan macOS siap pakai",
                      `Detail login dikirim ke ${APP_CONFIG.panelName} privat atau Telegram`,
                      `Terhubung dengan Remote Desktop atau ${APP_CONFIG.appName} App`,
                    ].map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <Check className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "var(--ok)" }} />
                        <span style={{ color: "var(--text-muted)" }}>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <ServiceAuthButton />
                </div>
              </div>

              {/* Card 2: Downloader */}
              <div className="thyo-card flex flex-col justify-between p-6">
                <div>
                  <div
                    className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border"
                    style={{
                      background: "var(--surface-elevated)",
                      borderColor: "var(--border)",
                      color: "var(--accent-bright)",
                    }}
                  >
                    <Download className="h-[18px] w-[18px]" />
                  </div>
                  <h3 className="text-[17px] font-semibold tracking-[-0.015em]">Downloader</h3>
                  <p className="mt-2 text-[13px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    Tempel tautan video atau audio dari YouTube, Instagram, atau TikTok lalu unduh langsung dari browser.
                  </p>
                  <ul className="mt-5 flex flex-col gap-2.5 text-[13px]">
                    {[
                      "Ambil media langsung dari tautan",
                      "Tidak perlu memasang aplikasi tambahan",
                      "Riwayat unduhan tersimpan di perangkat kamu",
                    ].map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <Check className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "var(--ok)" }} />
                        <span style={{ color: "var(--text-muted)" }}>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Link href="/downloader" className="thyo-btn thyo-btn-secondary w-full text-[13px]">
                    Buka Downloader
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Card 3: Aplikasi Android */}
              <div className="thyo-card flex flex-col justify-between p-6">
                <div>
                  <div
                    className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border"
                    style={{
                      background: "var(--surface-elevated)",
                      borderColor: "var(--border)",
                      color: "var(--accent-bright)",
                    }}
                  >
                    <Smartphone className="h-[18px] w-[18px]" />
                  </div>
                  <h3 className="text-[17px] font-semibold tracking-[-0.015em]">
                    Aplikasi Android
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    Satu aplikasi ringan untuk mengendalikan Windows RDP, macOS H.264 Stream, dan terminal SSH Ubuntu.
                  </p>
                  <ul className="mt-5 flex flex-col gap-2.5 text-[13px]">
                    {[
                      `Sinkronisasi langsung dengan akun ${APP_CONFIG.panelName}`,
                      "Mendukung keyboard dan mouse USB/Bluetooth",
                      "Pembaruan versi otomatis langsung dari aplikasi",
                    ].map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <Check className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "var(--ok)" }} />
                        <span style={{ color: "var(--text-muted)" }}>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Link href="/download" className="thyo-btn thyo-btn-secondary w-full text-[13px]">
                    Unduh APK
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Three Simple Steps */}
        <section className="py-16 md:py-24" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="thyo-pub-container">
            <h2 className="text-[24px] md:text-[32px] font-semibold tracking-[-0.025em] leading-tight">
              Tiga langkah sederhana.
            </h2>

            <div className="thyo-card mt-8 grid grid-cols-1 divide-y md:grid-cols-3 md:divide-y-0 md:divide-x overflow-hidden" style={{ borderColor: "var(--border)" }}>
              {[
                {
                  num: "01",
                  title: "Masuk akun",
                  desc: "Login dengan Google, GitHub, atau email kamu.",
                },
                {
                  num: "02",
                  title: "Pilih sistem di panel",
                  desc: "Tentukan Windows, Ubuntu, macOS, atau Cloud Games lalu jalankan.",
                },
                {
                  num: "03",
                  title: "Langsung terhubung",
                  desc: "Alamat IP, port, dan sandi langsung siap di panel atau Telegram.",
                },
              ].map((step) => (
                <div key={step.num} className="p-6 md:p-7" style={{ borderColor: "var(--border)" }}>
                  <div className="font-mono text-[13px] font-semibold" style={{ color: "var(--accent-bright)" }}>
                    {step.num}
                  </div>
                  <h3 className="mt-3 text-[16px] font-semibold tracking-[-0.01em]">{step.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Session Features */}
        <section className="py-16 md:py-24" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="thyo-pub-container">
            <h2 className="text-[24px] md:text-[32px] font-semibold tracking-[-0.025em] leading-tight">
              Yang tersedia di setiap sesi.
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Lock,
                  title: "Kredensial privat",
                  desc: `Sandi hanya tampil di akun ${APP_CONFIG.panelName} kamu atau chat Telegram pribadi.`,
                },
                {
                  icon: Layers,
                  title: "Hingga 3 sesi sekaligus",
                  desc: "Jalankan beberapa instance bersamaan dengan pemantauan otomatis.",
                },
                {
                  icon: Terminal,
                  title: "Port tetap & log",
                  desc: "Pantau log jalannya sesi dan kunci port agar alamat tidak berubah.",
                },
                {
                  icon: MessageSquare,
                  title: "Komunitas aktif",
                  desc: "Diskusi dan tanya kendala lewat chat komunitas, WhatsApp, atau Telegram.",
                },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div key={feat.title} className="flex flex-col items-start">
                    <div
                      className="mb-3.5 flex h-9 w-9 items-center justify-center rounded-lg border"
                      style={{
                        background: "var(--surface-elevated)",
                        borderColor: "var(--border)",
                        color: "var(--accent-bright)",
                      }}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </div>
                    <h3 className="text-[15px] font-semibold">{feat.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {feat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. FAQ Section */}
        <section className="py-16 md:py-24" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="thyo-pub-container">
            <div className="max-w-2xl">
              <h2 className="text-[24px] md:text-[32px] font-semibold tracking-[-0.025em] leading-tight">
                Pertanyaan umum
              </h2>

              <div className="mt-7 flex flex-col gap-3">
                {[
                  {
                    q: "Di mana saya melihat password RDP?",
                    a: `Detail IP, username, dan password tampil langsung di ${APP_CONFIG.panelName} (mode Fast) atau dikirim lewat bot Telegram ${APP_CONFIG.appName} (mode Fork).`,
                  },
                  {
                    q: "Apakah wajib punya akun Telegram?",
                    a: "Hanya jika memakai mode Fork untuk menerima kredensial dari bot. Downloader, chat komunitas, dan mode Fast bisa dipakai tanpa Telegram.",
                  },
                  {
                    q: "Bagaimana kalau ada kendala?",
                    a: "Kirim pertanyaan di chat komunitas dalam web atau grup WhatsApp melalui tautan di bawah halaman ini.",
                  },
                ].map((faq) => (
                  <details key={faq.q} className="tc-details thyo-card overflow-hidden">
                    <summary className="flex items-center justify-between gap-4 px-5 py-4 text-[14px] font-medium">
                      <span>{faq.q}</span>
                      <ChevronDown className="tc-chev h-4 w-4 shrink-0" style={{ color: "var(--text-muted)" }} />
                    </summary>
                    <div
                      className="border-t px-5 py-4 text-[13px] leading-relaxed"
                      style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                    >
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Bottom CTA Card */}
        <section className="pb-20">
          <div className="thyo-pub-container">
            <div className="thyo-card flex flex-col gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-10">
              <div>
                <h2 className="text-[22px] md:text-[26px] font-semibold tracking-[-0.02em]">
                  Mulai sesi pertamamu sekarang.
                </h2>
                <p className="mt-1.5 text-[14px]" style={{ color: "var(--text-muted)" }}>
                  Masuk ke akun, pilih sistem operasi di panel, lalu sambungkan perangkatmu.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <BottomCtaButton />
                <a
                  href={APP_CONFIG.telegramBotUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="thyo-btn thyo-btn-secondary"
                >
                  Bot Telegram
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <footer className="py-8" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="thyo-pub-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-[13px]">
          <div className="font-semibold">{APP_CONFIG.appName}</div>

          <div className="flex flex-wrap items-center gap-5" style={{ color: "var(--text-muted)" }}>
            <a
              href={APP_CONFIG.whatsappGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:opacity-100 opacity-75"
            >
              Komunitas
            </a>
            <a
              href={APP_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:opacity-100 opacity-75"
            >
              Instagram
            </a>
            <FooterModalButtons />
          </div>

          <div style={{ color: "var(--text-faint)" }}>© 2026 {APP_CONFIG.appName}</div>
        </div>
      </footer>
    </div>
  );
}
