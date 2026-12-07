import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";
import { settings } from "@/content/site";
import { Reveals } from "@/components/motion/Reveals";
import { images } from "@/content/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { Packages } from "@/components/ui/Packages";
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
        label="Services"
        title="Our Services"
        intro="Six ways we shape a home, each tailored to your space, your story and the way you live — available through Mithi Online across India."
        arch={images.diningTeal}
      >
        <nav aria-label="Services on this page">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-small">
            {services.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} className="u-link">
                  {s.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#packages" className="u-link">
                Design Packages
              </a>
            </li>
          </ul>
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
                <Button href={`/start-your-project?service=${s.slug}`}>Enquire about this service</Button>
              </div>
            </div>
          </div>
        </section>
      ))}

      <Packages />

      <section aria-labelledby="locations-title" className="frame py-28 md:py-40">
        <div className="grid-12 gap-y-8">
          <h2 id="locations-title" data-r className="col-span-12 text-h2 lg:col-span-5">
            Where We Work
          </h2>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p data-r className="serif text-lead">
              {settings.locationsStatement.split(/(?<=\.) /)[0]}
            </p>
            <p data-r className="mt-6 text-espresso/85">
              {settings.locationsStatement.split(/(?<=\.) /).slice(1).join(" ")}
            </p>
            <p data-r className="mt-8">
              Prefer to work remotely?{" "}
              <Link href="/mithi-online" className="text-link">
                Discover Mithi Online
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <Faq />
      <ClosingCta />
    </Reveals>
  );
}
