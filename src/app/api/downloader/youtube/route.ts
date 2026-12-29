import { NextRequest, NextResponse } from "next/server";

const ALLOWED_VIDEO_QUALITIES = ["144", "240", "360", "480", "720", "1080"];
const ALLOWED_AUDIO_QUALITIES = ["48KBPS", "128KBPS", "256KBPS"];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = (searchParams.get("url") || "").trim();
  const type = searchParams.get("type") === "audio" ? "audio" : "video";
  const server = searchParams.get("server") === "v2" ? "v2" : "v1";
  const quality = (searchParams.get("quality") || (type === "audio" ? "128KBPS" : "720")).toUpperCase();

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

  const isYoutube = /(youtube\.com|youtu\.be)$/i.test(parsed.hostname.replace(/^www\./, ""));
  if (!isYoutube) {
    return NextResponse.json(
      { ok: false, error: "URL harus berasal dari YouTube (youtube.com atau youtu.be)." },
      { status: 400 }
    );
  }

  const validQuality =
    type === "audio"
      ? ALLOWED_AUDIO_QUALITIES.includes(quality)
        ? quality
        : "128KBPS"
      : ALLOWED_VIDEO_QUALITIES.includes(quality)
      ? quality
      : "720";

  // Jika backend downloader asli (yt-dlp / FFmpeg) sudah dikonfigurasi di .env
  const externalBase = process.env.EXTERNAL_DOWNLOADER_API_URL;
  if (externalBase) {
    try {
      const target = new URL("/youtube", externalBase);
      target.searchParams.set("url", url);
      target.searchParams.set("type", type);
      target.searchParams.set("quality", validQuality);
      target.searchParams.set("server", server);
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

  // Fallback Mode Demo (backend yt-dlp / FFmpeg di-skip)
  return NextResponse.json({
    ok: true,
    mode: "demo",
    platform: "youtube",
    server,
    type,
    quality: validQuality,
    sourceUrl: url,
    title: `Pratinjau YouTube (${type === "audio" ? "MP3 " + validQuality : validQuality + "p"})`,
    duration: "03:42",
    thumbnail: "/images/windows.jpg",
    downloadUrl: null,
    notice:
      "Backend downloader yt-dlp / FFmpeg belum dihubungkan (di-skip). Isi EXTERNAL_DOWNLOADER_API_URL di .env.local untuk mengaktifkan tautan unduhan asli.",
  });
}
