export const APP_CONFIG = {
  appName: process.env.NEXT_PUBLIC_APP_NAME || "ZLCOUD",
  panelName: process.env.NEXT_PUBLIC_PANEL_NAME || "ZLPanel",
  domain: process.env.NEXT_PUBLIC_APP_DOMAIN || "zlcoud.local",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  mode: process.env.NEXT_PUBLIC_APP_MODE || "demo",
  telegramBotUrl:
    process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL || "https://t.me/ZLCoudBot",
  telegramChannelUrl:
    process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL_URL || "https://t.me/zlcoudchannel",
  telegramAdminHandle:
    process.env.NEXT_PUBLIC_TELEGRAM_ADMIN_HANDLE || "@zlcoudadmin",
  whatsappGroupUrl:
    process.env.NEXT_PUBLIC_WHATSAPP_GROUP_URL ||
    "https://chat.whatsapp.com/REPLACE_WITH_YOUR_GROUP",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/zlcoud.id",
  apkDownloadUrl: process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL || "/api/apk/latest",
  apkVersion: "v1.2.0",
  apkBuild: 32,
  adFreeCodePrefix: "ZLCD",
};
