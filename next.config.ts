import type { NextConfig } from "next";

/**
 * The public address, for canonical links, the sitemap and robots.txt. Set NEXT_PUBLIC_SITE_URL
 * once the site has its own domain; until then Netlify's primary address (its build-time URL) is used,
 * so search engines are never pointed at localhost.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;

const nextConfig: NextConfig = {
  ...(siteUrl ? { env: { NEXT_PUBLIC_SITE_URL: siteUrl } } : {}),
  cacheComponents: true,
  devIndicators: false,
  partialPrefetching: true,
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
