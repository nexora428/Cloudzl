import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = (searchParams.get("url") || "").trim();

  if (!url) {
    return NextResponse.json(
      { ok: false, error: "Parameter 'url' wajib diisi." },
      { status: 400 }
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Format URL tidak valid." },
      { status: 400 }
    );
  }

  if (!/(tiktok\.com|vt\.tiktok\.com|vm\.tiktok\.com)$/i.test(parsed.hostname.replace(/^www\./, ""))) {
    return NextResponse.json(
      { ok: false, error: "URL harus berasal dari TikTok (tiktok.com / vt.tiktok.com)." },
      { status: 400 }
    );
  }

  const externalBase = process.env.EXTERNAL_DOWNLOADER_API_URL;
  if (externalBase) {
    try {
      const target = new URL("/tiktok", externalBase);
      target.searchParams.set("url", url);
      const upstream = await fetch(target.toString(), {
        headers: process.env.EXTERNAL_DOWNLOADER_API_KEY
          ? { Authorization: `Bearer ${process.env.EXTERNAL_DOWNLOADER_API_KEY}` }
          : undefined,
      });
      const data = await upstream.json();
      return NextResponse.json({ ...data, mode: "live" }, { status: upstream.status });
    } catch {
      return NextResponse.json(
        { ok: false, error: "Gagal terhubung ke server downloader eksternal." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    mode: "demo",
    platform: "tiktok",
    sourceUrl: url,
    title: "Pratinjau Video TikTok (Tanpa Watermark + MP3)",
    videoNoWatermarkUrl: null,
    audioMp3Url: null,
    notice:
      "Backend downloader TikTok belum dihubungkan (di-skip). Isi EXTERNAL_DOWNLOADER_API_URL di .env.local untuk tautan unduhan asli.",
  });
}
