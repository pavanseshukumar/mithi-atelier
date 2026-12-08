import type { MetadataRoute } from "next";
import { settings } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const base = settings.siteUrl.replace(/\/$/, "");
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/owner"] },
    sitemap: `${base}/sitemap.xml`,
  };
}
