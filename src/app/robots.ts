import type { MetadataRoute } from "next";
import { seo } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    // Sitemap URL activates once siteUrl is set in site.ts
    ...(seo.siteUrl && { sitemap: `${seo.siteUrl}/sitemap.xml` }),
  };
}
