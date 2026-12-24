import type { Metadata } from "next";
import {
  DM_Sans,
  Outfit,
  Playfair_Display,
  Space_Mono,
} from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { StarCursor } from "@/components/ui/star-cursor";
import { en } from "@/lib/i18n/en";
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

const SITE_TITLE = "Dolphin Launcher — Native Linux Game Launcher";
const SITE_DESCRIPTION =
  "Linux game launcher written in Rust + GPUI with Dolphin Proton, Dolphin HUD, Classic & Gamepad modes, and support for 14 PC titles.";
const OG_IMAGE_PATH = "/images/og-hero-v2.jpg";

const SITE_ORIGIN = resolveSiteOrigin();
const GOOGLE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;

const STRUCTURED_DATA_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      name: "Dolphin Launcher",
      alternateName: ["Dolphin Launcher Linux", "Dolphin Proton"],
      url: `${SITE_ORIGIN}/`,
      description: SITE_DESCRIPTION,
      inLanguage: ["en", "id"],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      name: "Dolphin Launcher",
      url: `${SITE_ORIGIN}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_ORIGIN}/favicon-512x512.png`,
        width: 512,
        height: 512,
      },
      sameAs: [
        "https://github.com/budicuy/dolphin-launcher",
        "https://github.com/budicuy/dolphin-proton",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_ORIGIN}/#software`,
      name: "Dolphin Launcher",
      alternateName: "Dolphin Linux Game Launcher",
      applicationCategory: "GameApplication",
      operatingSystem: "Linux",
      url: `${SITE_ORIGIN}/`,
      downloadUrl: "https://github.com/budicuy/dolphin-launcher/releases",
      image: `${SITE_ORIGIN}${OG_IMAGE_PATH}`,
      screenshot: [
        `${SITE_ORIGIN}/images/screenshots/classic-desktop-v08.webp`,
        `${SITE_ORIGIN}/images/screenshots/gamepad-console-v08.webp`,
      ],
      description: SITE_DESCRIPTION,
      license: "https://opensource.org/licenses/MIT",
      author: {
        "@id": `${SITE_ORIGIN}/#organization`,
      },
      featureList: [
        "Native Rust + GPUI interface (no Electron or WebView)",
        "Dual Classic Desktop and full-screen Gamepad Mode",
        "Built-in Dolphin Proton x86-64-v3 Linux runtime",
        "Built-in Dolphin HUD performance overlay (Vulkan & OpenGL)",
        "Per-game Wine prefix management and delta updates",
        "Direct support for Genshin Impact, Honkai: Star Rail, Honkai Impact 3rd, Wuthering Waves, Zenless Zone Zero, Arknights: Endfield, Punishing: Gray Raven, Neverness to Everness, Silver Palace, Aniimo, Petit Planet, Arknights, Stella Sora, and Girls' Frontline 2: Exilium",
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      sameAs: [
        "https://github.com/budicuy/dolphin-launcher",
        "https://github.com/budicuy/dolphin-proton",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_ORIGIN}/#faq`,
      mainEntity: en.installFaq.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  applicationName: "Dolphin Launcher",
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "Dolphin Launcher",
    "Dolphin Launcher Linux",
    "Linux game launcher",
    "Linux anime game launcher",
    "Dolphin Proton",
    "Rust GPUI",
    "Genshin Impact Linux",
    "Honkai Star Rail Linux",
    "Honkai Impact 3rd Linux",
    "Zenless Zone Zero Linux",
    "Wuthering Waves Linux",
    "Arknights Endfield Linux",
    "Punishing Gray Raven Linux",
    "Neverness to Everness Linux",
    "Silver Palace Linux",
    "Aniimo Linux",
    "Petit Planet Linux",
    "Arknights Linux",
    "Stella Sora Linux",
    "Girls Frontline 2 Exilium Linux",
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
      className={`${outfit.variable} ${playfairDisplay.variable} ${dmSans.variable} ${spaceMono.variable} dark min-h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-ink font-sans selection:bg-accent/35 selection:text-ink-strong flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(STRUCTURED_DATA_GRAPH),
          }}
        />
        <AppProviders>{children}</AppProviders>
        <StarCursor />
      </body>
    </html>
  );
}
