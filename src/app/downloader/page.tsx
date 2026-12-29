"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Sun,
  Moon,
  Settings,
  ClipboardPaste,
  Download,
  Loader2,
  Trash2,
  ChevronDown,
  Copy,
  Check,
  X,
  Zap,
  Globe,
  Sparkles,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { APP_CONFIG } from "@/lib/config";
import type {
  DownloadHistoryItem,
  DownloaderPlatform,
  DownloaderSettings,
  YoutubeFormat,
  YoutubeServer,
} from "@/lib/types";

const STORAGE_DL_SETTINGS = "zlcoud_dl_settings";
const STORAGE_DL_HISTORY = "zlcoud_dl_history";

const DEFAULT_SETTINGS: DownloaderSettings = {
  defaultPlatform: "youtube",
  defaultYtFormat: "video",
  defaultVideoQuality: "720",
  defaultAudioBitrate: "128KBPS",
};

const VIDEO_QUALITIES = ["144", "240", "360", "480", "720", "1080"];
const AUDIO_BITRATES = ["48KBPS", "128KBPS", "256KBPS"];

interface ApiResult {
  ok: boolean;
  mode?: "demo" | "live";
  platform?: string;
  title?: string;
  sourceUrl?: string;
  duration?: string;
  quality?: string;
  type?: string;
  server?: string;
  downloadUrl?: string | null;
  videoNoWatermarkUrl?: string | null;
  audioMp3Url?: string | null;
  notice?: string;
  error?: string;
}

export default function DownloaderPage() {
  const { theme, toggleTheme, toast } = useApp();
  const [platform, setPlatform] = useState<DownloaderPlatform>("youtube");
  const [url, setUrl] = useState("");
  const [ytServer, setYtServer] = useState<YoutubeServer>("v1");
  const [ytFormat, setYtFormat] = useState<YoutubeFormat>("video");
  const [videoQuality, setVideoQuality] = useState("720");
  const [audioBitrate, setAudioBitrate] = useState("128KBPS");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ApiResult | null>(null);
  const [history, setHistory] = useState<DownloadHistoryItem[]>([]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<DownloaderSettings>(DEFAULT_SETTINGS);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [apiTab, setApiTab] = useState<DownloaderPlatform>("youtube");
  const [copiedCurl, setCopiedCurl] = useState(false);

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem(STORAGE_DL_SETTINGS);
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings) as DownloaderSettings;
        setSettings(parsed);
        setPlatform(parsed.defaultPlatform);
        setYtFormat(parsed.defaultYtFormat);
        setVideoQuality(parsed.defaultVideoQuality);
        setAudioBitrate(parsed.defaultAudioBitrate);
      }
      const savedHistory = localStorage.getItem(STORAGE_DL_HISTORY);
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory) as DownloadHistoryItem[]);
      }
    } catch {
      // ignore
    }
  }, []);

  const updateSettings = (next: DownloaderSettings) => {
    setSettings(next);
    try {
      localStorage.setItem(STORAGE_DL_SETTINGS, JSON.stringify(next));
    } catch {
      // ignore
    }
    toast("Pengaturan downloader disimpan.", "ok");
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text.trim());
        toast("Tautan ditempel dari clipboard.", "ok");
      }
    } catch {
      toast("Izin clipboard ditolak browser. Tempel manual dengan Ctrl+V.", "warn");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      toast("Tempel tautan terlebih dahulu.", "warn");
      return;
    }

    setLoading(true);
    setResult(null);
    try {
      let endpoint = "";
      if (platform === "youtube") {
        const q = ytFormat === "audio" ? audioBitrate : videoQuality;
        endpoint = `/api/downloader/youtube?url=${encodeURIComponent(
          url.trim()
        )}&type=${ytFormat}&quality=${encodeURIComponent(q)}&server=${ytServer}`;
      } else if (platform === "instagram") {
        endpoint = `/api/downloader/instagram?url=${encodeURIComponent(url.trim())}`;
      } else {
        endpoint = `/api/downloader/tiktok?url=${encodeURIComponent(url.trim())}`;
      }

      const res = await fetch(endpoint);
      const data = (await res.json()) as ApiResult;
      setResult(data);

      if (data.ok) {
        const item: DownloadHistoryItem = {
          id: `${Date.now()}`,
          platform,
          url: url.trim(),
          title: data.title || `${platform.toUpperCase()} Media`,
          formatLabel:
            platform === "youtube"
              ? ytFormat === "audio"
                ? `MP3 ${audioBitrate}`
                : `MP4 ${videoQuality}p (${ytServer.toUpperCase()})`
              : platform === "tiktok"
              ? "No Watermark + MP3"
              : "Reels / Post",
          mode: data.mode === "live" ? "live" : "demo",
          createdAt: new Date().toISOString(),
        };
        const updated = [item, ...history].slice(0, 12);
        setHistory(updated);
        try {
          localStorage.setItem(STORAGE_DL_HISTORY, JSON.stringify(updated));
        } catch {
          // ignore
        }
      } else {
        toast(data.error || "Gagal memproses tautan.", "danger");
      }
    } catch {
      toast("Terjadi kesalahan saat menghubungi API downloader.", "danger");
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_DL_HISTORY);
    } catch {
      // ignore
    }
    toast("Riwayat unduhan dibersihkan.", "info");
  };

  const placeholder =
    platform === "youtube"
      ? "https://www.youtube.com/watch?v=..."
      : platform === "instagram"
      ? "https://www.instagram.com/reel/..."
      : "https://www.tiktok.com/@user/video/...";

  const curlExample =
    apiTab === "youtube"
      ? `curl "${APP_CONFIG.appUrl}/api/downloader/youtube?url=https://youtu.be/dQw4w9WgXcQ&type=video&quality=720&server=v1"`
      : apiTab === "instagram"
      ? `curl "${APP_CONFIG.appUrl}/api/downloader/instagram?url=https://www.instagram.com/reel/EXAMPLE/"`
      : `curl "${APP_CONFIG.appUrl}/api/downloader/tiktok?url=https://www.tiktok.com/@user/video/1234567890"`;

  const faqs = [
    {
      q: `Apakah ${APP_CONFIG.domain} gratis?`,
      a: `Ya, seluruh fitur downloader dasar di ${APP_CONFIG.appName} dapat digunakan gratis tanpa wajib membuat akun atau kuota harian ketat.`,
    },
    {
      q: "Apakah videonya ada watermark?",
      a: "Untuk TikTok, sistem dirancang mengambil stream video bersih tanpa watermark sekaligus opsi audio MP3.",
    },
    {
      q: "Kenapa link download kadang kedaluwarsa?",
      a: "Tautan CDN langsung dari YouTube, Instagram, dan TikTok memiliki masa berlaku singkat untuk keamanan. Jika kedaluwarsa, cukup ambil ulang tautannya.",
    },
    {
      q: "Bisa download carousel atau banyak foto sekaligus dari Instagram?",
      a: "Ya, setelah worker backend `yt-dlp` / scraper dihubungkan, respons API mengembalikan array `items` berisi semua media carousel.",
    },
    {
      q: "Riwayat unduhan saya disimpan di mana?",
      a: "Seluruh riwayat unduhan disimpan lokal di browser perangkat kamu (`localStorage`), bukan di server pihak ketiga.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)", color: "var(--text)" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-40 h-14 flex items-center"
        style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}
      >
        <div className="thyo-pub-container w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0 text-[13px]">
            <Link href="/" className="flex items-center gap-1.5 font-semibold shrink-0">
              <ArrowLeft className="h-4 w-4" style={{ color: "var(--text-muted)" }} />
              {APP_CONFIG.domain}
            </Link>
            <span style={{ color: "var(--border)" }}>|</span>
            <span className="font-medium truncate" style={{ color: "var(--text-muted)" }}>
              Downloader
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/free-rdp" className="hidden sm:inline-flex thyo-btn thyo-btn-ghost !py-1.5 !px-3 text-[13px]">
              Workspace
            </Link>
            <Link href="/download" className="hidden sm:inline-flex thyo-btn thyo-btn-ghost !py-1.5 !px-3 text-[13px]">
              Aplikasi Android
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
              className="flex h-9 w-9 items-center justify-center rounded-lg cursor-pointer"
              style={{ color: "var(--text-muted)" }}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              id="open-dl-settings-btn"
              onClick={() => setSettingsOpen(true)}
              aria-label="Buka pengaturan"
              className="flex h-9 w-9 items-center justify-center rounded-lg border cursor-pointer"
              style={{ background: "var(--surface-elevated)", borderColor: "var(--border)", color: "var(--text)" }}
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 py-12 md:py-16">
        <div className="thyo-pub-container max-w-4xl">
          {/* Hero */}
          <div className="max-w-2xl">
            <h1 className="text-[28px] md:text-[38px] font-semibold tracking-[-0.025em] leading-[1.15]">
              Unduh video, foto, dan audio dari YouTube, Instagram, atau TikTok.
            </h1>
            <p className="mt-3 text-[14px] md:text-[15px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Tempel tautan di bawah untuk mengambil file langsung dari browser tanpa memasang aplikasi tambahan.
            </p>
          </div>

          {/* Platform Segmented Tabs */}
          <div
            className="mt-7 inline-flex items-center gap-1 rounded-xl border p-1"
            style={{ background: "var(--rail)", borderColor: "var(--border)" }}
          >
            {(["youtube", "instagram", "tiktok"] as DownloaderPlatform[]).map((p) => {
              const active = platform === p;
              const label = p === "youtube" ? "YouTube" : p === "instagram" ? "Instagram" : "TikTok";
              return (
                <button
                  key={p}
                  type="button"
                  id={`dl-tab-${p}`}
                  onClick={() => {
                    setPlatform(p);
                    setResult(null);
                  }}
                  className="rounded-lg px-4 py-2 text-[13px] font-medium cursor-pointer transition-colors"
                  style={{
                    background: active ? "var(--active)" : "transparent",
                    color: active ? "var(--text)" : "var(--text-muted)",
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Form Card */}
          <form onSubmit={handleSubmit} className="thyo-card mt-4 p-5 md:p-6 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="downloader-url-input" className="text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                Tautan {platform === "youtube" ? "YouTube" : platform === "instagram" ? "Instagram" : "TikTok"}
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="downloader-url-input"
                  type="url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder={placeholder}
                  className="thyo-input flex-1"
                />
                <button
                  type="button"
                  onClick={handlePaste}
                  className="thyo-btn thyo-btn-secondary shrink-0 text-[13px]"
                >
                  <ClipboardPaste className="h-4 w-4" />
                  Tempel dari clipboard
                </button>
              </div>
            </div>

            {platform === "youtube" && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <div className="mb-2 text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                    Server
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setYtServer("v1")}
                      className="rounded-lg border p-2.5 text-left cursor-pointer"
                      style={{
                        background: ytServer === "v1" ? "var(--accent-soft)" : "var(--surface-elevated)",
                        borderColor: ytServer === "v1" ? "var(--accent-border)" : "var(--border)",
                      }}
                    >
                      <div className="text-[13px] font-semibold">V1 · Cepat</div>
                      <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                        Video &amp; audio sudah digabung
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setYtServer("v2")}
                      className="rounded-lg border p-2.5 text-left cursor-pointer"
                      style={{
                        background: ytServer === "v2" ? "var(--accent-soft)" : "var(--surface-elevated)",
                        borderColor: ytServer === "v2" ? "var(--accent-border)" : "var(--border)",
                      }}
                    >
                      <div className="text-[13px] font-semibold">V2 · Lengkap</div>
                      <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                        Metadata detail, bisa tanpa audio
                      </div>
                    </button>
                  </div>
                </div>

                <div>
                  <div className="mb-2 text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                    Format
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setYtFormat("video")}
                      className="rounded-lg border p-2.5 text-[13px] font-medium cursor-pointer"
                      style={{
                        background: ytFormat === "video" ? "var(--accent-soft)" : "var(--surface-elevated)",
                        borderColor: ytFormat === "video" ? "var(--accent-border)" : "var(--border)",
                      }}
                    >
                      Video
                    </button>
                    <button
                      type="button"
                      onClick={() => setYtFormat("audio")}
                      className="rounded-lg border p-2.5 text-[13px] font-medium cursor-pointer"
                      style={{
                        background: ytFormat === "audio" ? "var(--accent-soft)" : "var(--surface-elevated)",
                        borderColor: ytFormat === "audio" ? "var(--accent-border)" : "var(--border)",
                      }}
                    >
                      Audio / MP3
                    </button>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <div className="mb-2 text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                    Kualitas
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(ytFormat === "video" ? VIDEO_QUALITIES : AUDIO_BITRATES).map((opt) => {
                      const active = ytFormat === "video" ? videoQuality === opt : audioBitrate === opt;
                      const label = ytFormat === "video" ? `${opt}p` : opt.replace("KBPS", " kbps");
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            ytFormat === "video" ? setVideoQuality(opt) : setAudioBitrate(opt)
                          }
                          className="rounded-lg border px-3 py-1.5 font-mono text-[12px] font-medium cursor-pointer"
                          style={{
                            background: active ? "var(--accent-soft)" : "var(--surface-elevated)",
                            borderColor: active ? "var(--accent-border)" : "var(--border)",
                            color: active ? "var(--accent-bright)" : "var(--text-muted)",
                          }}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {platform === "instagram" && (
              <div
                className="rounded-lg border px-4 py-3 text-[13px]"
                style={{ background: "var(--surface-elevated)", borderColor: "var(--border)", color: "var(--text-muted)" }}
              >
                Mendukung Reels, Post (foto/carousel), dan IGTV — cukup tempel link, tanpa perlu pilih kualitas.
              </div>
            )}

            {platform === "tiktok" && (
              <div
                className="rounded-lg border px-4 py-3 text-[13px]"
                style={{ background: "var(--surface-elevated)", borderColor: "var(--border)", color: "var(--text-muted)" }}
              >
                Hasilnya berupa video tanpa watermark plus audio MP3-nya — cukup tempel link video TikTok.
              </div>
            )}

            <div>
              <button
                type="submit"
                id="dl-submit-btn"
                disabled={loading}
                className="thyo-btn thyo-btn-primary w-full sm:w-auto"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 tc-spin" />
                    Memproses tautan...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    Ambil tautan unduhan
                  </>
                )}
              </button>
            </div>
          </form>

          {/* API Result Card */}
          {result && (
            <div className="thyo-card tc-fade mt-5 p-5" style={{ borderColor: result.ok ? "var(--accent-border)" : "rgba(239,68,68,0.4)" }}>
              {result.ok ? (
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold text-[15px]">{result.title}</div>
                    <span
                      className="rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold"
                      style={{
                        background: result.mode === "live" ? "var(--ok-soft)" : "var(--warn-soft)",
                        color: result.mode === "live" ? "var(--ok)" : "var(--warn)",
                      }}
                    >
                      {result.mode === "live" ? "LIVE" : "DEMO MODE"}
                    </span>
                  </div>
                  <div className="font-mono text-[12px] break-all" style={{ color: "var(--text-muted)" }}>
                    {result.sourceUrl}
                  </div>
                  {result.notice && (
                    <div
                      className="flex items-start gap-2 rounded-lg border p-3 text-[12px]"
                      style={{ background: "var(--surface-elevated)", borderColor: "var(--border)", color: "var(--text-muted)" }}
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "var(--warn)" }} />
                      <span>{result.notice}</span>
                    </div>
                  )}
                  {result.downloadUrl && (
                    <a
                      href={result.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="thyo-btn thyo-btn-primary w-fit text-[13px]"
                    >
                      <Download className="h-4 w-4" />
                      Unduh Sekarang
                    </a>
                  )}
                </div>
              ) : (
                <div className="text-[13px]" style={{ color: "var(--danger)" }}>
                  {result.error || "Gagal memproses permintaan."}
                </div>
              )}
            </div>
          )}

          {/* Local History */}
          {history.length > 0 && (
            <section className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-[15px] font-semibold">Riwayat di perangkat ini</h2>
                <button
                  type="button"
                  onClick={clearHistory}
                  className="inline-flex items-center gap-1.5 text-[12px] cursor-pointer"
                  style={{ color: "var(--text-muted)" }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Hapus semua
                </button>
              </div>
              <div className="thyo-card divide-y overflow-hidden" style={{ borderColor: "var(--border)" }}>
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 text-[13px]"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold truncate">{item.title}</span>
                        <span
                          className="rounded px-1.5 py-0.5 font-mono text-[10px] uppercase"
                          style={{ background: "var(--surface-elevated)", color: "var(--text-muted)" }}
                        >
                          {item.platform}
                        </span>
                      </div>
                      <div className="truncate font-mono text-[11px]" style={{ color: "var(--text-faint)" }}>
                        {item.url}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 text-[12px]" style={{ color: "var(--text-muted)" }}>
                      <span>{item.formatLabel}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Ringkasan layanan */}
          <section className="mt-14 pt-12" style={{ borderTop: "1px solid var(--border)" }}>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Ringkasan layanan</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { icon: Zap, t: "Siap dalam hitungan detik", d: "Antarmuka ringan tanpa halaman tunggu berlapis." },
                { icon: Globe, t: "Tiga platform di satu form", d: "YouTube, Instagram, dan TikTok langsung dari satu halaman." },
                { icon: Sparkles, t: "Versi bersih tanpa watermark", d: "Mendukung output MP4 jernih serta audio MP3." },
                { icon: ShieldCheck, t: "Tanpa akun dan kuota harian", d: "Riwayat tersimpan privat di perangkat kamu sendiri." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.t} className="thyo-card flex items-start gap-3.5 p-4">
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                      style={{ background: "var(--surface-elevated)", borderColor: "var(--border)", color: "var(--accent-bright)" }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold">{item.t}</div>
                      <p className="mt-0.5 text-[13px]" style={{ color: "var(--text-muted)" }}>
                        {item.d}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Cara pakai */}
          <section className="mt-12 pt-10" style={{ borderTop: "1px solid var(--border)" }}>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Cara pakai</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { n: "1", t: "Tempel tautan", d: "Salin URL video/post dari YouTube, IG, atau TikTok." },
                { n: "2", t: "Pilih format", d: "Atur Video/Audio dan kualitas sesuai kebutuhan." },
                { n: "3", t: "Unduh file", d: "Tekan Ambil tautan unduhan lalu simpan ke perangkat." },
              ].map((step) => (
                <div key={step.n} className="thyo-card p-4">
                  <div className="font-mono text-[12px] font-semibold" style={{ color: "var(--accent-bright)" }}>
                    Langkah {step.n}
                  </div>
                  <div className="mt-1.5 text-[15px] font-semibold">{step.t}</div>
                  <p className="mt-1 text-[13px]" style={{ color: "var(--text-muted)" }}>
                    {step.d}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Single-Open FAQ Accordion */}
          <section className="mt-12 pt-10" style={{ borderTop: "1px solid var(--border)" }}>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Pertanyaan yang sering muncul</h2>
            <div className="mt-5 flex flex-col gap-2.5">
              {faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.q} className="thyo-card overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[14px] font-medium cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 transition-transform"
                        style={{
                          color: "var(--text-muted)",
                          transform: open ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      />
                    </button>
                    {open && (
                      <div
                        className="border-t px-5 py-3.5 text-[13px] leading-relaxed"
                        style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Collapsible Public API Docs */}
          <section className="mt-12 pt-10" style={{ borderTop: "1px solid var(--border)" }}>
            <details className="tc-details thyo-card overflow-hidden">
              <summary className="flex items-center justify-between gap-4 px-5 py-4 text-[15px] font-semibold">
                <span>Dokumentasi API publik</span>
                <ChevronDown className="tc-chev h-4 w-4 shrink-0" style={{ color: "var(--text-muted)" }} />
              </summary>
              <div className="border-t p-5 flex flex-col gap-4" style={{ borderColor: "var(--border)" }}>
                <div className="flex gap-1 rounded-lg border p-1 w-fit" style={{ background: "var(--rail)", borderColor: "var(--border)" }}>
                  {(["youtube", "instagram", "tiktok"] as DownloaderPlatform[]).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setApiTab(tab)}
                      className="rounded-md px-3 py-1.5 text-[12px] font-medium cursor-pointer"
                      style={{
                        background: apiTab === tab ? "var(--active)" : "transparent",
                        color: apiTab === tab ? "var(--text)" : "var(--text-muted)",
                      }}
                    >
                      {tab === "youtube" ? "YouTube" : tab === "instagram" ? "Instagram" : "TikTok"}
                    </button>
                  ))}
                </div>

                <div className="font-mono text-[12px] rounded-lg border p-3" style={{ background: "var(--rail)", borderColor: "var(--border)" }}>
                  <span style={{ color: "var(--ok)" }}>GET</span>{" "}
                  {apiTab === "youtube"
                    ? "/api/downloader/youtube?url=...&type=video|audio&quality=720&server=v1|v2"
                    : apiTab === "instagram"
                    ? "/api/downloader/instagram?url=..."
                    : "/api/downloader/tiktok?url=..."}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[12px]">
                    <thead>
                      <tr className="border-b" style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
                        <th className="py-2 pr-4">Param</th>
                        <th className="py-2 pr-4">Wajib</th>
                        <th className="py-2">Keterangan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: "var(--border)" }}>
                      <tr style={{ borderColor: "var(--border)" }}>
                        <td className="py-2 pr-4 font-mono">url</td>
                        <td className="py-2 pr-4">Ya</td>
                        <td className="py-2" style={{ color: "var(--text-muted)" }}>Tautan penuh platform terkait</td>
                      </tr>
                      {apiTab === "youtube" && (
                        <>
                          <tr style={{ borderColor: "var(--border)" }}>
                            <td className="py-2 pr-4 font-mono">type</td>
                            <td className="py-2 pr-4">Tidak</td>
                            <td className="py-2" style={{ color: "var(--text-muted)" }}>video (default) atau audio</td>
                          </tr>
                          <tr style={{ borderColor: "var(--border)" }}>
                            <td className="py-2 pr-4 font-mono">quality</td>
                            <td className="py-2 pr-4">Tidak</td>
                            <td className="py-2" style={{ color: "var(--text-muted)" }}>144, 240, 360, 480, 720, 1080 atau 48KBPS, 128KBPS, 256KBPS</td>
                          </tr>
                          <tr style={{ borderColor: "var(--border)" }}>
                            <td className="py-2 pr-4 font-mono">server</td>
                            <td className="py-2 pr-4">Tidak</td>
                            <td className="py-2" style={{ color: "var(--text-muted)" }}>v1 (cepat) atau v2 (metadata lengkap)</td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[12px]" style={{ color: "var(--text-muted)" }}>
                    <span>Contoh cURL</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(curlExample);
                        setCopiedCurl(true);
                        setTimeout(() => setCopiedCurl(false), 1800);
                      }}
                      className="inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedCurl ? <Check className="h-3.5 w-3.5" style={{ color: "var(--ok)" }} /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedCurl ? "Disalin" : "Salin"}
                    </button>
                  </div>
                  <pre
                    className="overflow-x-auto rounded-lg border p-3 font-mono text-[11px]"
                    style={{ background: "var(--rail)", borderColor: "var(--border)" }}
                  >
                    {curlExample}
                  </pre>
                </div>
              </div>
            </details>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="thyo-pub-container max-w-4xl flex flex-col gap-1 text-[12px]" style={{ color: "var(--text-muted)" }}>
          <div className="font-medium" style={{ color: "var(--text)" }}>
            {APP_CONFIG.domain} — downloader YouTube, Instagram &amp; TikTok.
          </div>
          <div>Gunakan hanya untuk konten yang berhak kamu unduh, dan hormati hak cipta pembuatnya.</div>
        </div>
      </footer>

      {/* Right-Side Settings Drawer */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end backdrop-blur-sm"
          style={{ background: "var(--overlay)" }}
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="tc-fade flex h-full w-full max-w-xs flex-col border-l p-5"
            style={{
              background: "var(--card)",
              borderColor: "var(--border)",
              boxShadow: "var(--drawer-shadow)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--border)" }}>
              <h2 className="text-[16px] font-semibold">Pengaturan</h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="rounded-lg p-1 cursor-pointer"
                style={{ color: "var(--text-muted)" }}
                aria-label="Tutup pengaturan"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-4 text-[13px]">
              <div>
                <label className="mb-1.5 block text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                  Platform default
                </label>
                <select
                  value={settings.defaultPlatform}
                  onChange={(e) =>
                    updateSettings({
                      ...settings,
                      defaultPlatform: e.target.value as DownloaderPlatform,
                    })
                  }
                  className="thyo-input"
                >
                  <option value="youtube">YouTube</option>
                  <option value="instagram">Instagram</option>
                  <option value="tiktok">TikTok</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                  Format YouTube default
                </label>
                <select
                  value={settings.defaultYtFormat}
                  onChange={(e) =>
                    updateSettings({
                      ...settings,
                      defaultYtFormat: e.target.value as YoutubeFormat,
                    })
                  }
                  className="thyo-input"
                >
                  <option value="video">Video</option>
                  <option value="audio">Audio / MP3</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                  Kualitas video default
                </label>
                <select
                  value={settings.defaultVideoQuality}
                  onChange={(e) =>
                    updateSettings({
                      ...settings,
                      defaultVideoQuality: e.target.value,
                    })
                  }
                  className="thyo-input"
                >
                  {VIDEO_QUALITIES.map((q) => (
                    <option key={q} value={q}>
                      {q}p
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                  Bitrate audio default
                </label>
                <select
                  value={settings.defaultAudioBitrate}
                  onChange={(e) =>
                    updateSettings({
                      ...settings,
                      defaultAudioBitrate: e.target.value,
                    })
                  }
                  className="thyo-input"
                >
                  {AUDIO_BITRATES.map((b) => (
                    <option key={b} value={b}>
                      {b.replace("KBPS", " kbps")}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
