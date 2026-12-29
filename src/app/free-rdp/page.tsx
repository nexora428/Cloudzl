"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Lock,
  ArrowRight,
  Home,
  BookOpen,
  LayoutGrid,
  Monitor,
  Rocket,
  MessageSquare,
  Settings,
  Play,
  Square,
  Copy,
  Check,
  Download,
  Terminal,
  Shield,
  Send,
  LogOut,
  Trash2,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/components/AppProvider";
import { OsIcon } from "@/components/OsIcons";
import { APP_CONFIG } from "@/lib/config";
import { OS_CATALOG, generateRdpContent } from "@/lib/rdp-data";
import type { ChatMessage, CloudInstance, OsFamily } from "@/lib/types";

type WorkspaceTab = "ringkasan" | "zlpanel" | "provisioning" | "komunitas" | "pengaturan";

const STORAGE_INSTANCES = "zlcoud_instances";
const STORAGE_CHAT = "zlcoud_chat";

const SEED_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    author: "Admin ZLCOUD",
    role: "admin",
    content: "Selamat datang di ruang komunitas ZLCOUD! Chat ini berjalan secara lokal (demo) sampai database dihubungkan.",
    timestamp: "09:00",
  },
  {
    id: "m2",
    author: "Raka_Dev",
    role: "member",
    content: "Tips buat Ubuntu XFCE: aktifkan Sticky Port di ZLPanel biar alamat SSH gak berubah pas restart.",
    timestamp: "09:14",
  },
];

function randomPass(len = 12) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#";
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function WorkspaceInner() {
  const searchParams = useSearchParams();
  const { user, hydrated, openAuth, logout, adFree, openAdFree, toast } = useApp();

  const [tab, setTab] = useState<WorkspaceTab>("ringkasan");
  const [slot, setSlot] = useState<1 | 2 | 3>(1);
  const [selectedOs, setSelectedOs] = useState<OsFamily>("windows");
  const [edition, setEdition] = useState(OS_CATALOG[0].editions[0]);
  const [passMode, setPassMode] = useState<"auto" | "custom">("auto");
  const [customPass, setCustomPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [patToken, setPatToken] = useState("");
  const [patValid, setPatValid] = useState<boolean | null>(null);
  const [instances, setInstances] = useState<Record<string, CloudInstance>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Fork Mode state
  const [forkOs, setForkOs] = useState<OsFamily>("windows");
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [forkDispatched, setForkDispatched] = useState(false);

  // Community Chat state
  const [messages, setMessages] = useState<ChatMessage[]>(SEED_MESSAGES);
  const [chatInput, setChatInput] = useState("");

  useEffect(() => {
    const t = searchParams.get("tab");
    if (t === "zlpanel" || t === "provisioning" || t === "komunitas" || t === "pengaturan") {
      setTab(t);
    }
    const osParam = searchParams.get("os") as OsFamily | null;
    if (osParam && OS_CATALOG.some((o) => o.id === osParam)) {
      setSelectedOs(osParam);
      const found = OS_CATALOG.find((o) => o.id === osParam);
      if (found) setEdition(found.editions[0]);
    }
  }, [searchParams]);

  useEffect(() => {
    try {
      const savedInst = localStorage.getItem(STORAGE_INSTANCES);
      if (savedInst) setInstances(JSON.parse(savedInst));
      const savedChat = localStorage.getItem(STORAGE_CHAT);
      if (savedChat) setMessages(JSON.parse(savedChat));
    } catch {
      // ignore
    }
  }, []);

  const persistInstances = (next: Record<string, CloudInstance>) => {
    setInstances(next);
    try {
      localStorage.setItem(STORAGE_INSTANCES, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const activeOsInfo = OS_CATALOG.find((o) => o.id === selectedOs) || OS_CATALOG[0];
  const currentInst = instances[String(slot)] || null;

  const handleOsSelect = (os: OsFamily) => {
    setSelectedOs(os);
    const info = OS_CATALOG.find((o) => o.id === os);
    if (info) setEdition(info.editions[0]);
  };

  const handleValidatePat = () => {
    if (!patToken.trim() || patToken.trim().length < 8) {
      setPatValid(false);
      toast("Token GitHub minimal 8 karakter (simulasi lokal).", "warn");
      return;
    }
    setPatValid(true);
    toast("GitHub PAT tervalidasi (simulasi demo lokal).", "ok");
  };

  const handleStartServer = () => {
    const pass =
      passMode === "custom" && customPass.trim().length >= 6
        ? customPass.trim()
        : randomPass(14);
    const port = activeOsInfo.defaultPort + slot * 1000;
    const host = `node-0${slot}.${APP_CONFIG.domain}`;

    const bootingInst: CloudInstance = {
      id: `inst_${slot}_${Date.now()}`,
      slot,
      os: selectedOs,
      edition,
      status: "booting",
      protocol: activeOsInfo.protocol,
      host,
      port,
      username: activeOsInfo.defaultUser,
      password: pass,
      stickyPort: true,
      watchdog: true,
      startedAt: new Date().toISOString(),
      uptimeSeconds: 0,
      logs: [
        `[${new Date().toLocaleTimeString("id-ID")}] Memicu runner slot #${slot} (${edition})...`,
        `[${new Date().toLocaleTimeString("id-ID")}] Menyiapkan jaringan virtual & enkripsi TLS...`,
      ],
    };

    const next = { ...instances, [String(slot)]: bootingInst };
    persistInstances(next);

    window.setTimeout(() => {
      const readyInst: CloudInstance = {
        ...bootingInst,
        status: "ready",
        logs: [
          ...bootingInst.logs,
          `[${new Date().toLocaleTimeString("id-ID")}] Membuka port ${activeOsInfo.protocol} ${port}...`,
          `[${new Date().toLocaleTimeString("id-ID")}] Watchdog 24/7 aktif — Server Ready!`,
          `[${new Date().toLocaleTimeString("id-ID")}] (Catatan: Ini simulasi lokal tanpa VPS backend)`,
        ],
      };
      persistInstances({ ...next, [String(slot)]: readyInst });
      toast(`Slot #${slot} (${edition}) siap digunakan!`, "ok");
    }, 1800);
  };

  const handleStopServer = () => {
    if (!currentInst) return;
    const updated: CloudInstance = {
      ...currentInst,
      status: "stopped",
      logs: [
        ...currentInst.logs,
        `[${new Date().toLocaleTimeString("id-ID")}] Sesi slot #${slot} dihentikan oleh pengguna.`,
      ],
    };
    persistInstances({ ...instances, [String(slot)]: updated });
    toast(`Slot #${slot} dihentikan.`, "info");
  };

  const toggleField = (field: "stickyPort" | "watchdog") => {
    if (!currentInst) return;
    const updated = { ...currentInst, [field]: !currentInst[field] };
    persistInstances({ ...instances, [String(slot)]: updated });
    toast(
      `${field === "stickyPort" ? "Sticky Port" : "Watchdog 24/7"} ${
        updated[field] ? "diaktifkan" : "dinonaktifkan"
      }.`,
      "info"
    );
  };

  const copyText = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast("Disalin ke clipboard.", "ok");
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleDownloadRdp = (inst: CloudInstance) => {
    const content = generateRdpContent({
      host: inst.host,
      port: inst.port,
      username: inst.username,
      edition: inst.edition,
    });
    const blob = new Blob([content], { type: "application/x-rdp" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `zlcoud-slot-${inst.slot}.rdp`;
    a.click();
    URL.revokeObjectURL(url);
    toast("File .RDP berhasil diunduh.", "ok");
  };

  const workflowYaml = `name: ZLCOUD Runner (${forkOs.toUpperCase()})
on:
  workflow_dispatch:

jobs:
  runner:
    runs-on: ${forkOs === "windows" ? "windows-latest" : forkOs === "macos" ? "macos-latest" : "ubuntu-latest"}
    timeout-minutes: 360
    steps:
      - uses: actions/checkout@v4
      - name: Initialize ${APP_CONFIG.appName} Session
        env:
          TICKET_ID: \${{ secrets.ZLCOUD_TICKET_ID }}
          TELEGRAM_CHAT_ID: \${{ secrets.TELEGRAM_CHAT_ID }}
        run: |
          echo "Placeholder workflow untuk ${forkOs}"
          echo "Hubungkan script tunnel & provisioning di tahap backend."`;

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const msg: ChatMessage = {
      id: `${Date.now()}`,
      author: user?.name || "Pengguna",
      role: "member",
      content: chatInput.trim(),
      timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    };
    const next = [...messages, msg];
    setMessages(next);
    setChatInput("");
    try {
      localStorage.setItem(STORAGE_CHAT, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const activeCount = Object.values(instances).filter(
    (i) => i.status === "ready" || i.status === "booting"
  ).length;

  // Unauthenticated Auth Gate (exact match to thyo.cloud /free-rdp)
  if (!hydrated || !user) {
    return (
      <AppShell
        title="Workspace"
        titleIcon={<Lock className="h-4 w-4" style={{ color: "var(--text-muted)" }} />}
        sidebarTitle={APP_CONFIG.appName}
        sidebarLinks={[
          { label: "Beranda", href: "/", icon: <Home className="h-4 w-4" /> },
          { label: "Panduan", href: "/docs", icon: <BookOpen className="h-4 w-4" /> },
          { label: "Dukungan", href: "/free-rdp", active: true, icon: <MessageSquare className="h-4 w-4" /> },
        ]}
      >
        <div className="flex h-full min-h-[500px] items-center justify-center p-6">
          <div className="thyo-card tc-fade flex w-full max-w-sm flex-col items-center p-7 text-center">
            <div
              className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border"
              style={{
                background: "var(--danger-soft)",
                borderColor: "rgba(239, 68, 68, 0.3)",
                color: "var(--danger)",
              }}
            >
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="text-[18px] font-semibold">Session expired</h2>
            <p className="mt-1.5 text-[13px]" style={{ color: "var(--text-muted)" }}>
              Sign in again to continue.
            </p>
            <div className="mt-6 flex w-full flex-col gap-2">
              <button
                type="button"
                id="workspace-signin-btn"
                onClick={openAuth}
                className="thyo-btn thyo-btn-primary w-full text-[13px]"
              >
                Sign in again
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link href="/" className="thyo-btn thyo-btn-ghost w-full text-[13px]">
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      title={
        tab === "ringkasan"
          ? "Ringkasan Workspace"
          : tab === "zlpanel"
          ? `${APP_CONFIG.panelName} (Mode Fast)`
          : tab === "provisioning"
          ? "Deploy Server (Mode Fork)"
          : tab === "komunitas"
          ? "Komunitas"
          : "Pengaturan Akun"
      }
      titleIcon={<Monitor className="h-4 w-4" style={{ color: "var(--accent-bright)" }} />}
      sidebarTitle={APP_CONFIG.appName}
      sidebarLinks={[
        { label: "Ringkasan", active: tab === "ringkasan", onClick: () => setTab("ringkasan"), icon: <LayoutGrid className="h-4 w-4" /> },
        { label: APP_CONFIG.panelName, active: tab === "zlpanel", onClick: () => setTab("zlpanel"), icon: <Monitor className="h-4 w-4" /> },
        { label: "Deploy Server", active: tab === "provisioning", onClick: () => setTab("provisioning"), icon: <Rocket className="h-4 w-4" /> },
        { label: "Komunitas", active: tab === "komunitas", onClick: () => setTab("komunitas"), icon: <MessageSquare className="h-4 w-4" /> },
        { label: "Panduan", href: "/docs", icon: <BookOpen className="h-4 w-4" /> },
        { label: "Pengaturan", active: tab === "pengaturan", onClick: () => setTab("pengaturan"), icon: <Settings className="h-4 w-4" /> },
      ]}
      headerRight={
        <span
          className="hidden sm:inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px]"
          style={{
            background: "var(--warn-soft)",
            borderColor: "rgba(245, 158, 11, 0.3)",
            color: "var(--warn)",
          }}
        >
          Demo Lokal (No DB)
        </span>
      }
    >
      <div className="mx-auto max-w-5xl p-5 md:p-7 flex flex-col gap-6">
        {/* RINGKASAN */}
        {tab === "ringkasan" && (
          <div className="tc-fade flex flex-col gap-6">
            <div>
              <h2 className="text-[22px] font-semibold tracking-[-0.02em]">
                Halo, {user.name}
              </h2>
              <p className="mt-1 text-[13px]" style={{ color: "var(--text-muted)" }}>
                Pilih sistem operasi, jalankan sesi, dan pantau terminal dari satu tempat.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="thyo-card p-5">
                <div className="text-[12px]" style={{ color: "var(--text-muted)" }}>Slot Runner Aktif</div>
                <div className="mt-2 font-mono text-[24px] font-semibold">
                  {activeCount} <span className="text-[14px]" style={{ color: "var(--text-faint)" }}>/ 3</span>
                </div>
              </div>
              <div className="thyo-card p-5">
                <div className="text-[12px]" style={{ color: "var(--text-muted)" }}>Status Jalur Privat</div>
                <div className="mt-2 text-[16px] font-semibold" style={{ color: adFree.active ? "var(--ok)" : "var(--text)" }}>
                  {adFree.active ? "Aktif (Tanpa Iklan)" : "Standar (Gratis)"}
                </div>
              </div>
              <div className="thyo-card p-5">
                <div className="text-[12px]" style={{ color: "var(--text-muted)" }}>Mode Penyimpanan</div>
                <div className="mt-2 text-[16px] font-semibold" style={{ color: "var(--warn)" }}>
                  Local Demo
                </div>
              </div>
            </div>

            <div className="thyo-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-[16px] font-semibold">Windows / Ubuntu / macOS / Cloud Games</h3>
                <p className="mt-1 text-[13px]" style={{ color: "var(--text-muted)" }}>
                  Jalankan instance simulasi dengan IP:Port, file .RDP, dan Live Terminal di {APP_CONFIG.panelName}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTab("zlpanel")}
                className="thyo-btn thyo-btn-primary shrink-0 text-[13px]"
              >
                Buka {APP_CONFIG.panelName}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link href="/downloader" className="thyo-card flex items-center justify-between p-4 text-[14px] font-medium hover:border-[#3b82f666]">
                <span>Downloader Media (YT / IG / TikTok)</span>
                <ArrowRight className="h-4 w-4" style={{ color: "var(--text-muted)" }} />
              </Link>
              <button
                type="button"
                onClick={() => {
                  handleOsSelect("games");
                  setTab("zlpanel");
                }}
                className="thyo-card flex items-center justify-between p-4 text-[14px] font-medium cursor-pointer hover:border-[#3b82f666]"
              >
                <span>Steam Games &amp; Minecraft Sandbox</span>
                <ArrowRight className="h-4 w-4" style={{ color: "var(--text-muted)" }} />
              </button>
            </div>
          </div>
        )}

        {/* ZLPANEL (FAST MODE) */}
        {tab === "zlpanel" && (
          <div className="tc-fade flex flex-col gap-5">
            {/* Slot Runner Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                className="inline-flex items-center gap-1 rounded-xl border p-1"
                style={{ background: "var(--rail)", borderColor: "var(--border)" }}
              >
                {([1, 2, 3] as const).map((s) => {
                  const inst = instances[String(s)];
                  const online = inst?.status === "ready";
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className="flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-[13px] font-medium cursor-pointer"
                      style={{
                        background: slot === s ? "var(--active)" : "transparent",
                        color: slot === s ? "var(--text)" : "var(--text-muted)",
                      }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: online ? "var(--ok)" : inst?.status === "booting" ? "var(--warn)" : "var(--text-faint)" }}
                      />
                      Slot {s}
                    </button>
                  );
                })}
              </div>

              <div className="text-[12px]" style={{ color: "var(--text-muted)" }}>
                Simulasi panel lengkap · Backend VPS di-skip (lihat <code className="font-mono">SKIPPED_LOG.md</code>)
              </div>
            </div>

            {/* OS Selector */}
            <div className="thyo-card p-5 flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {OS_CATALOG.map((item) => {
                  const active = selectedOs === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleOsSelect(item.id)}
                      className="flex items-center gap-2.5 rounded-xl border p-3 text-left cursor-pointer transition-colors"
                      style={{
                        background: active ? "var(--accent-soft)" : "var(--surface-elevated)",
                        borderColor: active ? "var(--accent-border)" : "var(--border)",
                      }}
                    >
                      <OsIcon os={item.id} className="h-5 w-5 shrink-0" />
                      <div className="min-w-0">
                        <div className="truncate text-[13px] font-semibold">{item.label}</div>
                        <div className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
                          {item.protocol}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                    Edisi Sistem
                  </label>
                  <select
                    value={edition}
                    onChange={(e) => setEdition(e.target.value)}
                    className="thyo-input"
                  >
                    {activeOsInfo.editions.map((ed) => (
                      <option key={ed} value={ed}>
                        {ed}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                    Mode Password
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPassMode("auto")}
                      className="flex-1 rounded-lg border py-2 text-[13px] font-medium cursor-pointer"
                      style={{
                        background: passMode === "auto" ? "var(--accent-soft)" : "var(--surface-elevated)",
                        borderColor: passMode === "auto" ? "var(--accent-border)" : "var(--border)",
                      }}
                    >
                      Auto
                    </button>
                    <button
                      type="button"
                      onClick={() => setPassMode("custom")}
                      className="flex-1 rounded-lg border py-2 text-[13px] font-medium cursor-pointer"
                      style={{
                        background: passMode === "custom" ? "var(--accent-soft)" : "var(--surface-elevated)",
                        borderColor: passMode === "custom" ? "var(--accent-border)" : "var(--border)",
                      }}
                    >
                      Customize
                    </button>
                  </div>
                  {passMode === "custom" && (
                    <input
                      type="text"
                      value={customPass}
                      onChange={(e) => setCustomPass(e.target.value)}
                      placeholder="Password minimal 6 karakter"
                      className="thyo-input mt-2 font-mono text-[13px]"
                    />
                  )}
                </div>
              </div>

              {/* Optional GitHub PAT Validation */}
              <div className="border-t pt-4" style={{ borderColor: "var(--border)" }}>
                <label className="mb-1.5 block text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                  GitHub Personal Access Token (opsional · simulasi validasi)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="password"
                    value={patToken}
                    onChange={(e) => setPatToken(e.target.value)}
                    placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                    className="thyo-input flex-1 font-mono text-[13px]"
                  />
                  <button
                    type="button"
                    onClick={handleValidatePat}
                    className="thyo-btn thyo-btn-secondary shrink-0 text-[13px]"
                  >
                    Validasi PAT
                  </button>
                </div>
                {patValid !== null && (
                  <p className="mt-1.5 text-[12px]" style={{ color: patValid ? "var(--ok)" : "var(--danger)" }}>
                    {patValid
                      ? "✓ Token valid (simulasi lokal). Tidak dikirim ke server mana pun."
                      : "Token terlalu pendek."}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  id="start-instance-btn"
                  disabled={currentInst?.status === "booting"}
                  onClick={handleStartServer}
                  className="thyo-btn thyo-btn-primary text-[13px]"
                >
                  {currentInst?.status === "booting" ? (
                    <>
                      <Loader2 className="h-4 w-4 tc-spin" />
                      Menyiapkan Instance...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />
                      Start {edition}
                    </>
                  )}
                </button>

                {currentInst?.status === "ready" && (
                  <button
                    type="button"
                    onClick={handleStopServer}
                    className="thyo-btn thyo-btn-danger text-[13px]"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                    Stop Slot {slot}
                  </button>
                )}
              </div>
            </div>

            {/* Server Ready Card */}
            {currentInst && currentInst.status === "ready" && (
              <div className="thyo-card tc-fade p-5 flex flex-col gap-4" style={{ borderColor: "var(--ok)" }}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--ok)" }} />
                    <span className="text-[15px] font-semibold">Server Ready · Slot {currentInst.slot}</span>
                    <span className="rounded px-2 py-0.5 font-mono text-[11px]" style={{ background: "var(--ok-soft)", color: "var(--ok)" }}>
                      {currentInst.protocol}
                    </span>
                  </div>

                  {currentInst.protocol === "RDP" && (
                    <button
                      type="button"
                      onClick={() => handleDownloadRdp(currentInst)}
                      className="thyo-btn thyo-btn-primary !py-1.5 !px-3 text-[12px]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Unduh .RDP
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { key: "host", label: "IP / Host:Port", value: `${currentInst.host}:${currentInst.port}` },
                    { key: "user", label: "Username", value: currentInst.username },
                    { key: "pass", label: "Password", value: showPass ? currentInst.password : "••••••••••••" },
                  ].map((field) => (
                    <div
                      key={field.key}
                      className="rounded-lg border p-3"
                      style={{ background: "var(--rail)", borderColor: "var(--border)" }}
                    >
                      <div className="text-[11px]" style={{ color: "var(--text-faint)" }}>
                        {field.label}
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <span className="font-mono text-[12px] truncate">{field.value}</span>
                        <div className="flex items-center gap-1 shrink-0">
                          {field.key === "pass" && (
                            <button
                              type="button"
                              onClick={() => setShowPass((v) => !v)}
                              className="cursor-pointer opacity-75 hover:opacity-100"
                              aria-label="Lihat password"
                            >
                              {showPass ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              copyText(
                                field.key,
                                field.key === "pass" ? currentInst.password : field.value
                              )
                            }
                            className="cursor-pointer opacity-75 hover:opacity-100"
                            aria-label={`Salin ${field.label}`}
                          >
                            {copiedKey === field.key ? (
                              <Check className="h-3.5 w-3.5" style={{ color: "var(--ok)" }} />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => toggleField("stickyPort")}
                    className="thyo-btn thyo-btn-secondary !py-1.5 !px-3 text-[12px]"
                  >
                    Sticky Port: {currentInst.stickyPort ? "ON" : "OFF"}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleField("watchdog")}
                    className="thyo-btn thyo-btn-secondary !py-1.5 !px-3 text-[12px]"
                  >
                    Watchdog 24/7: {currentInst.watchdog ? "ON" : "OFF"}
                  </button>
                </div>
              </div>
            )}

            {/* Live Terminal Logs */}
            {currentInst && (
              <div className="thyo-card overflow-hidden">
                <div
                  className="flex items-center gap-2 border-b px-4 py-2.5 text-[12px] font-medium"
                  style={{ background: "var(--rail)", borderColor: "var(--border)" }}
                >
                  <Terminal className="h-3.5 w-3.5" style={{ color: "var(--accent-bright)" }} />
                  Live Terminal — Slot {currentInst.slot}
                </div>
                <div
                  className="max-h-56 overflow-y-auto p-4 font-mono text-[12px] leading-relaxed flex flex-col gap-1"
                  style={{ background: "#0b0f16", color: "#d1d5db" }}
                >
                  {currentInst.logs.map((line, i) => (
                    <div key={`${i}-${line}`}>{line}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* PROVISIONING (FORK MODE) */}
        {tab === "provisioning" && (
          <div className="tc-fade flex flex-col gap-5">
            <div className="thyo-card p-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-[17px] font-semibold">Deploy Server (Fork Mode)</h3>
                  <p className="mt-1 text-[13px]" style={{ color: "var(--text-muted)" }}>
                    Buat tiket deployment dan salin workflow `.github/workflows/build.yml` ke repository GitHub kamu.
                  </p>
                </div>
                <select
                  value={forkOs}
                  onChange={(e) => setForkOs(e.target.value as OsFamily)}
                  className="thyo-input w-auto text-[13px]"
                >
                  {OS_CATALOG.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const id = `ZLC-${Math.floor(1000 + Math.random() * 9000)}-DEMO`;
                    setTicketId(id);
                    setForkDispatched(false);
                    toast(`Tiket ${id} berhasil dibuat (lokal).`, "ok");
                  }}
                  className="thyo-btn thyo-btn-primary text-[13px]"
                >
                  Generate Tiket Deployment
                </button>
                {ticketId && (
                  <button
                    type="button"
                    onClick={() => {
                      setForkDispatched(true);
                      toast("Simulasi trigger GitHub Actions dijalankan.", "ok");
                    }}
                    className="thyo-btn thyo-btn-secondary text-[13px]"
                  >
                    Simulasikan Run Workflow
                  </button>
                )}
              </div>

              {ticketId && (
                <div
                  className="rounded-lg border p-3.5 font-mono text-[12px] flex items-center justify-between gap-2"
                  style={{ background: "var(--rail)", borderColor: "var(--border)" }}
                >
                  <span>Ticket ID: <strong>{ticketId}</strong></span>
                  <button
                    type="button"
                    onClick={() => copyText("ticket", ticketId)}
                    className="cursor-pointer"
                  >
                    {copiedKey === "ticket" ? <Check className="h-4 w-4" style={{ color: "var(--ok)" }} /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              )}

              <div>
                <div className="mb-1.5 flex items-center justify-between text-[12px]" style={{ color: "var(--text-muted)" }}>
                  <span>.github/workflows/build.yml</span>
                  <button
                    type="button"
                    onClick={() => copyText("yaml", workflowYaml)}
                    className="inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === "yaml" ? <Check className="h-3.5 w-3.5" style={{ color: "var(--ok)" }} /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedKey === "yaml" ? "Disalin" : "Salin YAML"}
                  </button>
                </div>
                <pre
                  className="overflow-x-auto rounded-lg border p-4 font-mono text-[12px]"
                  style={{ background: "#0b0f16", borderColor: "var(--border)", color: "#e2e8f0" }}
                >
                  {workflowYaml}
                </pre>
              </div>

              {forkDispatched && (
                <div
                  className="flex items-start gap-2.5 rounded-lg border p-3.5 text-[13px]"
                  style={{ background: "var(--ok-soft)", borderColor: "rgba(34,197,94,0.3)", color: "var(--ok)" }}
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    Simulasi dispatch berhasil! Pada produksi asli, kredensial dikirim otomatis ke Telegram Bot ({APP_CONFIG.telegramAdminHandle}).
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* KOMUNITAS */}
        {tab === "komunitas" && (
          <div className="tc-fade flex flex-col gap-4">
            <div className="thyo-card flex flex-col overflow-hidden min-h-[420px]">
              <div
                className="flex items-center justify-between border-b px-5 py-3"
                style={{ background: "var(--rail)", borderColor: "var(--border)" }}
              >
                <div className="text-[14px] font-semibold">Chat Komunitas {APP_CONFIG.appName}</div>
                <span className="font-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
                  Local Demo Chat
                </span>
              </div>

              <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
                {messages.map((m) => (
                  <div key={m.id} className="rounded-xl border p-3.5" style={{ background: "var(--surface-elevated)", borderColor: "var(--border)" }}>
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <div className="flex items-center gap-2 font-semibold">
                        <span>{m.author}</span>
                        {m.role === "admin" && (
                          <span className="rounded px-1.5 py-0.5 font-mono text-[10px]" style={{ background: "var(--accent-soft)", color: "var(--accent-bright)" }}>
                            ADMIN
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[11px]" style={{ color: "var(--text-faint)" }}>
                        {m.timestamp}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px]" style={{ color: "var(--text-muted)" }}>
                      {m.content}
                    </p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendChat} className="flex gap-2 border-t p-3" style={{ borderColor: "var(--border)" }}>
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Tulis pesan ke komunitas..."
                  className="thyo-input flex-1 text-[13px]"
                />
                <button type="submit" className="thyo-btn thyo-btn-primary shrink-0 text-[13px]">
                  <Send className="h-4 w-4" />
                  Kirim
                </button>
              </form>
            </div>
          </div>
        )}

        {/* PENGATURAN */}
        {tab === "pengaturan" && (
          <div className="tc-fade flex flex-col gap-4 max-w-xl">
            <div className="thyo-card p-6 flex flex-col gap-4">
              <h3 className="text-[16px] font-semibold">Profil Akun</h3>
              <div className="text-[13px] flex flex-col gap-1.5" style={{ color: "var(--text-muted)" }}>
                <div>Nama: <strong style={{ color: "var(--text)" }}>{user.name}</strong></div>
                <div>Email: <strong style={{ color: "var(--text)" }}>{user.email}</strong></div>
                <div>Metode Login: <strong style={{ color: "var(--text)" }}>{user.provider.toUpperCase()} (Demo Lokal)</strong></div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <button type="button" onClick={openAdFree} className="thyo-btn thyo-btn-secondary text-[13px]">
                  <Shield className="h-4 w-4" />
                  {adFree.active ? "Kelola Jalur Privat" : "Aktifkan Mode Tanpa Iklan"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem(STORAGE_INSTANCES);
                    localStorage.removeItem(STORAGE_CHAT);
                    setInstances({});
                    setMessages(SEED_MESSAGES);
                    toast("Data demo lokal direset.", "info");
                  }}
                  className="thyo-btn thyo-btn-secondary text-[13px]"
                >
                  <Trash2 className="h-4 w-4" />
                  Reset Data Demo
                </button>
                <button type="button" onClick={logout} className="thyo-btn thyo-btn-danger text-[13px]">
                  <LogOut className="h-4 w-4" />
                  Keluar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}

export default function FreeRdpPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center" style={{ background: "var(--bg)", color: "var(--text-muted)" }}>
          Memuat Workspace...
        </div>
      }
    >
      <WorkspaceInner />
    </Suspense>
  );
}
