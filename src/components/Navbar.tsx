"use client";

import React from "react";
import Link from "next/link";
import { Sun, Moon } from "lucide-react";
import { useApp } from "./AppProvider";
import { BrandLogoMark } from "./OsIcons";
import { APP_CONFIG } from "@/lib/config";

export function Navbar() {
  const { theme, toggleTheme, openAuth, user } = useApp();

  return (
    <header
      className="sticky top-0 z-50 h-14 flex items-center"
      style={{
        background: "var(--bg)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="thyo-pub-container w-full flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg text-white"
            style={{ background: "var(--accent)" }}
          >
            <BrandLogoMark className="h-4 w-4" />
          </div>
          <span className="text-[14px] font-semibold tracking-[-0.01em]">
            {APP_CONFIG.appName}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium" aria-label="Navigasi utama">
          <Link href="/free-rdp" className="transition-colors hover:opacity-100 opacity-75">
            Workspace
          </Link>
          <Link href="/downloader" className="transition-colors hover:opacity-100 opacity-75">
            Downloader
          </Link>
          <Link href="/download" className="transition-colors hover:opacity-100 opacity-75">
            Aplikasi Android
          </Link>
          <Link href="/docs" className="transition-colors hover:opacity-100 opacity-75">
            Panduan
          </Link>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            id="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Ganti tema"
            className="flex h-10 w-10 items-center justify-center rounded-lg cursor-pointer transition-colors"
            style={{ color: "var(--text-muted)" }}
          >
            {theme === "dark" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          {user ? (
            <Link
              href="/free-rdp"
              className="thyo-btn thyo-btn-primary !px-4 !py-2 text-[13px]"
            >
              Workspace
            </Link>
          ) : (
            <button
              type="button"
              id="nav-login-btn"
              onClick={openAuth}
              className="thyo-btn thyo-btn-primary !px-4 !py-2 text-[13px]"
            >
              Masuk
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
