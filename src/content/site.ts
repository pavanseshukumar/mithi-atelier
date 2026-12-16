/* =====================================================================
   S.V. MITHI ATELIER: brand, business settings and navigation.

   Phase 1: content lives in these typed files.
   Phase 2: the same shapes move into the database and become editable
   from the owner dashboard.

   RULE: anything not yet confirmed is `null`, and the site hides it.
   Never put placeholder contact details here.
   ===================================================================== */

export const brand = {
  name: "S.V. MITHI ATELIER",
  wordmarkTop: "S.V. MITHI",
  wordmarkBottom: "ATELIER",
  tagline: "Where Stories Become Spaces.",
  /** Other ways people type the name, so a search for any of them finds the site. */
  alternateNames: ["SV Mithi Atelier", "S V Mithi Atelier", "Mithi Atelier", "SV Mithi Interiors"],
  copyrightYear: 2026,
  founder: {
    name: "Maidhili Medidi",
    title: "Founder & Interior Designer",
  },
};

/** Business settings. `null` = not configured yet, so it stays hidden on the site. */
export const settings = {
  email: "svmithi.atelier@gmail.com" as string | null,
  phone: null as string | null, // Indian business number, +91
  whatsapp: "917659826403" as string | null, // digits only with country code, e.g. "919xxxxxxxxx"
  instagram: null as string | null, // full URL
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000", // see next.config.ts
  serviceArea: "Online interior design across India",
  locationsStatement:
    "S.V. MITHI ATELIER offers personalised interior design services across India through a collaborative online design experience. On-site assistance and execution support may be available in selected locations, depending on project requirements and local partner availability. Each project is individually assessed to determine the most suitable approach.",
};

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Our Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta: NavItem = { label: "Start Your Project", href: "/start-your-project" };

export type Picture = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** The point that stays in view when the picture is cropped, as a CSS object-position: "50% 30%". */
  focus?: string;
};

/**
 * A picture kept in Google Drive. `id` is the part of its share link between /d/ and /view.
 * The file must stay shared as "Anyone with the link", or the picture disappears from the site.
 */
export const drive = (id: string, width: number, height: number, alt: string): Picture => ({
  src: `https://lh3.googleusercontent.com/d/${id}=w2400`,
  alt,
  width,
  height,
});

/**
 * DEMONSTRATION IMAGES: Unsplash photographs served by picsum.photos
 * (Unsplash licence). They show atmosphere only and are never presented as
 * the atelier's projects. Replace them with original photographs and renders.
 */
export const demo = (id: number, width: number, height: number, alt: string): Picture => ({
  src: `https://picsum.photos/id/${id}/${width}/${height}`,
  alt,
  width,
  height,
});
