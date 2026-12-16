import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Suspense } from "react";
import { ScrollReset, SmoothScroll } from "@/components/motion/SmoothScroll";
import { CursorLabel } from "@/components/motion/CursorLabel";
import { Preloader } from "@/components/layout/Preloader";
import { BackToTop } from "@/components/ui/BackToTop";
import { brand, settings } from "@/content/site";
import { services } from "@/content/services";
import "./globals.css";

/** Headings and display type. Body text is Manrope. */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "S.V. MITHI ATELIER is a boutique residential interior design atelier offering personalised home interiors and online interior design across India. Where Stories Become Spaces.";

export const metadata: Metadata = {
  metadataBase: new URL(settings.siteUrl),
  title: {
    default: `${brand.name} — Residential Interior Design in India`,
    template: `%s — ${brand.name}`,
  },
  description,
  applicationName: brand.name,
  keywords: [
    brand.name,
    ...brand.alternateNames,
    "interior designer",
    "residential interior design",
    "online interior design India",
    "home interiors",
    "modular kitchen design",
    "3D interior visualisation",
  ],
  authors: [{ name: brand.founder.name }],
  creator: brand.name,
  alternates: { canonical: "/" },
  // Google Search Console's HTML-tag check: set GOOGLE_SITE_VERIFICATION to the code it gives.
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: brand.name,
    title: `${brand.name} — ${brand.tagline}`,
    description,
  },
  twitter: { card: "summary_large_image", title: `${brand.name} — ${brand.tagline}`, description },
};

export const viewport: Viewport = {
  themeColor: "#F1EDE5",
};

const site = settings.siteUrl.replace(/\/$/, "");

/** What Google reads about the atelier: the website (its name in results) and the business. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site}/#website`,
      name: brand.name,
      alternateName: brand.alternateNames,
      url: `${site}/`,
      inLanguage: "en-IN",
      publisher: { "@id": `${site}/#atelier` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site}/#atelier`,
      name: brand.name,
      alternateName: brand.alternateNames,
      slogan: brand.tagline,
      description,
      url: `${site}/`,
      logo: `${site}/logo-mark.png`,
      image: `${site}/opengraph-image.jpg`,
      areaServed: { "@type": "Country", name: "India" },
      founder: { "@type": "Person", name: brand.founder.name, jobTitle: brand.founder.title },
      knowsAbout: ["Residential interior design", "Space planning", "3D visualisation", "Modular kitchen design", "Wardrobe design"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Interior design services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.short, url: `${site}/services#${s.slug}` },
        })),
      },
      ...(settings.email ? { email: settings.email } : {}),
      ...(settings.phone ? { telephone: settings.phone } : {}),
      ...(settings.instagram ? { sameAs: [settings.instagram] } : {}),
    },
  ],
};

const headScript = `(function(){var d=document.documentElement;d.classList.add("js");try{if(location.pathname.indexOf("/owner")!==0&&!sessionStorage.getItem("mithi-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("preloading");sessionStorage.setItem("mithi-intro","1");setTimeout(function(){d.classList.remove("preloading")},4200)}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body>
        {/* Marks that script runs; on the first page of a visit, also plays the intro. It opens the
            body rather than sitting in <head>: Next splices its metadata into <head> and, in Turbopack
            builds, moved this tag behind it, so React's hydration found a <meta> where it expected this
            script, re-rendered the whole document and dropped the "js" class (and with it the hero's
            scroll length). It still runs before anything in the body paints. */}
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-espresso focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        <Suspense fallback={null}>
          <ScrollReset />
        </Suspense>
        <CursorLabel />
        <Header />
        <main id="main" className="relative z-10 bg-ivory">
          {children}
        </main>
        <Footer />
        <BackToTop />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
