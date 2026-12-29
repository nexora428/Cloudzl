# Catatan Log Tahap 1 — ZLCOUD (Clone & Rebrand dari thyo.cloud)

Dokumen ini mencatat hasil riset `https://thyo.cloud/`, fitur yang sudah selesai dibangun di **ZLCOUD**, serta seluruh bagian backend/database/infrastruktur yang **di-skip** agar dapat kamu lanjutkan di tahap berikutnya.

---

## 1. Yang Sudah Selesai Dibangun & Berfungsi Lokal (100% Siap Pakai)

- **Identitas & Desain System (`~98%` identik dengan `thyo.cloud`)**
  - Nama aplikasi diganti sepenuhnya menjadi **ZLCOUD** & panel **ZLPanel**.
  - Palet warna Dark Mode (default: `--bg: #12161d`, `--rail: #0e1116`, `--card: #161b24`, `--border: #252c38`, `--accent: #2563eb`) dan Light Mode (`#ffffff`, `#f3f5f8`, `#dce1e8`, `#111827`).
  - Tipografi `Noto Sans` + `JetBrains Mono` via `next/font/google`.
  - Aset visual original di `public/images/` (`windows.jpg`, `ubuntu.jpg`, `macos.jpg`, `games.jpg`) dan `public/logo.jpg`.
- **Halaman Utama (`/`)**
  - Sticky Navbar dengan Theme Toggle & tombol Masuk/Workspace.
  - Hero Section + 3-column interactive Workspace Browser Mockup.
  - OS Environment Selector (Windows, Ubuntu, macOS, Cloud Games) dengan animasi boot preview ~2.4 detik & tombol **Putar Boot**.
  - 3 Kartu Layanan (`Virtual Instance RDP`, `Downloader`, `Aplikasi Android`).
  - 3 Langkah Sederhana, 4 Fitur Sesi, FAQ Accordion, Bottom CTA, dan Footer.
  - **Auth Modal** (Google / GitHub / Email auto-register — tersimpan lokal di `localStorage`).
  - **Mode Tanpa Iklan / Jalur Privat Modal** (pilihan 7 Hari `Rp 5.000` / 30 Hari `Rp 10.000` + redeem kode demo `ZLCD-DEMO-2026`).
  - **Architecture Modal Full-Screen** dengan **21 node interaktif** memakai `@xyflow/react` (status hijau: aktif lokal, status kuning: di-skip).
- **Workspace & ZLPanel (`/free-rdp`)**
  - App Shell lengkap: collapsible Icon Rail, Secondary Sidebar, mobile drawer, Header.
  - Auth Gate (`Session expired / Sign in again`) saat belum login.
  - Setelah login (mode demo lokal):
    - Tab **Ringkasan**: statistik slot aktif, status Jalur Privat, shortcut cepat.
    - Tab **ZLPanel (Mode Fast)**: 3 slot runner, pilih OS & edisi, password Auto/Custom, simulasi validasi GitHub PAT, Start/Stop instance dengan Live Terminal, kartu `Server Ready` (copy IP/User/Pass + toggle lihat password), **generator & download file `.rdp` asli**, toggle Sticky Port & Watchdog 24/7.
    - Tab **Deploy Server (Mode Fork)**: generate Ticket ID, preview & copy `.github/workflows/build.yml`, simulasi trigger GitHub Actions.
    - Tab **Komunitas**: chat komunitas lokal (`localStorage`).
    - Tab **Pengaturan**: profil akun, kelola Mode Tanpa Iklan, reset data demo, keluar.
- **Media Downloader (`/downloader`)**
  - Tab YouTube (V1/V2, Video/Audio, kualitas `144p–1080p` / `48–256 kbps`), Instagram, TikTok.
  - Tombol tempel dari clipboard, riwayat unduhan lokal (`localStorage`), drawer **Pengaturan** (persisted).
  - Accordion FAQ single-open & **Dokumentasi API publik** lengkap dengan tombol salin cURL.
  - Terhubung ke Route Handler lokal: `/api/downloader/youtube`, `/api/downloader/instagram`, `/api/downloader/tiktok`.
- **Halaman Unduh Android APK (`/download`)**
  - Info versi `v1.2.0` Build 32, 6 kartu fitur, tabel perbandingan, changelog, 3 langkah instalasi, dan endpoint `/api/apk/latest`.
- **Panduan Interaktif (`/docs`)**
  - Simulator layar HP interaktif: **Fast Mode** (13 langkah, 4 fase) & **Fork Mode** (19 langkah, 4 fase).
  - Troubleshooting dinamis sesuai mode & Kebijakan Penggunaan (AUP).
- **SEO & Health**
  - `src/app/robots.ts`, `src/app/sitemap.ts`, dan `GET /api/health`.

---

## 2. Daftar Lengkap yang DI-SKIP (Untuk Kamu Lanjutkan)

Semua integrasi di bawah ini sengaja **di-skip** karena membutuhkan akun, API key, database, atau server VPS milikmu sendiri:

| No | Komponen | Status Saat Ini | Env Var yang Perlu Diisi | Cara Melanjutkan |
| --- | --- | --- | --- | --- |
| 1 | **Firebase Authentication** | Simulasi lokal (`localStorage`) | `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, dll. | Buat project di Firebase Console, aktifkan Email/Password Auth, hubungkan SDK di `src/components/AppProvider.tsx`. |
| 2 | **OAuth Google & GitHub** | Simulasi lokal | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Daftarkan OAuth App di Google Cloud Console & GitHub Developer Settings, lalu tambahkan Auth.js / Firebase OAuth. |
| 3 | **Database User & Sesi (MongoDB Atlas / PostgreSQL / Supabase)** | Disimpan di `localStorage` | `MONGODB_URI`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL` | Hubungkan ke Mongoose / Prisma / Supabase client untuk menyimpan profil user, slot runner, status Jalur Privat, dan chat komunitas. |
| 4 | **Redis Cache & Rate Limiter** | Di-skip | `REDIS_URL` | Siapkan Redis (Upstash / Railway Redis) untuk rate limit endpoint downloader & antrian provisioning. |
| 5 | **Backend Downloader (yt-dlp & FFmpeg Worker)** | API route mengembalikan respons JSON `mode: "demo"` | `EXTERNAL_DOWNLOADER_API_URL`, `EXTERNAL_DOWNLOADER_API_KEY` | Deploy worker Node/Python (`yt-dlp` + `ffmpeg`). Begitu env diisi, route `/api/downloader/*` otomatis mem-proxy ke server aslimu! |
| 6 | **Bot Telegram & Webhook** | Link placeholder `https://t.me/ZLCoudBot` | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `NEXT_PUBLIC_TELEGRAM_BOT_URL`, `NEXT_PUBLIC_TELEGRAM_ADMIN_HANDLE` | Buat bot lewat `@BotFather`, buat webhook handler untuk perintah `/start`, `/bind`, `/status`, `/stop`, dan kirim kredensial RDP. |
| 7 | **VPS / RDP Provisioning Nodes & GitHub Actions Runner** | Simulasi booting + generator file `.rdp` lokal | `PROVISIONING_API_URL`, `PROVISIONING_API_SECRET`, `VPS_NODE_01_HOST`, `VPS_NODE_02_HOST`, `GITHUB_OAUTH_WEBHOOK_SECRET` | Siapkan node Ubuntu/Windows di Railway/VPS atau runner GitHub Actions asli beserta script tunnel TCP (Cloudflare Tunnel / FRP / Ngrok). |
| 8 | **File Biner APK Android (`v1.2.0`)** | Endpoint `/api/apk/latest` mengembalikan metadata demo | `NEXT_PUBLIC_APK_DOWNLOAD_URL` | Upload file `.apk` asli ke GitHub Releases / Supabase S3 lalu arahkan URL-nya ke `.env.local`. |
| 9 | **Kode Redeem Jalur Privat & Payment Gateway** | Validasi pola `ZLCD-XXXX-XXXX` di browser (contoh: `ZLCD-DEMO-2026`) | Database + Webhook QRIS/Midtrans/Tripay (opsional) | Simpan kode redeem di database agar hanya bisa dipakai 1x dan verifikasi di sisi server. |
| 10 | **Google Analytics (GA4)** | Di-skip | `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Tambahkan script GA4 di `src/app/layout.tsx` jika diperlukan. |
| 11 | **Link Komunitas Asli (WhatsApp & Instagram)** | Link placeholder | `NEXT_PUBLIC_WHATSAPP_GROUP_URL`, `NEXT_PUBLIC_INSTAGRAM_URL` | Ganti dengan URL grup WhatsApp & akun Instagram resmi milikmu. |
| 12 | **Auth Session Secret** | Di-skip | `AUTH_SECRET` | Generate dengan `openssl rand -hex 32` sebelum production. |

---

## 3. Catatan Penting Soal `.env`, `.env.local`, dan `.gitignore`

Sesuai permintaanmu, file **`.env`**, **`.env.local`**, dan **`.env.example`** ikut di-upload ke repository `Cloudzl`. Saat ini **seluruh isinya HANYA placeholder kosong/aman** (tidak ada API key, password, atau secret asli di dalamnya).

> **PERINGATAN KEAMANAN:** Begitu kamu mulai mengisi kredensial asli (database, Firebase, Telegram Bot Token, OAuth secret, dll.) di `.env` atau `.env.local`, **SEGERA**:
> 1. Tambahkan `.env` dan `.env.local` kembali ke `.gitignore`.
> 2. Hapus file tersebut dari tracking git (`git rm --cached .env .env.local`) agar kredensial tidak bocor di GitHub.
> 3. Gunakan Environment Variables di dashboard hosting (Vercel / Railway) untuk production.

Catatan tambahan: `node_modules/` dan `.next/` tetap tidak di-push ke git karena ukurannya sangat besar dan ditolak oleh batas file GitHub (cukup jalankan `npm install` dan `npm run build` di komputer/servermu untuk membuatnya ulang secara otomatis).

---

## 4. Cara Menjalankan di Lokal

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:3000`.

Untuk mencoba semua fitur langsung:
1. Klik **Masuk** → pilih Google / GitHub / Email bebas (password min. 6 karakter).
2. Di `/free-rdp`, buka tab **ZLPanel** → pilih OS → klik **Start** → unduh file `.rdp`.
3. Di modal **Mode Tanpa Iklan**, coba kode demo: `ZLCD-DEMO-2026`.
4. Di Footer, klik **Arsitektur** untuk melihat peta 21 node interaktif.
5. Buka `/downloader`, `/download`, dan `/docs` untuk mencoba seluruh halaman lainnya.
