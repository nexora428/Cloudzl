"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Shield,
  Layers,
  KeyRound,
  Activity,
  MonitorPlay,
  Terminal,
  Zap,
  Check,
  X,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { APP_CONFIG } from "@/lib/config";

export default function DownloadPage() {
  const { openAdFree, toast } = useApp();

  const handleApkClick = async () => {
    if (APP_CONFIG.apkDownloadUrl.startsWith("/api/")) {
      try {
        const res = await fetch(APP_CONFIG.apkDownloadUrl);
        const data = await res.json();
        toast(data.notice || "File APK belum di-host (di-skip).", "warn");
      } catch {
        toast("Gagal memeriksa status APK.", "danger");
      }
      return;
    }
    window.open(APP_CONFIG.apkDownloadUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)", color: "var(--text)" }}>
      {/* Top Nav */}
      <header
        className="sticky top-0 z-40 h-14 flex items-center"
        style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}
      >
        <div className="thyo-pub-container w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link href="/" className="flex items-center gap-1.5 text-[13px] font-semibold shrink-0">
              <ArrowLeft className="h-4 w-4" style={{ color: "var(--text-muted)" }} />
              {APP_CONFIG.appName}
            </Link>
            <nav className="hidden sm:flex items-center gap-5 text-[13px] font-medium" style={{ color: "var(--text-muted)" }}>
              <Link href="/free-rdp" className="hover:opacity-100 opacity-80">Workspace</Link>
              <Link href="/downloader" className="hover:opacity-100 opacity-80">Downloader</Link>
              <Link href="/docs" className="hover:opacity-100 opacity-80">Panduan</Link>
            </nav>
          </div>
          <span
            className="rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold"
            style={{
              background: "var(--surface-elevated)",
              borderColor: "var(--border)",
              color: "var(--accent-bright)",
            }}
          >
            {APP_CONFIG.apkVersion}
          </span>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="py-14 md:py-20">
          <div className="thyo-pub-container max-w-4xl">
            <div className="text-[12px] font-medium uppercase tracking-wider" style={{ color: "var(--accent-bright)" }}>
              Aplikasi Android
            </div>
            <h1 className="mt-2 text-[32px] md:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1]">
              {APP_CONFIG.appName} Console untuk Android.
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] md:text-[17px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Kendalikan Windows RDP 120Hz, macOS H.264 Stream dengan audio, dan terminal SSH Ubuntu dari satu aplikasi Android yang ringan dan bebas iklan.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                id="download-apk-btn"
                onClick={handleApkClick}
                className="thyo-btn thyo-btn-primary"
              >
                <Download className="h-4 w-4" />
                Unduh APK {APP_CONFIG.apkVersion}
              </button>
              <a
                href={APP_CONFIG.telegramChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="thyo-btn thyo-btn-secondary"
              >
                Channel Pembaruan
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-[12px]" style={{ color: "var(--text-faint)" }}>
              <span>APK bebas iklan · Build {APP_CONFIG.apkBuild} · Android 8.0+</span>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={openAdFree}
                className="inline-flex items-center gap-1 font-medium cursor-pointer"
                style={{ color: "var(--accent-bright)" }}
              >
                <Shield className="h-3.5 w-3.5" />
                Jalur Privat · Tanpa iklan
              </button>
            </div>
          </div>
        </section>

        {/* 6 Feature Cards */}
        <section className="py-14 md:py-20" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="thyo-pub-container">
            <h2 className="text-[22px] md:text-[28px] font-semibold tracking-[-0.02em]">
              Fitur utama aplikasi.
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Layers,
                  title: "Tiga protokol, satu aplikasi",
                  desc: "Windows RDP, macOS VNC H.264, dan Ubuntu SSH terpadu tanpa perlu memasang tiga aplikasi terpisah.",
                },
                {
                  icon: KeyRound,
                  title: "Masuk server tanpa input ulang",
                  desc: `Sinkronisasi otomatis dengan akun ${APP_CONFIG.panelName} sehingga IP, port, dan sandi langsung terisi.`,
                },
                {
                  icon: Activity,
                  title: "Sesi tetap aktif di latar belakang",
                  desc: "Notifikasi keep-alive membantu koneksi remote tetap hidup saat berpindah aplikasi.",
                },
                {
                  icon: MonitorPlay,
                  title: "macOS Stream H.264 dengan audio",
                  desc: "Rendering video latensi rendah dengan dukungan audio dan kontrol sentuh presisi.",
                },
                {
                  icon: Terminal,
                  title: "Sembilan tema terminal SSH",
                  desc: "Klien SSH bawaan dengan font monospace tajam, tombol cepat Ctrl/Esc/Tab, dan 9 pilihan tema.",
                },
                {
                  icon: Zap,
                  title: "Boost RAM, auto-clear & auto-update",
                  desc: "Bersihkan cache sesi secara otomatis dan terima pembaruan versi langsung di dalam aplikasi.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="thyo-card p-5">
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
                    <h3 className="text-[15px] font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-14 md:py-20" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="thyo-pub-container max-w-4xl">
            <h2 className="text-[22px] md:text-[28px] font-semibold tracking-[-0.02em]">
              Perbandingan singkat
            </h2>

            <div className="thyo-card mt-6 overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b" style={{ borderColor: "var(--border)", background: "var(--rail)" }}>
                    <th className="px-5 py-3.5 font-semibold">Fitur</th>
                    <th className="px-5 py-3.5 font-semibold" style={{ color: "var(--accent-bright)" }}>
                      {APP_CONFIG.appName} Console
                    </th>
                    <th className="px-5 py-3.5 font-semibold" style={{ color: "var(--text-muted)" }}>
                      Aplikasi Terpisah
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "var(--border)" }}>
                  {[
                    ["RDP + VNC H.264 + SSH dalam 1 app", true, false],
                    [`Auto-sync kredensial ${APP_CONFIG.panelName}`, true, false],
                    ["Dukungan keyboard & mouse USB/Bluetooth", true, true],
                    ["Audio stream macOS & Boost RAM", true, false],
                    ["Bebas iklan & auto-update built-in", true, false],
                  ].map(([feature, zlc, other]) => (
                    <tr key={String(feature)} style={{ borderColor: "var(--border)" }}>
                      <td className="px-5 py-3.5">{String(feature)}</td>
                      <td className="px-5 py-3.5">
                        {zlc ? (
                          <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: "var(--ok)" }}>
                            <Check className="h-4 w-4" /> Ya
                          </span>
                        ) : (
                          <span style={{ color: "var(--text-faint)" }}>Tidak</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        {other ? (
                          <span style={{ color: "var(--text-muted)" }}>Terbatas</span>
                        ) : (
                          <span className="inline-flex items-center gap-1" style={{ color: "var(--text-faint)" }}>
                            <X className="h-4 w-4" /> Tidak
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Changelog & Install Steps */}
        <section className="py-14 md:py-20" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="thyo-pub-container grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="thyo-card p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[18px] font-semibold">Yang baru di {APP_CONFIG.apkVersion}</h2>
                <span className="font-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
                  Build {APP_CONFIG.apkBuild}
                </span>
              </div>
              <ul className="mt-4 flex flex-col gap-2.5 text-[13px]" style={{ color: "var(--text-muted)" }}>
                {[
                  "Peningkatan stabilitas decoder H.264 untuk sesi macOS Sequoia.",
                  `Sinkronisasi instan daftar slot aktif dari ${APP_CONFIG.panelName}.`,
                  "Tambahan 9 tema warna baru pada terminal SSH bawaan.",
                  "Optimasi konsumsi memori dan fitur Boost RAM sekali ketuk.",
                  "Perbaikan fokus input keyboard Bluetooth pada Android 14+.",
                  "Sistem pengecekan pembaruan APK otomatis tanpa redirect browser.",
                ].map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0" style={{ background: "var(--accent-bright)" }} />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="thyo-card p-6">
              <h2 className="text-[18px] font-semibold">Cara instalasi di Android</h2>
              <div className="mt-4 flex flex-col gap-4">
                {[
                  {
                    n: "01",
                    t: "Unduh file APK",
                    d: `Tekan tombol Unduh APK ${APP_CONFIG.apkVersion} di bagian atas halaman ini.`,
                  },
                  {
                    n: "02",
                    t: "Izinkan sumber tidak dikenal",
                    d: "Buka file APK lalu aktifkan izin instalasi dari browser di Pengaturan Android.",
                  },
                  {
                    n: "03",
                    t: `Masuk dengan akun ${APP_CONFIG.appName}`,
                    d: "Login menggunakan email atau OAuth yang sama untuk langsung menarik sesi aktif.",
                  },
                ].map((step) => (
                  <div key={step.n} className="flex items-start gap-3.5">
                    <div
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-[12px] font-semibold"
                      style={{ background: "var(--accent-soft)", color: "var(--accent-bright)" }}
                    >
                      {step.n}
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold">{step.t}</div>
                      <p className="mt-0.5 text-[13px]" style={{ color: "var(--text-muted)" }}>
                        {step.d}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="thyo-pub-container flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[13px]">
          <div style={{ color: "var(--text-muted)" }}>
            {APP_CONFIG.appName} Android Client · Gratis dan tanpa iklan di APK.
          </div>
          <div className="flex flex-wrap items-center gap-5" style={{ color: "var(--text-muted)" }}>
            <button type="button" onClick={openAdFree} className="cursor-pointer hover:opacity-100 opacity-80">
              Mode Tanpa Iklan
            </button>
            <a href={APP_CONFIG.whatsappGroupUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-100 opacity-80">
              Grup Komunitas
            </a>
            <a href={APP_CONFIG.telegramBotUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-100 opacity-80">
              Bantuan Admin
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
