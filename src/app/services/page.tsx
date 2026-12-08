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
        <dl className="grid max-w-[36rem] grid-cols-3 border-t border-espresso/20">
          {[
            [String(services.length).padStart(2, "0"), "Services"],
            ["2D & 3D", "Plans & renders"],
            ["India", "Online, nationwide"],
          ].map(([value, label]) => (
            <div key={label} className="border-l border-espresso/20 pt-5 pl-4 first:border-l-0 first:pl-0 sm:pl-6">
              <dt className="sr-only">{label}</dt>
              <dd className="font-serif text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-none">{value}</dd>
              <dd className="label mt-3 text-taupe">{label}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10">
          <Button href="/start-your-project">Start Your Project</Button>
        </div>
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
