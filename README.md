# ZLCOUD

Platform workstation cloud untuk belajar dan proyek — jalankan Windows Server, Ubuntu LTS, macOS, Steam Games, media downloader lintas platform, dan panduan interaktif dalam satu antarmuka modern.

> **Tahap 1 Selesai:** Seluruh UI, navigasi, animasi, simulator interaktif, API route downloader, dan mode demo lokal sudah siap pakai. Lihat [`SKIPPED_LOG.md`](./SKIPPED_LOG.md) untuk daftar lengkap komponen backend/database yang di-skip untuk dilanjutkan.

## Halaman & Fitur

- **`/`** — Landing page (Hero + Workspace mockup, OS Boot Preview, Services, 3 Steps, Session Features, FAQ, Auth Modal, Ad-Free Modal, dan 21-node React Flow Architecture Modal).
- **`/free-rdp`** — App Shell Workspace & **ZLPanel** (Mode Fast 3-slot + Live Terminal + `.rdp` downloader, Mode Fork YAML generator, Chat Komunitas lokal, Pengaturan).
- **`/downloader`** — Downloader YouTube / Instagram / TikTok, riwayat lokal, drawer pengaturan, FAQ, dan dokumentasi API publik.
- **`/download`** — Halaman unduh **ZLCOUD Console Android** (`v1.2.0` Build 32).
- **`/docs`** — Simulator HP interaktif (Fast 13 langkah & Fork 19 langkah), troubleshooting dinamis, dan AUP.

## Menjalankan Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Variabel Lingkungan

Salin `.env.example` ke `.env.local` lalu isi dengan kredensial aslimu (Firebase, MongoDB/Supabase, Redis, Telegram Bot, worker `yt-dlp`, VPS node). Jangan commit secret asli ke repository publik!
