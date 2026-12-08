import type { Metadata } from "next";
import { services } from "@/content/services";
import { Reveals } from "@/components/motion/Reveals";
import { images } from "@/content/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { Packages } from "@/components/ui/Packages";
import { WhereWeWork } from "@/components/ui/WhereWeWork";
import { Faq } from "@/components/ui/Faq";
import { ClosingCta } from "@/components/home/ClosingCta";

export const metadata: Metadata = {
  title: "Interior Design Services",
  description:
    "Residential interior design, space planning, 3D visualisation, modular kitchen and wardrobe design, material curation and renovation design — online across India.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <Reveals>
      <PageHeader
        title="Our Services"
        intro="Six ways we shape a home, each tailored to your space, your story and the way you live — available through Mithi Online across India."
        arch={images.diningTeal}
      >
        {/* an index of the page, set like the contents of a drawing set */}
        <nav aria-label="Services on this page" className="mt-2">
          <p className="label label-rule text-taupe">On this page</p>
          <ol className="mt-5 grid border-b border-line sm:grid-cols-2 sm:gap-x-8">
            {services.map((s, i) => (
              <li key={s.slug} className="border-t border-line">
                <a
                  href={`#${s.slug}`}
                  className="group flex items-center gap-4 py-3.5 transition-colors duration-300 hover:text-taupe-brand"
                >
                  <span className="label w-6 shrink-0 text-taupe tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="serif flex-1 text-[1.1875rem] leading-snug transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1">
                    {s.title}
                  </span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="shrink-0 text-taupe transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-y-0.5">
                    <path d="M7 1v11M2.5 7.5 7 12l4.5-4.5" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </a>
              </li>
            ))}
          </ol>
          <a
            href="#packages"
            className="group mt-6 inline-flex items-center gap-3 rounded-full border border-espresso/25 py-2.5 pr-5 pl-4 text-small font-medium transition-colors duration-300 hover:border-espresso hover:bg-espresso hover:text-ivory"
          >
            <span className="size-1.5 rounded-full bg-taupe-brand transition-colors group-hover:bg-ivory" aria-hidden />
            Compare Design Packages
          </a>
        </nav>
      </PageHeader>

      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="frame scroll-mt-24 py-20 md:py-32">
          <div className="grid-12 items-start gap-y-10">
            <div className={i % 2 === 0 ? "col-span-12 md:col-span-5" : "col-span-12 md:order-2 md:col-span-5 md:col-start-8"}>
              <Photo picture={s.picture} ratio="4 / 5" sizes="(min-width: 768px) 40vw, 100vw" speed={0.06} />
            </div>
            <div className={i % 2 === 0 ? "col-span-12 md:col-span-6 md:col-start-7" : "col-span-12 md:col-span-6"}>
              <p data-r className="label text-taupe">
                {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
              </p>
              <h2 id={`${s.slug}-title`} data-r className="mt-5 text-[clamp(2.3rem,1.5rem+2.6vw,4rem)] leading-[1.02]">
                {s.title}
              </h2>
              <p data-r className="mt-7 max-w-[54ch] text-[1.125rem] text-espresso/90">
                {s.description}
              </p>
              <h3 data-r className="label mt-10 text-taupe">
                Services include
              </h3>
              <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {s.includes.map((inc) => (
                  <li key={inc} data-r className="border-t border-espresso/15 py-3">
                    {inc}
                  </li>
                ))}
              </ul>
              {s.note && (
                <p data-r className="mt-6 max-w-[60ch] text-small text-taupe">
                  {s.note}
                </p>
              )}
              <div data-r className="mt-10">
                <Button href={`/start-your-project?service=${s.slug}`} short="Make an Enquiry">
                  Enquire about this service
                </Button>
              </div>
            </div>
          </div>
        </section>
      ))}

      <Packages />

      <WhereWeWork />

      <Faq />
      <ClosingCta />
    </Reveals>
  );
}
