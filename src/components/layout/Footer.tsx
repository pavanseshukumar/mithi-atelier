import Link from "next/link";
import { brand, nav, settings } from "@/content/site";
import { FooterBackToTop } from "./FooterBackToTop";
import { Logo } from "./Logo";
import { FooterWordmark } from "./FooterWordmark";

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
        <div className="grid gap-12 md:grid-cols-12 md:gap-x-6 xl:gap-x-12">
          <div className="md:col-span-5">
            <span className="mb-8 inline-block rounded-t-full bg-ivory px-2.5 pt-2.5 pb-2.5">
              <Logo className="h-24 w-auto" />
            </span>
            <p className="serif text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-[1.05] italic">Every home begins with a story.</p>
            <Link href="/start-your-project" className="btn btn-ivory mt-8">
              <span>Start Your Project</span>
            </Link>
          </div>
          <div className="md:col-span-3 xl:col-start-7">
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
          <div className="md:col-span-4 xl:col-span-3">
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

        <div className="mt-14 flex items-center justify-between gap-6 border-t border-ivory/20 pt-6 text-small text-ivory/75">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-10">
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
          <FooterBackToTop />
        </div>
      </div>

      <FooterWordmark text="S.V. MITHI ATELIER" />
    </footer>
  );
}
