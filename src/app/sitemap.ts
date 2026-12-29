import type { MetadataRoute } from "next";
import { APP_CONFIG } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/free-rdp", "/downloader", "/download", "/docs"];
  return routes.map((route) => ({
    url: `${APP_CONFIG.appUrl}${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
