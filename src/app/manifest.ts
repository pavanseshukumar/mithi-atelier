import type { MetadataRoute } from "next";
import { brand } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brand.name,
    short_name: "Mithi Atelier",
    description: `${brand.name} — residential interior design across India. ${brand.tagline}`,
    start_url: "/",
    display: "standalone",
    background_color: "#F1EDE5",
    theme_color: "#F1EDE5",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
