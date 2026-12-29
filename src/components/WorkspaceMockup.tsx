"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  LayoutGrid,
  Monitor,
  Rocket,
  MessageSquare,
  BookOpen,
} from "lucide-react";
import { BrandLogoMark } from "./OsIcons";
import { APP_CONFIG } from "@/lib/config";

export function WorkspaceMockup() {
  return (
    <div
      className="mt-12 md:mt-14 rounded-xl overflow-hidden border"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      {/* Window Chrome */}
      <div
        className="h-10 flex items-center justify-between px-4 border-b"
        style={{ background: "var(--rail)", borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--active)" }} />
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--active)" }} />
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--active)" }} />
          </div>
          <span className="font-mono text-[12px] truncate" style={{ color: "var(--text-faint)" }}>
            {APP_CONFIG.domain} / workspace
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-medium shrink-0" style={{ color: "var(--ok)" }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--ok)" }} />
          Siap digunakan
        </div>
      </div>

      {/* 3-Column App Shell Preview */}
      <div className="grid grid-cols-[44px_1fr] md:grid-cols-[48px_190px_1fr] min-h-[270px]">
        {/* Icon Rail */}
        <div
          className="flex flex-col items-center gap-2.5 py-3 border-r"
          style={{ background: "var(--rail)", borderColor: "var(--border)" }}
        >
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg text-white"
            style={{ background: "var(--accent)" }}
          >
            <BrandLogoMark className="h-3.5 w-3.5" />
          </div>
          <div className="h-px w-5" style={{ background: "var(--border)" }} />
          <div className="h-7 w-7 rounded-lg" style={{ background: "var(--active)" }} />
          <div className="h-7 w-7 rounded-lg" style={{ background: "var(--hover)" }} />
          <div className="h-7 w-7 rounded-lg" style={{ background: "var(--hover)" }} />
          <div className="h-7 w-7 rounded-lg" style={{ background: "var(--hover)" }} />
        </div>

        {/* Secondary Sidebar */}
        <div
          className="hidden md:flex flex-col justify-between p-3 border-r"
          style={{ background: "var(--sidebar)", borderColor: "var(--border)" }}
        >
          <div className="flex flex-col gap-1 text-[12px] font-medium">
            <div
              className="flex items-center gap-2 rounded-lg px-2.5 py-2"
              style={{ background: "var(--active)", color: "var(--text)" }}
            >
              <LayoutGrid className="h-3.5 w-3.5" style={{ color: "var(--accent-bright)" }} />
              Ringkasan
            </div>
            <Link
              href="/free-rdp?tab=zlpanel"
              className="flex items-center gap-2 rounded-lg px-2.5 py-2 transition-colors hover:opacity-100 opacity-75"
            >
              <Monitor className="h-3.5 w-3.5" />
              {APP_CONFIG.panelName}
            </Link>
            <Link
              href="/free-rdp?tab=provisioning"
              className="flex items-center gap-2 rounded-lg px-2.5 py-2 transition-colors hover:opacity-100 opacity-75"
            >
              <Rocket className="h-3.5 w-3.5" />
              Deploy Server
            </Link>
            <Link
              href="/free-rdp?tab=komunitas"
              className="flex items-center gap-2 rounded-lg px-2.5 py-2 transition-colors hover:opacity-100 opacity-75"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Komunitas
            </Link>
            <Link
              href="/docs"
              className="flex items-center gap-2 rounded-lg px-2.5 py-2 transition-colors hover:opacity-100 opacity-75"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Panduan
            </Link>
          </div>

          <div
            className="flex items-center gap-2.5 rounded-lg p-2"
            style={{ background: "var(--user-panel)" }}
          >
            <div
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold text-white"
              style={{ background: "var(--accent)" }}
            >
              Z
            </div>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-[12px] font-semibold">Akun {APP_CONFIG.appName}</div>
              <div className="truncate text-[10px]" style={{ color: "var(--ok)" }}>
                Terhubung
              </div>
            </div>
          </div>
        </div>

        {/* Main Workspace Preview */}
        <div className="p-5 md:p-6 flex flex-col justify-between gap-5" style={{ background: "var(--bg)" }}>
          <div>
            <h3 className="text-[16px] md:text-[18px] font-semibold tracking-[-0.015em]">
              Ringkasan Workspace
            </h3>
            <p className="mt-1 text-[13px]" style={{ color: "var(--text-muted)" }}>
              Pilih sistem operasi, jalankan sesi, dan pantau terminal dari satu tempat.
            </p>
          </div>

          <div
            className="rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={{ background: "var(--surface-elevated)", borderColor: "var(--border)" }}
          >
            <div>
              <div className="text-[14px] font-semibold">Windows / Ubuntu / macOS</div>
              <div className="mt-0.5 text-[12px]" style={{ color: "var(--text-muted)" }}>
                Akses via RDP, VNC &amp; SSH
              </div>
            </div>
            <Link href="/free-rdp?tab=zlpanel" className="thyo-btn thyo-btn-primary !py-2 !px-3.5 text-[13px]">
              Buka Panel
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/downloader"
              className="flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-[13px] font-medium transition-colors"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <span>Downloader</span>
              <ArrowRight className="h-3.5 w-3.5" style={{ color: "var(--text-muted)" }} />
            </Link>
            <Link
              href="/free-rdp?tab=zlpanel&os=games"
              className="flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-[13px] font-medium transition-colors"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <span>Steam Games</span>
              <ArrowRight className="h-3.5 w-3.5" style={{ color: "var(--text-muted)" }} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
