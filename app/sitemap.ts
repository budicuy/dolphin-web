import type { MetadataRoute } from "next";
import { resolveSiteOrigin } from "@/lib/site-origin";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = resolveSiteOrigin();
  return [
    {
      url: `${origin}/`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
