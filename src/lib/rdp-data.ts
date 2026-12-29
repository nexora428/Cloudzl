import type { OsFamily } from "./types";

export interface OsCatalogItem {
  id: OsFamily;
  label: string;
  shortDesc: string;
  bootTitle: string;
  bootSubtitle: string;
  specs: string;
  protocol: "RDP" | "SSH" | "VNC";
  defaultPort: number;
  defaultUser: string;
  wallpaper: string;
  editions: string[];
  chips?: string[];
  accentHex: string;
}

export const OS_CATALOG: OsCatalogItem[] = [
  {
    id: "windows",
    label: "Windows",
    shortDesc:
      "Desktop grafis Windows siap pakai untuk remote app, browsing, & otomasi via RDP.",
    bootTitle: "Windows Server 2022 & Tiny11",
    bootSubtitle: "Menyiapkan desktop Windows…",
    specs: "RDP 120Hz · 2–4 vCPU · 7–14 GB RAM · 6 Jam",
    protocol: "RDP",
    defaultPort: 3389,
    defaultUser: "Administrator",
    wallpaper: "/images/windows.jpg",
    editions: [
      "Windows Server 2022 Datacenter",
      "Windows Server 2025 Preview",
      "Windows 11 Tiny11 Lite",
      "Windows 10 Enterprise LTSC",
    ],
    accentHex: "#00A4EF",
  },
  {
    id: "ubuntu",
    label: "Ubuntu",
    shortDesc:
      "Lingkungan Linux cepat dengan akses terminal SSH root, .pem key, atau Desktop VNC.",
    bootTitle: "Ubuntu 24.04 LTS · XFCE4 / SSH",
    bootSubtitle: "Memuat kernel Linux & jaringan…",
    specs: "SSH / VNC H.264 · 2–4 vCPU · 7–16 GB RAM · 6 Jam",
    protocol: "SSH",
    defaultPort: 22,
    defaultUser: "root",
    wallpaper: "/images/ubuntu.jpg",
    editions: [
      "Ubuntu 24.04 LTS · XFCE4 Desktop",
      "Ubuntu 24.04 LTS · Terminal SSH",
      "Ubuntu 22.04 LTS · Docker Ready",
      "Debian 12 Bookworm · Minimal",
    ],
    accentHex: "#E95420",
  },
  {
    id: "macos",
    label: "macOS",
    shortDesc:
      "Desktop macOS asli dengan Screen Sharing VNC & stream H.264 untuk ekosistem Apple.",
    bootTitle: "macOS Sequoia 15 & Tahoe",
    bootSubtitle: "Memulai Apple Screen Sharing…",
    specs: "VNC Screen Sharing · Apple Runner · 14 GB RAM · VNC 5900",
    protocol: "VNC",
    defaultPort: 5900,
    defaultUser: "zlcoud",
    wallpaper: "/images/macos.jpg",
    editions: [
      "macOS Sequoia 15 (Apple Silicon)",
      "macOS Sonoma 14 (Screen Sharing)",
      "macOS Tahoe Beta (H.264 Stream)",
    ],
    accentHex: "#f2f5f8",
  },
  {
    id: "games",
    label: "Cloud Games",
    shortDesc:
      "Pilih Minecraft Java/Rust, Roblox macOS Beta, GTA SA Modern, atau Steam Games (Ubuntu + Proton Experimental).",
    bootTitle: "Steam Games · Minecraft 1.20.4 + Desktop",
    bootSubtitle: "Memulai OpenGL llvmpipe, JVM & VNC FPS Stream…",
    specs: "VNC H.264 · FPS · Minecraft · Roblox · GTA SA · Steam Games",
    protocol: "VNC",
    defaultPort: 5901,
    defaultUser: "gamer",
    wallpaper: "/images/games.jpg",
    editions: [
      "Minecraft Java 1.20.4 + Desktop",
      "Steam Games (Ubuntu + Proton Experimental)",
      "Roblox macOS Beta Runner",
      "GTA SA Modern + Modloader",
      "Rust Server / Client Sandbox",
    ],
    chips: ["Minecraft", "Roblox", "GTA SA", "Steam Games"],
    accentHex: "#22c55e",
  },
];

export function generateRdpContent(opts: {
  host: string;
  port: number;
  username: string;
  edition: string;
}): string {
  return [
    `full address:s:${opts.host}:${opts.port}`,
    `username:s:${opts.username}`,
    `prompt for credentials:i:1`,
    `administrative session:i:1`,
    `screen mode id:i:2`,
    `desktopwidth:i:1920`,
    `desktopheight:i:1080`,
    `session bpp:i:32`,
    `compression:i:1`,
    `keyboardhook:i:2`,
    `audiomode:i:0`,
    `redirectclipboard:i:1`,
    `displayconnectionbar:i:1`,
    `autoreconnection enabled:i:1`,
    `authentication level:i:2`,
    `negotiate security layer:i:1`,
    `// ZLCOUD - ${opts.edition}`,
  ].join("\r\n");
}

export interface SimulatorStep {
  id: number;
  phase: string;
  title: string;
  desc: string;
  screenTitle: string;
  screenBadge: string;
  screenLines: string[];
  highlightAction?: string;
}

export const FAST_MODE_PHASES = ["Panel", "Jalankan", "APK", "Masuk RDP"];

export const FAST_MODE_STEPS: SimulatorStep[] = [
  {
    id: 1,
    phase: "Panel",
    title: "Buka Workspace ZLCOUD",
    desc: "Masuk ke halaman utama ZLCOUD lalu klik tombol Masuk menggunakan Google, GitHub, atau email.",
    screenTitle: "ZLCOUD Workspace",
    screenBadge: "Login",
    screenLines: [
      "Pilih metode autentikasi cepat:",
      "• Lanjut dengan Google",
      "• Lanjut dengan GitHub",
      "• Masuk dengan email (auto-daftar)",
    ],
    highlightAction: "Masuk ke Akun",
  },
  {
    id: 2,
    phase: "Panel",
    title: "Pilih tab ZLPanel",
    desc: "Di sidebar Workspace, buka menu ZLPanel (mode Fast) untuk membuat instance secara instan tanpa edit YAML.",
    screenTitle: "ZLPanel · Mode Fast",
    screenBadge: "Siap",
    screenLines: [
      "Status Runner: 0 / 3 slot aktif",
      "Mode aktif: Fast Provisioning",
      "Kredensial privat tersimpan di akun.",
    ],
    highlightAction: "Buka ZLPanel",
  },
  {
    id: 3,
    phase: "Panel",
    title: "Validasi GitHub PAT",
    desc: "Masukkan Personal Access Token GitHub dengan scope repo & workflow agar sistem dapat membuat repo otomatis.",
    screenTitle: "GitHub Token Check",
    screenBadge: "Validasi",
    screenLines: [
      "Scope diperlukan: repo, workflow",
      "Token diuji secara lokal / backend",
      "Status: Token valid (contoh demo)",
    ],
    highlightAction: "Verifikasi Token",
  },
  {
    id: 4,
    phase: "Panel",
    title: "Auto-setup Repository",
    desc: "ZLPanel menyiapkan repository privat dan file workflow runner secara otomatis di akun GitHub kamu.",
    screenTitle: "Repository Setup",
    screenBadge: "Otomatis",
    screenLines: [
      "Membuat repo zlcoud-runner-01...",
      "Menulis .github/workflows/build.yml",
      "Mengatur secret tunnel terenkripsi.",
    ],
    highlightAction: "Setup Selesai",
  },
  {
    id: 5,
    phase: "Jalankan",
    title: "Pilih Sistem Operasi",
    desc: "Tentukan Windows Server, Ubuntu LTS, macOS Sequoia, atau Cloud Games sesuai kebutuhan proyek.",
    screenTitle: "Pilih OS & Edisi",
    screenBadge: "Config",
    screenLines: [
      "Pilihan: Windows Server 2022",
      "Spek: 2–4 vCPU · 7–14 GB RAM",
      "Durasi sesi: hingga 6 jam / run",
    ],
    highlightAction: "Windows Server 2022",
  },
  {
    id: 6,
    phase: "Jalankan",
    title: "Atur Password Instance",
    desc: "Pilih Auto-generate untuk password acak yang kuat atau Customize untuk memakai password buatanmu.",
    screenTitle: "Kredensial Akses",
    screenBadge: "Keamanan",
    screenLines: [
      "Mode: Auto / Customize",
      "Username: Administrator",
      "Password hanya tampil di panel privat.",
    ],
    highlightAction: "Password Siap",
  },
  {
    id: 7,
    phase: "Jalankan",
    title: "Klik Start Server",
    desc: "Tekan tombol Start untuk memicu proses booting dan pantau setiap tahap di Live Terminal.",
    screenTitle: "Live Terminal",
    screenBadge: "Booting",
    screenLines: [
      "[00:01] Memicu runner slot #1...",
      "[00:12] Menarik image & tunnel TCP...",
      "[00:28] Membuka port RDP 3389...",
    ],
    highlightAction: "Booting 64%",
  },
  {
    id: 8,
    phase: "Jalankan",
    title: "Verifikasi Telegram (1x)",
    desc: "Jika ingin notifikasi backup ke Telegram, hubungkan sekali dengan bot ZLCOUD. Opsional untuk mode Fast.",
    screenTitle: "Sinkron Bot Telegram",
    screenBadge: "Opsional",
    screenLines: [
      "Bot: @ZLCoudBot",
      "Kirim /start untuk menautkan ID",
      "Mode Fast tetap jalan tanpa Telegram.",
    ],
    highlightAction: "Tautkan Bot",
  },
  {
    id: 9,
    phase: "Jalankan",
    title: "Status Server Ready",
    desc: "Setelah booting selesai, IP:Port, Username, dan Password langsung muncul di kartu Server Ready.",
    screenTitle: "Server Ready",
    screenBadge: "Online",
    screenLines: [
      "Host: rdp-demo.zlcoud.local:13389",
      "User: Administrator",
      "Unduh file .RDP langsung dari panel.",
    ],
    highlightAction: "Unduh .RDP",
  },
  {
    id: 10,
    phase: "APK",
    title: "Unduh ZLCOUD Console APK",
    desc: "Buka halaman Aplikasi Android untuk mengunduh APK ringan bebas iklan (v1.2.0 Build 32).",
    screenTitle: "Android APK v1.2.0",
    screenBadge: "Build 32",
    screenLines: [
      "Ukuran ringan · Android 8.0+",
      "Dukung RDP, VNC H.264 & SSH",
      "Bebas iklan & auto-update.",
    ],
    highlightAction: "Unduh APK",
  },
  {
    id: 11,
    phase: "APK",
    title: "Izinkan & Pasang APK",
    desc: "Aktifkan izin sumber tidak dikenal di pengaturan Android lalu selesaikan instalasi.",
    screenTitle: "Installer Android",
    screenBadge: "Install",
    screenLines: [
      "Buka file zlcoud-console.apk",
      "Izinkan instalasi dari browser",
      "Tunggu hingga muncul tombol Buka.",
    ],
    highlightAction: "Pasang Aplikasi",
  },
  {
    id: 12,
    phase: "Masuk RDP",
    title: "Login & Sinkronisasi Akun",
    desc: "Masuk di aplikasi Android dengan akun yang sama agar sesi aktif di ZLPanel otomatis tersinkronisasi.",
    screenTitle: "Sinkronisasi ZLPanel",
    screenBadge: "Tersambung",
    screenLines: [
      "Akun terdeteksi: Slot #1 Aktif",
      "Auto-fill IP, Port & Password",
      "Tidak perlu ketik ulang kredensial.",
    ],
    highlightAction: "Sinkron Otomatis",
  },
  {
    id: 13,
    phase: "Masuk RDP",
    title: "Terhubung ke Desktop Cloud",
    desc: "Tekan Connect untuk membuka sesi Windows RDP 120Hz, Ubuntu SSH, atau macOS H.264 Stream.",
    screenTitle: "Desktop Aktif",
    screenBadge: "120Hz",
    screenLines: [
      "Koneksi terenkripsi aktif",
      "Keyboard & mouse USB/BT siap",
      "Watchdog 24/7 menjaga sesi stabil.",
    ],
    highlightAction: "Sesi Terhubung ✓",
  },
];

export const FORK_MODE_PHASES = ["Tiket", "GitHub", "Actions", "Telegram"];

export const FORK_MODE_STEPS: SimulatorStep[] = [
  {
    id: 1,
    phase: "Tiket",
    title: "Buka tab Deploy Server",
    desc: "Masuk ke ZLPanel lalu pindah ke tab Deploy Server untuk menggunakan alur Fork Mode manual.",
    screenTitle: "Deploy Server",
    screenBadge: "Fork Mode",
    screenLines: [
      "Alur kontrol penuh via GitHub",
      "Cocok untuk kustomisasi workflow",
      "Kredensial dikirim via Bot Telegram.",
    ],
    highlightAction: "Pilih Fork Mode",
  },
  {
    id: 2,
    phase: "Tiket",
    title: "Pilih Keluarga OS",
    desc: "Tentukan apakah kamu ingin men-deploy Windows, Ubuntu, macOS, atau Cloud Games.",
    screenTitle: "Pilihan Template",
    screenBadge: "OS",
    screenLines: [
      "windows-server-2022.yml",
      "ubuntu-xfce-ssh.yml",
      "macos-sequoia-vnc.yml",
    ],
    highlightAction: "Template Dipilih",
  },
  {
    id: 3,
    phase: "Tiket",
    title: "Buat Tiket Deployment",
    desc: "Generate ID tiket unik untuk menautkan run GitHub Actions dengan akun Telegram pribadimu.",
    screenTitle: "Tiket #ZLC-4821",
    screenBadge: "Generated",
    screenLines: [
      "Ticket ID: ZLC-4821-DEMO",
      "Berlaku: 30 menit",
      "Simpan ID untuk verifikasi bot.",
    ],
    highlightAction: "Salin Ticket ID",
  },
  {
    id: 4,
    phase: "Tiket",
    title: "Tautkan Username Telegram",
    desc: "Masukkan @username Telegram atau jalankan /start pada bot ZLCOUD agar kredensial privat terkirim.",
    screenTitle: "Telegram Link",
    screenBadge: "Wajib",
    screenLines: [
      "Buka @ZLCoudBot di Telegram",
      "Kirim /bind ZLC-4821-DEMO",
      "Bot siap menerima IP & sandi.",
    ],
    highlightAction: "Kirim /bind",
  },
  {
    id: 5,
    phase: "GitHub",
    title: "Siapkan Repository Kosong",
    desc: "Buat repository baru (Public atau Private) di akun GitHub milikmu.",
    screenTitle: "GitHub New Repo",
    screenBadge: "Repo",
    screenLines: [
      "Nama: zlcoud-fork-runner",
      "Visibility: Private (disarankan)",
      "Inisialisasi dengan README.",
    ],
    highlightAction: "Create Repository",
  },
  {
    id: 6,
    phase: "GitHub",
    title: "Buat Folder Workflows",
    desc: "Tambahkan file baru di jalur .github/workflows/build.yml.",
    screenTitle: "Add Workflow File",
    screenBadge: "Manual",
    screenLines: [
      "Path: .github/workflows/build.yml",
      "Pastikan ekstensi .yml benar",
      "Hindari spasi berlebih di YAML.",
    ],
    highlightAction: "New File",
  },
  {
    id: 7,
    phase: "GitHub",
    title: "Salin Konfigurasi YAML",
    desc: "Tempel konfigurasi YAML dari tab Deploy Server ke dalam file build.yml.",
    screenTitle: "build.yml Editor",
    screenBadge: "YAML",
    screenLines: [
      "name: ZLCOUD Runner",
      "on: workflow_dispatch",
      "runs-on: windows-latest",
    ],
    highlightAction: "Salin YAML",
  },
  {
    id: 8,
    phase: "GitHub",
    title: "Tambahkan Repository Secrets",
    desc: "Masukkan TELEGRAM_BOT_TOKEN, CHAT_ID, dan ZLCOUD_PASSWORD di Settings → Secrets.",
    screenTitle: "Actions Secrets",
    screenBadge: "Rahasia",
    screenLines: [
      "ZLCOUD_TICKET_ID",
      "ZLCOUD_PASSWORD",
      "TELEGRAM_CHAT_ID",
    ],
    highlightAction: "Simpan Secrets",
  },
  {
    id: 9,
    phase: "GitHub",
    title: "Commit ke Branch Main",
    desc: "Simpan perubahan file build.yml langsung ke branch main.",
    screenTitle: "Commit Changes",
    screenBadge: "Saved",
    screenLines: [
      "Message: add zlcoud workflow",
      "Branch: main",
      "Workflow siap dijalankan.",
    ],
    highlightAction: "Commit",
  },
  {
    id: 10,
    phase: "Actions",
    title: "Buka Tab Actions",
    desc: "Masuk ke menu Actions di repository GitHub untuk melihat daftar workflow.",
    screenTitle: "GitHub Actions",
    screenBadge: "Tab",
    screenLines: [
      "All workflows",
      "• ZLCOUD Runner",
      "Status: Menunggu trigger",
    ],
    highlightAction: "Pilih Workflow",
  },
  {
    id: 11,
    phase: "Actions",
    title: "Aktifkan Workflow Dispatch",
    desc: "Jika muncul peringatan izin, klik Enable workflows terlebih dahulu.",
    screenTitle: "Enable Actions",
    screenBadge: "Izin",
    screenLines: [
      "Izin runner diperlukan",
      "Klik 'I understand my workflows'",
      "Siap menjalankan sesi pertama.",
    ],
    highlightAction: "Enable",
  },
  {
    id: 12,
    phase: "Actions",
    title: "Klik Run Workflow",
    desc: "Pilih branch main dan tekan Run workflow untuk memulai alokasi runner.",
    screenTitle: "Trigger Run",
    screenBadge: "Dispatch",
    screenLines: [
      "Branch: main",
      "Input OS: Windows Server",
      "Menjadwalkan job di runner...",
    ],
    highlightAction: "Run Workflow",
  },
  {
    id: 13,
    phase: "Actions",
    title: "Pantau Step Inisialisasi",
    desc: "Runner menyiapkan OS, firewall, akun user, dan layanan remote desktop.",
    screenTitle: "Build Job Logs",
    screenBadge: "Running",
    screenLines: [
      "✓ Checkout repository",
      "✓ Configure RDP/VNC service",
      "⟳ Establishing secure tunnel...",
    ],
    highlightAction: "Log Aktif",
  },
  {
    id: 14,
    phase: "Actions",
    title: "Bangun Tunnel Port",
    desc: "Sistem membuka alamat IP dan port publik sementara atau sticky port.",
    screenTitle: "TCP Tunnel",
    screenBadge: "Tunnel",
    screenLines: [
      "Mapping 3389 → remote port",
      "Enkripsi TLS aktif",
      "Uji latensi: 42ms",
    ],
    highlightAction: "Port Terbuka",
  },
  {
    id: 15,
    phase: "Actions",
    title: "Kirim Payload ke Bot",
    desc: "Job mengirimkan detail koneksi ke chat Telegram pribadimu melalui webhook.",
    screenTitle: "Webhook Notify",
    screenBadge: "Sending",
    screenLines: [
      "POST /webhook/telegram",
      "Status: 200 OK",
      "Cek aplikasi Telegram sekarang.",
    ],
    highlightAction: "Terkirim",
  },
  {
    id: 16,
    phase: "Telegram",
    title: "Terima Pesan Kredensial",
    desc: "Bot ZLCOUD mengirimkan host, port, username, dan password di chat privat.",
    screenTitle: "Chat @ZLCoudBot",
    screenBadge: "Pesan Baru",
    screenLines: [
      "RDP Siap Digunakan!",
      "Host: 203.0.113.24:13389",
      "User: Administrator",
    ],
    highlightAction: "Salin Host",
  },
  {
    id: 17,
    phase: "Telegram",
    title: "Buka Remote Desktop / App",
    desc: "Gunakan Microsoft Remote Desktop, VNC Viewer, SSH, atau ZLCOUD Android App.",
    screenTitle: "Klien Remote",
    screenBadge: "Connect",
    screenLines: [
      "Tempel Host:Port dari bot",
      "Masukkan Username & Password",
      "Terima peringatan sertifikat.",
    ],
    highlightAction: "Connect",
  },
  {
    id: 18,
    phase: "Telegram",
    title: "Aktifkan Watchdog & Log",
    desc: "Gunakan perintah /status di bot untuk memantau sisa waktu dan kesehatan sesi.",
    screenTitle: "Monitoring",
    screenBadge: "Aktif",
    screenLines: [
      "Uptime: 00:05:12",
      "Sisa durasi: 05:54:48",
      "Watchdog: Standby",
    ],
    highlightAction: "/status",
  },
  {
    id: 19,
    phase: "Telegram",
    title: "Hentikan Sesi Setelah Selesai",
    desc: "Kirim /stop atau batalkan job di GitHub Actions agar kuota runner tetap hemat.",
    screenTitle: "Sesi Diakhiri",
    screenBadge: "Stopped",
    screenLines: [
      "Tunnel ditutup dengan aman",
      "Data sementara dibersihkan",
      "Siap dipakai ulang kapan saja.",
    ],
    highlightAction: "Selesai ✓",
  },
];

export const FAST_FAQS = [
  {
    q: "Mengapa validasi GitHub PAT gagal?",
    a: "Pastikan token memiliki scope `repo` dan `workflow`, serta belum kedaluwarsa. Pada mode demo tanpa backend, validasi dilakukan secara simulasi di browser.",
  },
  {
    q: "Di mana saya melihat password RDP di mode Fast?",
    a: "IP, port, username, dan password tampil langsung di kartu Server Ready dalam ZLPanel dan dapat diunduh sebagai file `.rdp`.",
  },
  {
    q: "Berapa banyak sesi yang bisa berjalan bersamaan?",
    a: "Setiap akun mendukung hingga 3 slot instance aktif secara bersamaan dengan pemantauan status otomatis.",
  },
  {
    q: "Kenapa port berubah setiap kali instance dimulai ulang?",
    a: "Aktifkan fitur Sticky Port di panel sesi agar alamat tunnel tetap konsisten selama periode penggunaan.",
  },
  {
    q: "Apakah mode Fast wajib memakai Telegram?",
    a: "Tidak. Telegram hanya opsional untuk notifikasi cadangan. Semua kredensial mode Fast langsung tersedia di ZLPanel.",
  },
];

export const FORK_FAQS = [
  {
    q: "Di mana saya harus meletakkan file workflow?",
    a: "File harus berada tepat di jalur `.github/workflows/build.yml` pada branch utama repository kamu.",
  },
  {
    q: "Mengapa bot Telegram tidak mengirimkan password?",
    a: "Pastikan kamu sudah mengirim `/start` dan menautkan Ticket ID yang benar, serta `TELEGRAM_CHAT_ID` dan `TELEGRAM_BOT_TOKEN` sudah diisi di Secrets.",
  },
  {
    q: "Apa yang terjadi jika job GitHub Actions berhenti di tengah jalan?",
    a: "Cek tab Actions untuk membaca pesan error. Biasanya disebabkan oleh secret kosong atau batas durasi runner tercapai.",
  },
  {
    q: "Bolehkah repository Fork Mode diatur menjadi Private?",
    a: "Sangat disarankan menggunakan repository Private agar log dan konfigurasi workflow tidak terlihat publik.",
  },
  {
    q: "Bagaimana cara memperpanjang sesi yang hampir habis?",
    a: "Jalankan ulang workflow dari tab Actions atau gunakan Sticky Port setelah backend provisioning kamu aktif.",
  },
];

export const AUP_RULES = [
  {
    title: "Cryptocurrency Mining",
    desc: "Dilarang keras menjalankan miner kripto, hash cracking, atau beban CPU/GPU abusif di seluruh instance.",
  },
  {
    title: "Serangan Jaringan",
    desc: "Dilarang melakukan DDoS, port scanning, brute-force, atau aktivitas yang mengganggu jaringan pihak ketiga.",
  },
  {
    title: "Konten Ilegal",
    desc: "Dilarang menyimpan atau mendistribusikan malware, phishing kit, maupun konten yang melanggar hukum.",
  },
  {
    title: "Bypass Batas Layanan",
    desc: "Dilarang memanipulasi batas 3 slot runner, otomasi spam tiket, atau mengeksploitasi celah sistem.",
  },
];
