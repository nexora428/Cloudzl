"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { AdFreeState, ThemeMode, ToastItem, UserProfile } from "@/lib/types";
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from "lucide-react";

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  user: UserProfile | null;
  hydrated: boolean;
  loginWithEmail: (email: string, password: string) => void;
  loginWithProvider: (provider: "google" | "github") => void;
  logout: () => void;
  adFree: AdFreeState;
  activateAdFreeCode: (code: string) => { ok: boolean; message: string };
  authOpen: boolean;
  openAuth: () => void;
  closeAuth: () => void;
  adFreeOpen: boolean;
  openAdFree: () => void;
  closeAdFree: () => void;
  archOpen: boolean;
  openArch: () => void;
  closeArch: () => void;
  toast: (message: string, tone?: ToastItem["tone"]) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_THEME = "zlcoud_theme";
const STORAGE_USER = "zlcoud_user";
const STORAGE_ADFREE = "zlcoud_adfree";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [adFree, setAdFree] = useState<AdFreeState>({
    active: false,
    plan: null,
    code: null,
    expiresAt: null,
  });
  const [hydrated, setHydrated] = useState(false);

  const [authOpen, setAuthOpen] = useState(false);
  const [adFreeOpen, setAdFreeOpen] = useState(false);
  const [archOpen, setArchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const applyThemeToDom = useCallback((mode: ThemeMode) => {
    const html = document.documentElement;
    html.setAttribute("data-theme", mode);
    if (mode === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, []);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(STORAGE_THEME) as ThemeMode | null;
      const initialTheme: ThemeMode = savedTheme === "light" ? "light" : "dark";
      setThemeState(initialTheme);
      applyThemeToDom(initialTheme);

      const savedUser = localStorage.getItem(STORAGE_USER);
      if (savedUser) {
        setUser(JSON.parse(savedUser) as UserProfile);
      }

      const savedAdFree = localStorage.getItem(STORAGE_ADFREE);
      if (savedAdFree) {
        setAdFree(JSON.parse(savedAdFree) as AdFreeState);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, [applyThemeToDom]);

  const toast = useCallback((message: string, tone: ToastItem["tone"] = "info") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
  }, []);

  const setTheme = useCallback(
    (mode: ThemeMode) => {
      setThemeState(mode);
      applyThemeToDom(mode);
      try {
        localStorage.setItem(STORAGE_THEME, mode);
      } catch {
        // ignore
      }
    },
    [applyThemeToDom]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const persistUser = useCallback((profile: UserProfile | null) => {
    setUser(profile);
    try {
      if (profile) {
        localStorage.setItem(STORAGE_USER, JSON.stringify(profile));
      } else {
        localStorage.removeItem(STORAGE_USER);
      }
    } catch {
      // ignore
    }
  }, []);

  const loginWithEmail = useCallback(
    (email: string, _password: string) => {
      const cleanEmail = email.trim().toLowerCase();
      const rawName = cleanEmail.split("@")[0] || "Pengguna";
      const displayName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
      const profile: UserProfile = {
        id: `usr_${btoa(cleanEmail).replace(/=/g, "").slice(0, 10)}`,
        name: displayName,
        email: cleanEmail,
        provider: "email",
        avatarInitial: displayName.charAt(0).toUpperCase(),
        createdAt: new Date().toISOString(),
      };
      persistUser(profile);
      setAuthOpen(false);
      toast(`Berhasil masuk sebagai ${displayName} (Mode Demo Lokal)`, "ok");
    },
    [persistUser, toast]
  );

  const loginWithProvider = useCallback(
    (provider: "google" | "github") => {
      const label = provider === "google" ? "Google" : "GitHub";
      const profile: UserProfile = {
        id: `usr_${provider}_demo`,
        name: provider === "google" ? "Akun Google Demo" : "Dev GitHub Demo",
        email: provider === "google" ? "demo@gmail.com" : "dev@github.local",
        provider,
        avatarInitial: provider === "google" ? "G" : "D",
        createdAt: new Date().toISOString(),
      };
      persistUser(profile);
      setAuthOpen(false);
      toast(`Masuk dengan ${label} (Simulasi Lokal tanpa OAuth server)`, "ok");
    },
    [persistUser, toast]
  );

  const logout = useCallback(() => {
    persistUser(null);
    toast("Kamu telah keluar dari sesi.", "info");
  }, [persistUser, toast]);

  const activateAdFreeCode = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const normalized = rawCode.trim().toUpperCase();
      const pattern = /^ZLCD-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
      if (!pattern.test(normalized)) {
        return {
          ok: false,
          message: "Format kode tidak valid. Gunakan format ZLCD-XXXX-XXXX (contoh: ZLCD-DEMO-2026).",
        };
      }
      const plan: "7d" | "30d" = normalized.includes("7D") ? "7d" : "30d";
      const days = plan === "7d" ? 7 : 30;
      const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
      const next: AdFreeState = {
        active: true,
        plan,
        code: normalized,
        expiresAt,
      };
      setAdFree(next);
      try {
        localStorage.setItem(STORAGE_ADFREE, JSON.stringify(next));
      } catch {
        // ignore
      }
      toast(`Jalur Privat aktif selama ${days} hari (Simulasi Lokal).`, "ok");
      return {
        ok: true,
        message: `Kode ${normalized} aktif (${days} hari). Disimpan di browser lokal.`,
      };
    },
    [toast]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAuthOpen(false);
        setAdFreeOpen(false);
        setArchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        user,
        hydrated,
        loginWithEmail,
        loginWithProvider,
        logout,
        adFree,
        activateAdFreeCode,
        authOpen,
        openAuth: () => setAuthOpen(true),
        closeAuth: () => setAuthOpen(false),
        adFreeOpen,
        openAdFree: () => setAdFreeOpen(true),
        closeAdFree: () => setAdFreeOpen(false),
        archOpen,
        openArch: () => setArchOpen(true),
        closeArch: () => setArchOpen(false),
        toast,
      }}
    >
      {children}

      {/* Global Toast Stack */}
      {toasts.length > 0 && (
        <div
          className="fixed bottom-4 right-4 z-[120] flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
          aria-live="polite"
        >
          {toasts.map((item) => {
            const Icon =
              item.tone === "ok"
                ? CheckCircle2
                : item.tone === "warn"
                ? AlertTriangle
                : item.tone === "danger"
                ? XCircle
                : Info;
            const toneColor =
              item.tone === "ok"
                ? "var(--ok)"
                : item.tone === "warn"
                ? "var(--warn)"
                : item.tone === "danger"
                ? "var(--danger)"
                : "var(--accent-bright)";
            return (
              <div
                key={item.id}
                className="pointer-events-auto tc-fade flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13px]"
                style={{
                  background: "var(--card)",
                  borderColor: "var(--border)",
                  color: "var(--text)",
                }}
              >
                <Icon className="h-4 w-4 shrink-0 mt-0.5" style={{ color: toneColor }} />
                <span className="flex-1 leading-snug">{item.message}</span>
                <button
                  type="button"
                  onClick={() => setToasts((prev) => prev.filter((t) => t.id !== item.id))}
                  className="opacity-60 hover:opacity-100 cursor-pointer"
                  aria-label="Tutup notifikasi"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
