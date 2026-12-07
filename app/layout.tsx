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

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://dolphinlauncher.com",
  ),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    images: [
      {
        url: "/images/screenshots/classic-desktop-v08.webp",
        width: 1600,
        height: 900,
        alt: "Dolphin Launcher Classic Desktop Mode on Linux",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/screenshots/classic-desktop-v08.webp"],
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
