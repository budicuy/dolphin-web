import type { Metadata } from "next";
import {
  DM_Sans,
  Outfit,
  Playfair_Display,
  Space_Mono,
} from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { StarCursor } from "@/components/ui/star-cursor";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const SITE_TITLE = "Dolphin Launcher | Native Linux Game Launcher";
const SITE_DESCRIPTION =
  "A native Rust + GPUI Linux game launcher with dual Classic and Gamepad modes, built-in Dolphin Proton, per-game Wine & prefix tuning, and live delta patching.";
const OG_IMAGE_PATH = "/images/og-hero-v1.jpg";

function resolveSiteOrigin(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  return "https://dolphinlauncher.vercel.app";
}

export const metadata: Metadata = {
  metadataBase: new URL(resolveSiteOrigin()),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: "Dolphin Launcher",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Dolphin Launcher — Native Linux Game Launcher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: "Dolphin Launcher — Native Linux Game Launcher",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${playfairDisplay.variable} ${dmSans.variable} ${spaceMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-ink font-sans selection:bg-accent/35 selection:text-ink-strong flex flex-col">
        <AppProviders>{children}</AppProviders>
        <StarCursor />
      </body>
    </html>
  );
}
