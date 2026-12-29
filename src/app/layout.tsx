import type { Metadata } from "next";
import { Noto_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { AuthModal } from "@/components/AuthModal";
import { AdFreeModal } from "@/components/AdFreeModal";
import { ArchitectureModal } from "@/components/ArchitectureModal";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: "ZLCOUD | Cloud RDP, Steam Games, Downloader & Aplikasi Android",
  description:
    "Platform workstation cloud untuk belajar dan proyek. Jalankan Windows Server, Ubuntu LTS, macOS, Steam Games, serta downloader media lintas platform.",
  keywords: [
    "ZLCOUD",
    "ZLPanel",
    "cloud rdp",
    "rdp gratis indonesia",
    "cloud gaming steam",
    "web downloader tiktok youtube instagram",
  ],
  openGraph: {
    title: "ZLCOUD | Cloud RDP, Steam Games & Downloader",
    description:
      "Jalankan Windows Server, Ubuntu, macOS, dan sesi Steam Games dari web maupun Android.",
    locale: "id_ID",
    type: "website",
    images: [{ url: "/logo.jpg", width: 1024, height: 1024, alt: "ZLCOUD" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZLCOUD | Cloud RDP, Steam Games & Downloader",
    description:
      "Jalankan Windows Server, Ubuntu, macOS, dan sesi Steam Games dari web maupun Android.",
    images: ["/logo.jpg"],
  },
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="dark"
      className={`scroll-smooth dark ${notoSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <AppProvider>
          {children}
          <AuthModal />
          <AdFreeModal />
          <ArchitectureModal />
        </AppProvider>
      </body>
    </html>
  );
}
