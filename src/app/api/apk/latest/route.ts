import { NextResponse } from "next/server";
import { APP_CONFIG } from "@/lib/config";

export async function GET() {
  return NextResponse.json({
    ok: true,
    mode: "demo",
    app: `${APP_CONFIG.appName} Console`,
    version: APP_CONFIG.apkVersion,
    build: APP_CONFIG.apkBuild,
    minAndroid: "8.0+",
    downloadUrl: null,
    notice:
      "File biner APK Android belum di-host (di-skip). Upload APK ke Supabase S3 / GitHub Releases lalu perbarui NEXT_PUBLIC_APK_DOWNLOAD_URL di .env.local.",
  });
}
