import type { MetadataRoute } from "next";
import { settings } from "@/content/site";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = settings.siteUrl.replace(/\/$/, "");
  const pages = ["", "/about", "/services", "/mithi-online", "/portfolio", "/process", "/contact", "/start-your-project"];
  // Published projects only; drafts never appear. The privacy policy joins once the owner has reviewed it.
  const published = projects.filter((p) => p.status === "published").map((p) => `/portfolio/${p.slug}`);
  return [...pages, ...published].map((path) => ({ url: `${base}${path}` }));
}
