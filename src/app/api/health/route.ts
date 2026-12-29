import { NextResponse } from "next/server";
import { APP_CONFIG } from "@/lib/config";

export async function GET() {
  return NextResponse.json({
    ok: true,
    app: APP_CONFIG.appName,
    mode: APP_CONFIG.mode,
    integrations: {
      firebaseAuth: Boolean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY),
      mongodb: Boolean(process.env.MONGODB_URI),
      supabase: Boolean(process.env.SUPABASE_URL),
      redis: Boolean(process.env.REDIS_URL),
      downloaderWorker: Boolean(process.env.EXTERNAL_DOWNLOADER_API_URL),
      telegramBot: Boolean(process.env.TELEGRAM_BOT_TOKEN),
      rdpProvisioning: Boolean(process.env.PROVISIONING_API_URL),
      analytics: Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
    },
  });
}
