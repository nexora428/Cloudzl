"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Sun,
  Moon,
  LayoutGrid,
  Download,
  Smartphone,
  BookOpen,
  PanelLeft,
  X,
} from "lucide-react";
import { useApp } from "./AppProvider";
import { BrandLogoMark } from "./OsIcons";
import { APP_CONFIG } from "@/lib/config";

export interface SidebarLinkItem {
  label: string;
  href?: string;
  active?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
}

interface AppShellProps {
  title: string;
  titleIcon?: React.ReactNode;
  sidebarTitle: string;
  sidebarLinks: SidebarLinkItem[];
  headerRight?: React.ReactNode;
  children: React.ReactNode;
}

export function AppShell({
  title,
  titleIcon,
  sidebarTitle,
  sidebarLinks,
  headerRight,
  children,
}: AppShellProps) {
  const pathname = usePathname();
  const { theme, toggleTheme, user } = useApp();
  const [railExpanded, setRailExpanded] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const railItems = [
    { label: "Workspace", href: "/free-rdp", icon: LayoutGrid },
    { label: "Downloader", href: "/downloader", icon: Download },
    { label: "Aplikasi Android", href: "/download", icon: Smartphone },
    { label: "Panduan", href: "/docs", icon: BookOpen },
  ];

  const userName = user?.name || "Guest";
  const userRole = user ? user.provider.toUpperCase() : "Guest";
  const userInitial = user?.avatarInitial || "G";

  const sidebarContent = (
    <>
      <div
        className="flex h-12 shrink-0 items-center justify-between border-b px-4"
        style={{ borderColor: "var(--border)" }}
      >
        <span className="text-[13px] font-semibold tracking-[-0.01em] truncate">
          {sidebarTitle}
        </span>
        <button
          type="button"
          className="md:hidden rounded-lg p-1 cursor-pointer"
          style={{ color: "var(--text-muted)" }}
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Tutup menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-1">
        {sidebarLinks.map((item) => {
          const className =
            "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium cursor-pointer transition-colors";
          const style = {
            background: item.active ? "var(--active)" : "transparent",
            color: item.active ? "var(--text)" : "var(--text-muted)",
          };
          if (item.onClick) {
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  item.onClick?.();
                  setMobileMenuOpen(false);
                }}
                className={className}
                style={style}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </button>
            );
          }
          return (
            <Link
              key={item.label}
              href={item.href || "/"}
              onClick={() => setMobileMenuOpen(false)}
              className={className}
              style={style}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="p-3 border-t" style={{ borderColor: "var(--border)" }}>
        <div
          className="rounded-xl p-2.5 flex flex-col gap-2.5"
          style={{ background: "var(--user-panel)" }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] text-[12px] font-semibold text-white"
              style={{ background: user ? "var(--accent)" : "var(--active)", color: user ? "#fff" : "var(--text)" }}
            >
              {userInitial}
            </div>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-[13px] font-semibold">{userName}</div>
              <div className="truncate text-[11px]" style={{ color: "var(--text-muted)" }}>
                {userRole}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex w-full items-center justify-between rounded-lg border px-2.5 py-1.5 text-[12px] font-medium cursor-pointer transition-colors"
            style={{
              background: "var(--card)",
              borderColor: "var(--border)",
              color: "var(--text-muted)",
            }}
          >
            <span>{theme === "dark" ? "Mode terang" : "Mode gelap"}</span>
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className="thyo-shell">
      {/* Left Icon Rail */}
      <aside className={`thyo-rail ${railExpanded ? "expanded" : ""}`} aria-label="Navigasi aplikasi">
        <div className="flex h-12 shrink-0 items-center justify-center px-2 border-b" style={{ borderColor: "var(--border)" }}>
          <Link href="/" className={`flex items-center gap-2.5 w-full ${railExpanded ? "px-1.5" : "justify-center"}`}>
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] text-white"
              style={{ background: "var(--accent)" }}
            >
              <BrandLogoMark className="h-4 w-4" />
            </div>
            {railExpanded && (
              <span className="text-[13px] font-semibold tracking-[-0.01em] truncate">
                {APP_CONFIG.appName}
              </span>
            )}
          </Link>
        </div>

        <nav className="flex-1 flex flex-col gap-1.5 p-2">
          {railItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                className={`relative flex items-center gap-2.5 h-10 rounded-[10px] transition-colors ${
                  railExpanded ? "px-2.5" : "justify-center"
                }`}
                style={{
                  background: active ? "var(--active)" : "transparent",
                  color: active ? "var(--text)" : "var(--text-muted)",
                }}
              >
                {active && (
                  <span
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full"
                    style={{ background: "var(--accent-bright)" }}
                  />
                )}
                <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.85} />
                {railExpanded && <span className="text-[13px] font-medium truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block p-2 border-t" style={{ borderColor: "var(--border)" }}>
          <button
            type="button"
            onClick={() => setRailExpanded((v) => !v)}
            className={`flex w-full h-9 items-center gap-2 rounded-[10px] cursor-pointer transition-colors ${
              railExpanded ? "px-2.5" : "justify-center"
            }`}
            style={{ color: "var(--text-muted)" }}
            title={railExpanded ? "Ciutkan" : "Tampilkan nama ikon"}
          >
            <PanelLeft className="h-4 w-4 shrink-0" />
            {railExpanded && <span className="text-[12px] font-medium truncate">Ciutkan</span>}
          </button>
        </div>
      </aside>

      {/* Desktop Secondary Sidebar */}
      {sidebarOpen && <aside className="thyo-sidebar hidden md:flex">{sidebarContent}</aside>}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          style={{ background: "var(--overlay)" }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="flex h-full w-64 flex-col border-r"
            style={{
              background: "var(--sidebar)",
              borderColor: "var(--border)",
              boxShadow: "var(--drawer-shadow)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="thyo-header">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              aria-label="Toggle menu samping"
              onClick={() => {
                if (window.innerWidth < 768) {
                  setMobileMenuOpen((v) => !v);
                } else {
                  setSidebarOpen((v) => !v);
                }
              }}
              className="flex h-8 w-8 items-center justify-center rounded-lg cursor-pointer transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              {titleIcon}
              <h1 className="text-[14px] font-semibold truncate">{title}</h1>
            </div>
          </div>

          {headerRight && <div className="flex items-center gap-2 shrink-0">{headerRight}</div>}
        </header>

        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
