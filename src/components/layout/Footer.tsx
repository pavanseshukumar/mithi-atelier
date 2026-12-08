import Link from "next/link";
import { brand, nav, settings } from "@/content/site";

/** On large screens the page lifts away to reveal the footer beneath it. */
export function Footer() {
  const contact = [
    settings.email && { label: settings.email, href: `mailto:${settings.email}` },
    settings.phone && { label: settings.phone, href: `tel:${settings.phone.replace(/\s/g, "")}` },
    settings.whatsapp && { label: "WhatsApp", href: `https://wa.me/${settings.whatsapp}` },
    settings.instagram && { label: "Instagram", href: settings.instagram },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="footer-reveal bg-espresso-deep text-ivory">
      <div className="frame pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="serif text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-[1.05] italic">Every home begins with a story.</p>
            <Link href="/start-your-project" className="btn btn-ivory mt-8">
              <span>Start Your Project</span>
            </Link>
          </div>
          <div className="md:col-span-3 md:col-start-7">
            <p className="label text-stone">Explore</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[1.0625rem] md:grid-cols-1">
              {[...nav.slice(1), { label: "Mithi Online", href: "/mithi-online" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="u-link">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="label text-stone">Studio</p>
            <p className="mt-5 text-ivory/85">{settings.serviceArea}.</p>
            <ul className="mt-4 space-y-2.5 text-[1.0625rem]">
              {contact.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="u-link">
                    {c.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/services#packages" className="u-link">
                  Design Packages
                </Link>
              </li>
              <li>
                <Link href="/contact#faq" className="u-link">
                  Questions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/20 pt-6 text-small text-ivory/75 md:flex-row md:items-center md:justify-between">
          <p>
            © {brand.copyrightYear} {brand.name}
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href="/privacy" className="u-link">
              Privacy Policy
            </Link>
            <Link href="/credits" className="u-link">
              Photo credits
            </Link>
          </p>
        </div>
      </div>

      {/* the name and its caption, set edge to edge and fading into the field */}
      <div className="relative mt-10 overflow-hidden select-none md:mt-14" aria-hidden>
        <svg viewBox="0 0 1000 90" className="block w-full overflow-visible" preserveAspectRatio="xMidYMax meet">
          <defs>
            <linearGradient id="footer-bleed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--ivory)" stopOpacity="0.95" />
              <stop offset="0.55" stopColor="var(--ivory)" stopOpacity="0.55" />
              <stop offset="1" stopColor="var(--ivory)" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="86"
            textLength="1000"
            lengthAdjust="spacing"
            fill="url(#footer-bleed)"
            className="serif"
            style={{ fontSize: 122, letterSpacing: "-0.02em" }}
          >
            {brand.name}
          </text>
        </svg>
        <p className="mx-[0.4vw] pt-[1.2vw] pb-[2.2vw] text-justify text-[clamp(0.6875rem,1.45vw,1.375rem)] leading-none font-medium tracking-[0.3em] text-stone/45 uppercase [text-align-last:justify]">
          {brand.tagline}
        </p>
      </div>
    </footer>
  );
}
