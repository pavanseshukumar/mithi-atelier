import type { NextConfig } from "next";

/**
 * The public address, for canonical links, the sitemap, robots.txt and links in emails.
 * Every Netlify build (production and previews) names the atelier's own domain, so search engines
 * only ever learn that one. NEXT_PUBLIC_SITE_URL overrides it; local builds keep localhost.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (process.env.NETLIFY ? "https://svmithi.com" : undefined);

const nextConfig: NextConfig = {
  ...(siteUrl ? { env: { NEXT_PUBLIC_SITE_URL: siteUrl } } : {}),
  cacheComponents: true,
  devIndicators: false,
  partialPrefetching: true,
  // The old Netlify address sends visitors and search engines to the atelier's own domain, path and all.
  // Deploy previews keep their own addresses (deploy-preview-N--mithi-atelier.netlify.app).
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "mithi-atelier.netlify.app" }],
        destination: "https://svmithi.com/:path*",
        permanent: true,
      },
    ];
  },
  // the owner dashboard: never indexed, framed or cached by a shared cache
  async headers() {
    return [
      {
        source: "/owner/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
      // unpublished projects, for the signed-in owner only
      {
        source: "/preview/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      // the atelier's own pictures, shared from Google Drive (see drive() in src/content/site.ts)
      { protocol: "https", hostname: "lh3.googleusercontent.com", pathname: "/d/**" },
    ],
  },
};

export default nextConfig;
