import type { Metadata } from "next";
import {
  DM_Sans,
  Outfit,
  Playfair_Display,
  Space_Mono,
} from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { StarCursor } from "@/components/ui/star-cursor";
import { resolveSiteOrigin } from "@/lib/site-origin";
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

const SITE_ORIGIN = resolveSiteOrigin();
const GOOGLE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;

const SOFTWARE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Dolphin Launcher",
  applicationCategory: "GameApplication",
  operatingSystem: "Linux",
  url: `${SITE_ORIGIN}/`,
  downloadUrl: "https://github.com/budicuy/dolphin-launcher/releases",
  image: `${SITE_ORIGIN}${OG_IMAGE_PATH}`,
  description: SITE_DESCRIPTION,
  license: "https://opensource.org/licenses/MIT",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  sameAs: [
    "https://github.com/budicuy/dolphin-launcher",
    "https://github.com/budicuy/dolphin-proton",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Dolphin Launcher",
    "Linux game launcher",
    "Dolphin Proton",
    "Rust GPUI",
    "Genshin Impact Linux",
    "Honkai Star Rail Linux",
    "Zenless Zone Zero Linux",
    "Wuthering Waves Linux",
    "Arknights Endfield Linux",
    "Neverness to Everness Linux",
    "Silver Palace Linux",
    "Aniimo Linux",
  ],
  authors: [{ name: "Dolphin Launcher Contributors" }],
  creator: "Dolphin Launcher",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(GOOGLE_VERIFICATION
    ? { verification: { google: GOOGLE_VERIFICATION } }
    : {}),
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SOFTWARE_JSON_LD),
          }}
        />
        <AppProviders>{children}</AppProviders>
        <StarCursor />
      </body>
    </html>
  );
}
