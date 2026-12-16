import type { MetadataRoute } from "next";
import { settings } from "@/content/site";
import { getProjects } from "@/lib/server/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = settings.siteUrl.replace(/\/$/, "");
  // How often each page changes and how much it matters, as a hint for crawlers.
  const pages: [string, MetadataRoute.Sitemap[number]["changeFrequency"], number][] = [
    ["", "weekly", 1],
    ["/services", "monthly", 0.9],
    ["/portfolio", "weekly", 0.9],
    ["/mithi-online", "monthly", 0.8],
    ["/about", "monthly", 0.8],
    ["/process", "monthly", 0.7],
    ["/start-your-project", "monthly", 0.7],
    ["/contact", "yearly", 0.6],
  ];
  // Published projects only; those with placeholders never appear. The privacy policy joins once the owner has reviewed it.
  const published = (await getProjects()).filter((p) => p.status === "published");
  const lastModified = new Date();
  return [
    ...pages.map(([path, changeFrequency, priority]) => ({ url: `${base}${path || "/"}`, lastModified, changeFrequency, priority })),
    ...published.map((p) => ({
      url: `${base}/portfolio/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      ...(p.cover && !p.cover.placeholder ? { images: [p.cover.src.startsWith("http") ? p.cover.src : `${base}${p.cover.src}`] } : {}),
    })),
  ];
}
