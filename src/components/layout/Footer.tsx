import Link from "next/link";
import { brand, nav, settings } from "@/content/site";
import { Star } from "@/components/ui/Marquee";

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
            <p className="serif text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-[1.05] italic">{brand.tagline}</p>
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

      {/* the wordmark, set across the full width */}
      <div className="relative mt-6 overflow-hidden" aria-hidden>
        <p className="serif flex items-center justify-center text-[15vw] leading-[0.82] tracking-[-0.03em] whitespace-nowrap text-ivory/95">
          S.V. MITHI
        </p>
        <p className="flex items-center justify-center gap-[2vw] pt-[1.4vw] pb-[2.6vw] text-[1.8vw] font-medium tracking-[0.9em] text-stone uppercase">
          <Star className="size-[1.1vw]" />
          <span className="pl-[0.9em]">Atelier</span>
          <Star className="size-[1.1vw]" />
        </p>
      </div>
    </footer>
  );
}
