"use client";

import React, { useState } from "react";
import { X, Shield, Check, ExternalLink } from "lucide-react";
import { useApp } from "./AppProvider";
import { APP_CONFIG } from "@/lib/config";

export function AdFreeModal() {
  const { adFreeOpen, closeAdFree, user, openAuth, adFree, activateAdFreeCode } = useApp();
  const [selectedPlan, setSelectedPlan] = useState<"7d" | "30d">("30d");
  const [code, setCode] = useState("");
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  if (!adFreeOpen) return null;

  const priceLabel = selectedPlan === "7d" ? "Rp 5.000" : "Rp 10.000";

  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault();
    const res = activateAdFreeCode(code);
    setFeedback(res);
    if (res.ok) setCode("");
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: "var(--overlay)" }}
      onClick={closeAdFree}
      role="dialog"
      aria-modal="true"
      aria-labelledby="adfree-modal-title"
    >
      <div
        className="thyo-card tc-fade relative w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeAdFree}
          className="absolute right-4 top-4 rounded-lg p-1.5 cursor-pointer"
          style={{ color: "var(--text-muted)" }}
          aria-label="Tutup dialog"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4">
          <div className="mb-1 flex items-center gap-1.5 text-[12px] font-medium" style={{ color: "var(--accent-bright)" }}>
            <Shield className="h-3.5 w-3.5" />
            Jalur Privat
          </div>
          <h2 id="adfree-modal-title" className="text-[20px] font-semibold tracking-[-0.02em]">
            Mode Tanpa Iklan
          </h2>
          <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Layanan gratis {APP_CONFIG.appName} didukung iklan. Jika kamu ingin memakai web tanpa banner dan popunder, aktifkan Jalur Privat.
          </p>
        </div>

        {adFree.active && (
          <div
            className="mb-4 flex items-center gap-2 rounded-lg border px-3 py-2 text-[12px]"
            style={{
              background: "var(--ok-soft)",
              borderColor: "rgba(34, 197, 94, 0.3)",
              color: "var(--ok)",
            }}
          >
            <Check className="h-4 w-4 shrink-0" />
            <span>
              Mode Tanpa Iklan aktif ({adFree.code}) — berlaku hingga{" "}
              {adFree.expiresAt ? new Date(adFree.expiresAt).toLocaleDateString("id-ID") : "aktif"}.
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            id="plan-7d-btn"
            onClick={() => setSelectedPlan("7d")}
            className="rounded-xl border p-3.5 text-left cursor-pointer transition-colors"
            style={{
              background: selectedPlan === "7d" ? "var(--accent-soft)" : "var(--surface-elevated)",
              borderColor: selectedPlan === "7d" ? "var(--accent-border)" : "var(--border)",
            }}
          >
            <div className="flex items-baseline justify-between">
              <span className="text-[14px] font-semibold">7 Hari</span>
              <span className="font-mono text-[13px] font-semibold" style={{ color: "var(--accent-bright)" }}>
                Rp 5.000
              </span>
            </div>
            <p className="mt-1.5 text-[12px] leading-snug" style={{ color: "var(--text-muted)" }}>
              Sesi singkat tanpa popunder dan banner di seluruh web.
            </p>
          </button>

          <button
            type="button"
            id="plan-30d-btn"
            onClick={() => setSelectedPlan("30d")}
            className="rounded-xl border p-3.5 text-left cursor-pointer transition-colors"
            style={{
              background: selectedPlan === "30d" ? "var(--accent-soft)" : "var(--surface-elevated)",
              borderColor: selectedPlan === "30d" ? "var(--accent-border)" : "var(--border)",
            }}
          >
            <div className="flex items-baseline justify-between">
              <span className="text-[14px] font-semibold">30 Hari</span>
              <span className="font-mono text-[13px] font-semibold" style={{ color: "var(--accent-bright)" }}>
                Rp 10.000
              </span>
            </div>
            <p className="mt-1.5 text-[12px] leading-snug" style={{ color: "var(--text-muted)" }}>
              Sebulan penuh tampilan bersih termasuk {APP_CONFIG.panelName} dan Sticky Port.
            </p>
          </button>
        </div>

        {!user && (
          <div
            className="mt-4 flex items-center justify-between rounded-lg border px-3 py-2 text-[12px]"
            style={{ background: "var(--surface-elevated)", borderColor: "var(--border)" }}
          >
            <span style={{ color: "var(--text-muted)" }}>Masuk dulu agar status tertaut ke akun.</span>
            <button
              type="button"
              onClick={() => {
                closeAdFree();
                openAuth();
              }}
              className="font-medium cursor-pointer"
              style={{ color: "var(--accent-bright)" }}
            >
              Masuk
            </button>
          </div>
        )}

        <a
          href={`${APP_CONFIG.telegramBotUrl}?start=adfree_${selectedPlan}`}
          target="_blank"
          rel="noopener noreferrer"
          className="thyo-btn thyo-btn-primary mt-4 w-full text-[13px]"
        >
          Minta akses ke admin ({APP_CONFIG.telegramAdminHandle}) · {priceLabel}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        <form onSubmit={handleActivate} className="mt-5 border-t pt-4" style={{ borderColor: "var(--border)" }}>
          <label htmlFor="adfree-code-input" className="block text-[12px] font-medium mb-2" style={{ color: "var(--text-muted)" }}>
            Sudah punya kode akses dari admin?
          </label>
          <div className="flex gap-2">
            <input
              id="adfree-code-input"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`${APP_CONFIG.adFreeCodePrefix}-XXXX-XXXX`}
              className="thyo-input font-mono text-[13px] uppercase"
            />
            <button type="submit" id="adfree-activate-btn" className="thyo-btn thyo-btn-secondary shrink-0">
              Aktifkan
            </button>
          </div>
          {feedback && (
            <p
              className="mt-2 text-[12px]"
              style={{ color: feedback.ok ? "var(--ok)" : "var(--danger)" }}
            >
              {feedback.message}
            </p>
          )}
          <p className="mt-2 text-[11px]" style={{ color: "var(--text-faint)" }}>
            Coba kode demo: <code className="font-mono">ZLCD-DEMO-2026</code>
          </p>
        </form>
      </div>
    </div>
  );
}
