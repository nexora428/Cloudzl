"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Loader2 } from "lucide-react";
import { OS_CATALOG, type OsCatalogItem } from "@/lib/rdp-data";
import type { OsFamily } from "@/lib/types";
import { OsIcon } from "./OsIcons";

export function OsShowcase() {
  const [selectedId, setSelectedId] = useState<OsFamily | null>(null);
  const [booting, setBooting] = useState(false);
  const timerRef = useRef<number | null>(null);

  const selected: OsCatalogItem | null = selectedId
    ? OS_CATALOG.find((item) => item.id === selectedId) || null
    : null;

  const triggerBoot = (id: OsFamily) => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    setSelectedId(id);
    setBooting(true);
    timerRef.current = window.setTimeout(() => {
      setBooting(false);
    }, 2400);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <section
      id="os-showcase"
      className="py-16 md:py-24"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div className="thyo-pub-container">
        <div className="max-w-xl">
          <h2 className="text-[24px] md:text-[32px] font-semibold tracking-[-0.025em] leading-tight">
            Pilih lingkungan sistem yang sesuai.
          </h2>
          <p className="mt-2.5 text-[14px] md:text-[15px]" style={{ color: "var(--text-muted)" }}>
            Empat keluarga sistem dalam satu panel terpadu. Klik untuk melihat pratinjau boot.
          </p>
        </div>

        {/* Pill Tabs */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {OS_CATALOG.map((item) => {
            const active = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                id={`os-tab-${item.id}`}
                onClick={() => triggerBoot(item.id)}
                className={`thyo-pill-tab ${active ? "active" : ""}`}
              >
                <OsIcon os={item.id} className="h-4 w-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Content: Initial 4 Cards OR Active Boot Preview Banner */}
        {!selected ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OS_CATALOG.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => triggerBoot(item.id)}
                className="thyo-card group p-5 text-left cursor-pointer transition-colors hover:border-[#3b82f666]"
              >
                <div
                  className="mb-3.5 flex h-9 w-9 items-center justify-center rounded-lg border"
                  style={{
                    background: "var(--surface-elevated)",
                    borderColor: "var(--border)",
                  }}
                >
                  <OsIcon os={item.id} className="h-5 w-5" />
                </div>
                <h3 className="text-[16px] font-semibold tracking-[-0.01em]">{item.label}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {item.shortDesc}
                </p>
              </button>
            ))}
          </div>
        ) : (
          <div
            className="mt-6 tc-fade relative overflow-hidden rounded-xl border min-h-[290px] md:min-h-[340px]"
            style={{ borderColor: "var(--border)", background: "#0b0f16" }}
          >
            {booting ? (
              <div className="flex flex-col items-center justify-center min-h-[290px] md:min-h-[340px] p-8 text-center text-white">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <OsIcon os={selected.id} className="h-8 w-8" />
                </div>
                <div className="flex items-center gap-2 text-[15px] font-semibold">
                  <Loader2 className="h-4 w-4 tc-spin text-blue-400" />
                  {selected.bootTitle}
                </div>
                <p className="mt-1.5 text-[13px] text-slate-400">{selected.bootSubtitle}</p>
                <div className="mt-5 h-1.5 w-60 max-w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    key={`${selected.id}-bar`}
                    className="tc-boot-bar h-full rounded-full"
                    style={{ background: selected.accentHex }}
                  />
                </div>
              </div>
            ) : (
              <>
                <img
                  src={selected.wallpaper}
                  alt={selected.bootTitle}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(10,14,20,0.22) 0%, rgba(10,14,20,0.55) 55%, rgba(10,14,20,0.92) 100%)",
                  }}
                />

                {/* Top Right Replay Button */}
                <button
                  type="button"
                  id="replay-boot-btn"
                  onClick={() => triggerBoot(selected.id)}
                  className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 text-[12px] font-medium text-white backdrop-blur-md cursor-pointer transition-colors hover:bg-black/75"
                >
                  <Play className="h-3 w-3 fill-current" />
                  Putar Boot
                </button>

                {/* Bottom Overlay Info */}
                <div className="relative flex min-h-[290px] md:min-h-[340px] flex-col justify-end p-5 md:p-7 text-white">
                  <div className="flex items-start gap-3.5 max-w-2xl">
                    <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-black/40 backdrop-blur-sm">
                      <OsIcon os={selected.id} className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-[19px] md:text-[22px] font-semibold tracking-[-0.02em] leading-snug">
                        {selected.bootTitle}
                      </h3>
                      <p className="mt-1 font-mono text-[12px] text-slate-200/90">
                        {selected.specs}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300/90">
                        {selected.shortDesc}
                      </p>
                      {selected.chips && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {selected.chips.map((chip) => (
                            <span
                              key={chip}
                              className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
