import type { Metadata } from "next";
import { services } from "@/content/services";
import { Reveals } from "@/components/motion/Reveals";
import { sitePicture } from "@/lib/server/pictures";
import { PageHeader } from "@/components/ui/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { JumpLink } from "@/components/ui/JumpLink";
import { Packages } from "@/components/ui/Packages";
import { WhereWeWork } from "@/components/ui/WhereWeWork";
import { Faq } from "@/components/ui/Faq";
import { ClosingDoorway } from "@/components/home/ClosingDoorway";

export const metadata: Metadata = {
  title: "Interior Design Services",
  description:
    "Residential interior design, space planning, 3D visualisation, modular kitchen and wardrobe design, material curation and renovation design — online across India.",
  alternates: { canonical: "/services" },
};

/** Short names for the jump chips, so they wrap evenly on phones. */
const chipLabel: Record<string, string> = {
  "residential-interior-design": "Residential Interiors",
  "space-planning-technical-design": "Space Planning",
  "3d-visualisation-rendering": "3D Visualisation",
  "modular-storage-design": "Modular & Storage",
  "material-curation-styling": "Styling & Materials",
  "renovation-transformation": "Renovation",
};

export default async function ServicesPage() {
  const header = await sitePicture("services-header");
  const pictures = await Promise.all(services.map((s) => sitePicture(`service-${s.slug}`)));
  return (
    <Reveals>
      <PageHeader
        title="Our Services"
        intro="Six ways we shape a home, each tailored to your space, your story and the way you live — available through Mithi Online across India."
        arch={header}
      >
        <nav aria-label="Services on this page">
          <p className="label label-rule text-taupe">Jump to</p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {services.map((s, i) => (
              <li key={s.slug}>
                <JumpLink
                  to={s.slug}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-espresso/20 bg-ivory/60 py-2 pr-4 pl-3 text-small font-medium transition-colors duration-300 hover:border-espresso hover:bg-espresso hover:text-ivory"
                >
                  <span className="text-[0.6875rem] tracking-[0.12em] text-taupe tabular-nums transition-colors group-hover:text-ivory/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {chipLabel[s.slug] ?? s.title}
                </JumpLink>
              </li>
            ))}
            <li>
              <JumpLink
                to="packages"
                className="inline-flex items-center gap-2 rounded-full bg-espresso py-2 pr-4 pl-4 text-small font-medium text-ivory transition-colors duration-300 hover:bg-taupe-brand"
              >
                Design Packages
                <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M7 1v11M2.5 7.5 7 12l4.5-4.5" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </JumpLink>
            </li>
          </ul>
        </nav>
      </PageHeader>

      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="frame jump-section py-20 [--pad:5rem] md:py-32 md:[--pad:8rem]">
          <div className="grid-12 items-start gap-y-10">
            <div className={i % 2 === 0 ? "col-span-12 md:col-span-5" : "col-span-12 md:order-2 md:col-span-5 md:col-start-8"}>
              <Photo picture={pictures[i]} ratio="4 / 5" sizes="(min-width: 768px) 40vw, 100vw" speed={0.06} />
            </div>
            <div className={i % 2 === 0 ? "col-span-12 md:col-span-6 md:col-start-7" : "col-span-12 md:col-span-6"}>
              <p data-r className="label text-taupe">
                {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
              </p>
              <h2 id={`${s.slug}-title`} data-r className="mt-5 text-[clamp(2.3rem,1.5rem+2.6vw,4rem)] leading-[1.02] short:mt-3 short:text-[clamp(2.3rem,1rem+2.4vw,3rem)]">
                {s.title}
              </h2>
              <p data-r className="mt-7 max-w-[54ch] text-[1.125rem] text-espresso/90 short:mt-4 short:text-[1rem]">
                {s.description}
              </p>
              <h3 data-r className="label mt-10 text-taupe short:mt-6">
                Services include
              </h3>
              <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 short:mt-3">
                {s.includes.map((inc) => (
                  <li key={inc} data-r className="border-t border-espresso/15 py-3 short:py-1.5">
                    {inc}
                  </li>
                ))}
              </ul>
              {s.note && (
                <p data-r className="mt-6 max-w-[60ch] text-small text-taupe short:mt-3">
                  {s.note}
                </p>
              )}
              <div className="mt-10 short:mt-5">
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
      <ClosingDoorway />
    </Reveals>
  );
}
