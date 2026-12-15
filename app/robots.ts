import type { MetadataRoute } from "next";
import { resolveSiteOrigin } from "@/lib/site-origin";

export default function robots(): MetadataRoute.Robots {
  const origin = resolveSiteOrigin();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/install.sh"],
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
