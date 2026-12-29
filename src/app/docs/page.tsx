"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Monitor,
  Smartphone,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  AlertTriangle,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { APP_CONFIG } from "@/lib/config";
import {
  AUP_RULES,
  FAST_FAQS,
  FAST_MODE_PHASES,
  FAST_MODE_STEPS,
  FORK_FAQS,
  FORK_MODE_PHASES,
  FORK_MODE_STEPS,
} from "@/lib/rdp-data";

export default function DocsPage() {
  const [mode, setMode] = useState<"fast" | "fork">("fast");
  const [stepIdx, setStepIdx] = useState(0);

  const steps = mode === "fast" ? FAST_MODE_STEPS : FORK_MODE_STEPS;
  const phases = mode === "fast" ? FAST_MODE_PHASES : FORK_MODE_PHASES;
  const faqs = mode === "fast" ? FAST_FAQS : FORK_FAQS;
  const current = steps[stepIdx] || steps[0];

  const handleModeSwitch = (nextMode: "fast" | "fork") => {
    setMode(nextMode);
    setStepIdx(0);
  };

  const jumpToPhase = (phase: string) => {
    const idx = steps.findIndex((s) => s.phase === phase);
    if (idx !== -1) setStepIdx(idx);
  };

  return (
    <AppShell
      title="Panduan Interaktif"
      titleIcon={<BookOpen className="h-4 w-4" style={{ color: "var(--accent-bright)" }} />}
      sidebarTitle={`${APP_CONFIG.appName} Docs`}
      sidebarLinks={[
        { label: "Panduan", href: "/docs", active: true, icon: <BookOpen className="h-4 w-4" /> },
        { label: "Buka Panel", href: "/free-rdp?tab=zlpanel", icon: <Monitor className="h-4 w-4" /> },
        { label: "Android App", href: "/download", icon: <Smartphone className="h-4 w-4" /> },
      ]}
    >
      <div className="mx-auto max-w-5xl p-5 md:p-8 flex flex-col gap-10">
        {/* Header & Mode Switcher */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-[24px] md:text-[28px] font-semibold tracking-[-0.025em]">
              Panduan Interaktif
            </h2>
            <p className="mt-1.5 text-[14px]" style={{ color: "var(--text-muted)" }}>
              Praktek langsung di simulator HP — lengkap sampai masuk RDP &amp; bot Telegram.
            </p>
          </div>

          <div
            className="inline-flex w-fit items-center gap-1 rounded-xl border p-1"
            style={{ background: "var(--rail)", borderColor: "var(--border)" }}
          >
            <button
              type="button"
              id="docs-mode-fast"
              onClick={() => handleModeSwitch("fast")}
              className="rounded-lg px-4 py-1.5 text-[13px] font-medium cursor-pointer"
              style={{
                background: mode === "fast" ? "var(--active)" : "transparent",
                color: mode === "fast" ? "var(--text)" : "var(--text-muted)",
              }}
            >
              Fast ({FAST_MODE_STEPS.length})
            </button>
            <button
              type="button"
              id="docs-mode-fork"
              onClick={() => handleModeSwitch("fork")}
              className="rounded-lg px-4 py-1.5 text-[13px] font-medium cursor-pointer"
              style={{
                background: mode === "fork" ? "var(--active)" : "transparent",
                color: mode === "fork" ? "var(--text)" : "var(--text-muted)",
              }}
            >
              Fork ({FORK_MODE_STEPS.length})
            </button>
          </div>
        </div>

        {/* Warning Callout in Fork Mode */}
        {mode === "fork" && (
          <div
            className="flex items-start gap-3 rounded-xl border p-4 text-[13px]"
            style={{
              background: "var(--warn-soft)",
              borderColor: "rgba(245, 158, 11, 0.3)",
              color: "var(--text)",
            }}
          >
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "var(--warn)" }} />
            <span>
              <strong>Catatan Fork Mode:</strong> Mode ini memerlukan penyiapan manual file{" "}
              <code className="font-mono text-[12px]">.github/workflows/build.yml</code> dan Telegram Bot token di Secrets repository GitHub kamu.
            </span>
          </div>
        )}

        {/* Phase Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {phases.map((phase) => {
            const active = current.phase === phase;
            return (
              <button
                key={phase}
                type="button"
                onClick={() => jumpToPhase(phase)}
                className={`thyo-pill-tab ${active ? "active" : ""}`}
              >
                {phase}
              </button>
            );
          })}
        </div>

        {/* Interactive Phone Simulator + Stepper */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr] items-start">
          {/* Phone Mockup Frame */}
          <div className="mx-auto w-full max-w-[300px]">
            <div
              className="rounded-[28px] border-2 p-3"
              style={{ background: "var(--rail)", borderColor: "var(--border)" }}
            >
              {/* Notch */}
              <div className="mx-auto mb-3 h-1.5 w-16 rounded-full" style={{ background: "var(--active)" }} />

              {/* Screen */}
              <div
                className="flex min-h-[380px] flex-col justify-between rounded-[20px] border p-4"
                style={{ background: "var(--bg)", borderColor: "var(--border)" }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: "var(--border)" }}>
                    <span className="font-mono text-[11px]" style={{ color: "var(--text-faint)" }}>
                      Langkah {current.id}/{steps.length}
                    </span>
                    <span
                      className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold"
                      style={{ background: "var(--accent-soft)", color: "var(--accent-bright)" }}
                    >
                      {current.screenBadge}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="text-[11px] uppercase tracking-wider font-medium" style={{ color: "var(--accent-bright)" }}>
                      {current.phase}
                    </div>
                    <h3 className="mt-1 text-[16px] font-semibold">{current.screenTitle}</h3>
                  </div>

                  <div
                    className="mt-4 rounded-xl border p-3 flex flex-col gap-2 font-mono text-[11px] leading-relaxed"
                    style={{ background: "var(--card)", borderColor: "var(--border)", color: "var(--text-muted)" }}
                  >
                    {current.screenLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>

                {current.highlightAction && (
                  <button
                    type="button"
                    onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
                    className="thyo-btn thyo-btn-primary mt-5 w-full !py-2.5 text-[12px]"
                  >
                    {current.highlightAction}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Step Details & Navigation */}
          <div className="flex flex-col gap-4">
            <div className="thyo-card p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[12px] font-semibold" style={{ color: "var(--accent-bright)" }}>
                  {mode === "fast" ? "FAST MODE" : "FORK MODE"} · LANGKAH {current.id}
                </span>
                <span className="text-[12px]" style={{ color: "var(--text-muted)" }}>
                  Fase: {current.phase}
                </span>
              </div>

              <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.015em]">{current.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {current.desc}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={stepIdx === 0}
                    onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                    className="thyo-btn thyo-btn-secondary !py-2 !px-3.5 text-[13px]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    disabled={stepIdx === steps.length - 1}
                    onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
                    className="thyo-btn thyo-btn-primary !py-2 !px-3.5 text-[13px]"
                  >
                    Berikutnya
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <Link
                  href={mode === "fast" ? "/free-rdp?tab=zlpanel" : "/free-rdp?tab=provisioning"}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium"
                  style={{ color: "var(--accent-bright)" }}
                >
                  {mode === "fast" ? `Buka ${APP_CONFIG.panelName}` : "Buka Deploy"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Progress Step Grid */}
            <div className="thyo-card p-4">
              <div className="mb-2.5 text-[12px] font-medium" style={{ color: "var(--text-muted)" }}>
                Daftar Langkah ({steps.length})
              </div>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4">
                {steps.map((s, idx) => {
                  const active = idx === stepIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setStepIdx(idx)}
                      className="rounded-lg border px-2.5 py-2 text-left text-[11px] font-medium cursor-pointer transition-colors truncate"
                      style={{
                        background: active ? "var(--accent-soft)" : "var(--surface-elevated)",
                        borderColor: active ? "var(--accent-border)" : "var(--border)",
                        color: active ? "var(--accent-bright)" : "var(--text-muted)",
                      }}
                    >
                      <span className="font-mono mr-1">{s.id}.</span>
                      {s.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Troubleshooting FAQs */}
        <section className="pt-8" style={{ borderTop: "1px solid var(--border)" }}>
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
            Masalah umum ({mode === "fast" ? "Mode Fast" : "Mode Fork"})
          </h2>
          <div className="mt-4 flex flex-col gap-2.5">
            {faqs.map((faq) => (
              <details key={faq.q} className="tc-details thyo-card overflow-hidden">
                <summary className="flex items-center justify-between gap-4 px-5 py-3.5 text-[14px] font-medium">
                  <span>{faq.q}</span>
                  <ChevronDown className="tc-chev h-4 w-4 shrink-0" style={{ color: "var(--text-muted)" }} />
                </summary>
                <div
                  className="border-t px-5 py-3.5 text-[13px] leading-relaxed"
                  style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                >
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* AUP Rules */}
        <section className="pb-8 pt-8" style={{ borderTop: "1px solid var(--border)" }}>
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5" style={{ color: "var(--danger)" }} />
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
              Kebijakan Penggunaan (AUP)
            </h2>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {AUP_RULES.map((rule) => (
              <div key={rule.title} className="thyo-card p-4">
                <div className="text-[14px] font-semibold">{rule.title}</div>
                <p className="mt-1 text-[13px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {rule.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
