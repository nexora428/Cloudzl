"use client";

import React, { useState } from "react";
import { X, ArrowLeft, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useApp } from "./AppProvider";
import { GoogleIcon, GitHubIcon, BrandLogoMark } from "./OsIcons";
import { APP_CONFIG } from "@/lib/config";

export function AuthModal() {
  const { authOpen, closeAuth, loginWithEmail, loginWithProvider } = useApp();
  const [view, setView] = useState<"options" | "email">("options");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  if (!authOpen) return null;

  const handleClose = () => {
    setView("options");
    setError("");
    closeAuth();
  };

  const handleProvider = (provider: "google" | "github") => {
    loginWithProvider(provider);
    setView("options");
    router.push("/free-rdp");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Masukkan alamat email yang valid.");
      return;
    }
    if (password.length < 6) {
      setError("Kata sandi minimal 6 karakter.");
      return;
    }
    setError("");
    loginWithEmail(email, password);
    setEmail("");
    setPassword("");
    setView("options");
    router.push("/free-rdp");
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: "var(--overlay)" }}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div
        className="thyo-card tc-fade relative w-full max-w-sm p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 cursor-pointer transition-colors"
          style={{ color: "var(--text-muted)" }}
          aria-label="Tutup dialog"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-5 flex flex-col gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-lg text-white"
            style={{ background: "var(--accent)" }}
          >
            <BrandLogoMark className="h-5 w-5" />
          </div>
          <h2 id="auth-modal-title" className="text-[18px] font-semibold tracking-[-0.015em]">
            Masuk ke {APP_CONFIG.appName}
          </h2>
          <p className="text-[13px]" style={{ color: "var(--text-muted)" }}>
            Pilih cara masuk untuk mengakses Workspace.
          </p>
        </div>

        {view === "options" ? (
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              id="auth-google-btn"
              onClick={() => handleProvider("google")}
              className="thyo-btn thyo-btn-secondary w-full"
            >
              <GoogleIcon className="h-4 w-4" />
              Lanjut dengan Google
            </button>
            <button
              type="button"
              id="auth-github-btn"
              onClick={() => handleProvider("github")}
              className="thyo-btn thyo-btn-secondary w-full"
            >
              <GitHubIcon className="h-4 w-4" />
              Lanjut dengan GitHub
            </button>

            <div className="my-1.5 flex items-center gap-3 text-[12px]" style={{ color: "var(--text-faint)" }}>
              <span className="h-px flex-1" style={{ background: "var(--border)" }} />
              atau
              <span className="h-px flex-1" style={{ background: "var(--border)" }} />
            </div>

            <button
              type="button"
              id="auth-email-option-btn"
              onClick={() => setView("email")}
              className="thyo-btn thyo-btn-primary w-full"
            >
              <Mail className="h-4 w-4" />
              Masuk dengan email
            </button>

            <p className="mt-2 text-center text-[11px] leading-relaxed" style={{ color: "var(--text-faint)" }}>
              Mode Demo Lokal aktif — login disimpan di browser (`localStorage`) sampai Firebase/OAuth dikonfigurasi.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="auth-email-input" className="text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                Alamat email
              </label>
              <input
                id="auth-email-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@domain.com"
                className="thyo-input"
                autoFocus
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="auth-password-input" className="text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                Kata sandi (minimal 6 karakter)
              </label>
              <input
                id="auth-password-input"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="thyo-input"
              />
            </div>

            {error && (
              <p className="text-[12px]" style={{ color: "var(--danger)" }}>
                {error}
              </p>
            )}

            <button type="submit" id="auth-email-submit-btn" className="thyo-btn thyo-btn-primary mt-1 w-full">
              Masuk
            </button>

            <p className="text-center text-[12px]" style={{ color: "var(--text-muted)" }}>
              Belum punya akun? Akun dibuat otomatis saat kamu masuk.
            </p>

            <button
              type="button"
              onClick={() => {
                setView("options");
                setError("");
              }}
              className="thyo-btn thyo-btn-ghost w-full text-[13px]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
