import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_TITLE = "Dolphin Launcher — Native Linux Game Launcher";
const SITE_DESCRIPTION =
  "A native Rust + GTK4 Linux game launcher with dual Classic and Gamepad modes, built-in Dolphin Proton, per-game Wine & prefix tuning, and live delta patching.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://dolphin-launcher.org",
  ),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    images: [
      {
        url: "/images/screenshots/classic-home-wuwa.webp",
        width: 1920,
        height: 1080,
        alt: "Dolphin Launcher Classic Mode running Wuthering Waves on Linux",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/screenshots/classic-home-wuwa.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-obsidian-950 text-ink-50 font-sans selection:bg-brand-purple/30 selection:text-ink-50 flex flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
