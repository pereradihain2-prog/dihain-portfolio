import type { MetadataRoute } from "next";
import { seo } from "@/content/site";

/**
 * Single-page site → one sitemap entry. Uses the real URL once
 * seo.siteUrl is set in site.ts (⚠️ PENDING until first deploy).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: seo.siteUrl ?? "https://example.com", // ⚠️ replaced by siteUrl after deploy
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
