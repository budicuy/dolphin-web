import type { Metadata } from "next";
import { Archivo, Geist_Mono, Instrument_Serif, Inter } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_TITLE = "Dolphin Launcher | Native Linux Game Launcher";
const SITE_DESCRIPTION =
  "A native Rust + GPUI Linux game launcher with dual Classic and Gamepad modes, built-in Dolphin Proton, per-game Wine & prefix tuning, and live delta patching.";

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
        width: 1600,
        height: 900,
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
      className={`${archivo.variable} ${instrumentSerif.variable} ${inter.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-ink font-sans selection:bg-accent/35 selection:text-ink-strong flex flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
