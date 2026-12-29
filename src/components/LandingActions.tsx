"use client";

import React from "react";
import { ArrowRight, Shield } from "lucide-react";
import { useRouter } from "next/navigation";
import { useApp } from "./AppProvider";

export function HeroCtas() {
  const { openAuth, openAdFree, user } = useApp();
  const router = useRouter();

  return (
    <div className="mt-7 flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        id="hero-start-btn"
        onClick={() => (user ? router.push("/free-rdp") : openAuth())}
        className="thyo-btn thyo-btn-primary"
      >
        Mulai Sekarang
        <ArrowRight className="h-4 w-4" />
      </button>

      <a href="/docs" className="thyo-btn thyo-btn-secondary">
        Baca Panduan
      </a>

      <button
        type="button"
        id="hero-adfree-btn"
        onClick={openAdFree}
        className="thyo-btn thyo-btn-ghost"
      >
        <Shield className="h-4 w-4" />
        Mode Tanpa Iklan
      </button>
    </div>
  );
}

export function ServiceAuthButton({ label = "Masuk untuk memakai" }: { label?: string }) {
  const { openAuth, user } = useApp();
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => (user ? router.push("/free-rdp?tab=zlpanel") : openAuth())}
      className="thyo-btn thyo-btn-primary w-full text-[13px]"
    >
      {user ? "Buka ZLPanel" : label}
    </button>
  );
}

export function FooterModalButtons() {
  const { openArch, openAdFree } = useApp();
  return (
    <>
      <button
        type="button"
        id="footer-arch-btn"
        onClick={openArch}
        className="cursor-pointer transition-colors hover:opacity-100 opacity-75"
      >
        Arsitektur
      </button>
      <button
        type="button"
        id="footer-adfree-btn"
        onClick={openAdFree}
        className="cursor-pointer transition-colors hover:opacity-100 opacity-75"
      >
        Mode Tanpa Iklan
      </button>
    </>
  );
}

export function BottomCtaButton() {
  const { openAuth, user } = useApp();
  const router = useRouter();
  return (
    <button
      type="button"
      id="bottom-cta-start-btn"
      onClick={() => (user ? router.push("/free-rdp") : openAuth())}
      className="thyo-btn thyo-btn-primary"
    >
      Mulai Sekarang
    </button>
  );
}
