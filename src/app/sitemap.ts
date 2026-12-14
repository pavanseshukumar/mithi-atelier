import type { MetadataRoute } from "next";
import { settings } from "@/content/site";
import { getProjects } from "@/lib/server/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = settings.siteUrl.replace(/\/$/, "");
  const pages = ["", "/about", "/services", "/mithi-online", "/portfolio", "/process", "/contact", "/start-your-project"];
  // Published projects only; those with placeholders never appear. The privacy policy joins once the owner has reviewed it.
  const published = (await getProjects()).filter((p) => p.status === "published").map((p) => `/portfolio/${p.slug}`);
  return [...pages, ...published].map((path) => ({ url: `${base}${path}` }));
}
