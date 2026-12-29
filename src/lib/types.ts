export type ThemeMode = "dark" | "light";

export type OsFamily = "windows" | "ubuntu" | "macos" | "games";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  provider: "email" | "google" | "github";
  avatarInitial: string;
  createdAt: string;
}

export interface AdFreeState {
  active: boolean;
  plan: "7d" | "30d" | null;
  code: string | null;
  expiresAt: string | null;
}

export interface CloudInstance {
  id: string;
  slot: 1 | 2 | 3;
  os: OsFamily;
  edition: string;
  status: "idle" | "booting" | "ready" | "stopped";
  protocol: "RDP" | "SSH" | "VNC";
  host: string;
  port: number;
  username: string;
  password: string;
  stickyPort: boolean;
  watchdog: boolean;
  startedAt: string;
  uptimeSeconds: number;
  logs: string[];
}

export type DownloaderPlatform = "youtube" | "instagram" | "tiktok";
export type YoutubeServer = "v1" | "v2";
export type YoutubeFormat = "video" | "audio";

export interface DownloaderSettings {
  defaultPlatform: DownloaderPlatform;
  defaultYtFormat: YoutubeFormat;
  defaultVideoQuality: string;
  defaultAudioBitrate: string;
}

export interface DownloadHistoryItem {
  id: string;
  platform: DownloaderPlatform;
  url: string;
  title: string;
  formatLabel: string;
  mode: "demo" | "live";
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  author: string;
  role: "admin" | "member" | "system";
  content: string;
  timestamp: string;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: "info" | "ok" | "warn" | "danger";
}
