import React from "react";
import type { OsFamily } from "@/lib/types";

export function BrandLogoMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6.5 19h11a4.5 4.5 0 0 0 .88-8.91A6 6 0 0 0 6.84 8.2 4 4 0 0 0 6.5 19Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WindowsIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#00A4EF" aria-hidden="true">
      <path d="M3 5.5 10.5 4.4v7.1H3V5.5Zm8.5-1.25L21 3v8.5h-9.5V4.25ZM3 12.5h7.5v7.1L3 18.5v-6Zm8.5 0H21V21l-9.5-1.25V12.5Z" />
    </svg>
  );
}

export function UbuntuIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#E95420" />
      <circle cx="12" cy="12" r="4.5" stroke="#fff" strokeWidth="1.75" />
      <circle cx="12" cy="5.7" r="1.4" fill="#fff" />
      <circle cx="6.6" cy="15.2" r="1.4" fill="#fff" />
      <circle cx="17.4" cy="15.2" r="1.4" fill="#fff" />
    </svg>
  );
}

export function MacOsIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.36 12.69c-.02-2.06 1.68-3.05 1.76-3.1-.96-1.4-2.45-1.59-2.98-1.61-1.27-.13-2.48.75-3.12.75-.64 0-1.64-.73-2.69-.71-1.38.02-2.66.8-3.37 2.04-1.44 2.49-.37 6.18 1.03 8.2.69 1 1.51 2.11 2.58 2.07 1.04-.04 1.43-.67 2.68-.67 1.25 0 1.61.67 2.7.65 1.11-.02 1.82-1.01 2.5-2.01.79-1.15 1.11-2.27 1.13-2.33-.02-.01-2.18-.84-2.2-3.28ZM14.31 6.57c.57-.69.95-1.65.85-2.61-.82.03-1.82.55-2.41 1.24-.52.6-.98 1.58-.86 2.51.92.07 1.85-.46 2.42-1.14Z" />
    </svg>
  );
}

export function CloudGamesIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <polygon points="12,3 21,7.5 12,12 3,7.5" fill="#4ade80" />
      <polygon points="3,7.5 12,12 12,21 3,16.5" fill="#7c5032" />
      <polygon points="21,7.5 12,12 12,21 21,16.5" fill="#5c3a23" />
      <polygon points="3,7.5 12,12 12,14.3 3,9.8" fill="#22c55e" />
      <polygon points="21,7.5 12,12 12,14.3 21,9.8" fill="#16a34a" />
    </svg>
  );
}

export function OsIcon({ os, className = "h-4 w-4" }: { os: OsFamily; className?: string }) {
  switch (os) {
    case "windows":
      return <WindowsIcon className={className} />;
    case "ubuntu":
      return <UbuntuIcon className={className} />;
    case "macos":
      return <MacOsIcon className={className} />;
    case "games":
      return <CloudGamesIcon className={className} />;
  }
}

export function GoogleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.8 12.23c0-.71-.06-1.4-.18-2.06H12v3.9h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.49Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.76 0 5.07-.91 6.76-2.48l-3.3-2.56c-.91.61-2.08.97-3.46.97-2.66 0-4.91-1.8-5.72-4.21H2.87v2.64A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.28 13.72a6 6 0 0 1 0-3.44V7.64H2.87a10 10 0 0 0 0 8.72l3.41-2.64Z"
      />
      <path
        fill="#EA4335"
        d="M12 6.07c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 3.02 14.76 2 12 2a10 10 0 0 0-9.13 5.64l3.41 2.64c.81-2.41 3.06-4.21 5.72-4.21Z"
      />
    </svg>
  );
}

export function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}
