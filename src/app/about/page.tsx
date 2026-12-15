import type { Metadata } from "next";
import { about } from "@/content/about";
import { brand } from "@/content/site";
import { Reveals } from "@/components/motion/Reveals";
import { getSitePictures, sitePicture } from "@/lib/server/pictures";
import { JourneyPrint } from "@/components/about/JourneyPrint";
import { PageHeader } from "@/components/ui/PageHeader";
import { PortraitSlot } from "@/components/ui/PortraitSlot";
import { ClosingDoorway } from "@/components/home/ClosingDoorway";
import { PullQuote } from "@/components/home/PullQuote";

export const metadata: Metadata = {
  title: "About the Atelier & Founder Maidhili Medidi",
  description:
    "S.V. MITHI ATELIER is a boutique residential interior design atelier founded by Maidhili Medidi — Civil Engineer, MSc Interior Design, designing personal homes across India.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [header, pictures] = await Promise.all([sitePicture("about-header"), getSitePictures()]);
  return (
    <Reveals>
      <PageHeader title={about.intro.heading} arch={header}>
        <div className="max-w-[56ch] space-y-5 text-espresso/90">
          {about.intro.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </PageHeader>

      {/* Founder */}
      <section id="founder" aria-labelledby="founder-title" className="frame scroll-mt-24 py-24 md:py-40">
        <div className="grid-12 items-start gap-y-14">
          <div className="col-span-12 sm:col-span-7 lg:sticky lg:top-28 lg:col-span-5">
            <PortraitSlot portrait={pictures.founder} />
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h2 id="founder-title" data-r className="text-h2">
              {about.founder.heading}
            </h2>
            <p data-r className="serif mt-8 text-lead">
              {brand.founder.name}
            </p>
            <p data-r className="label mt-2 text-taupe">
              {brand.founder.title}
            </p>
            <div className="mt-10 space-y-5">
              {about.founder.paragraphs.map((p, i) => (
                <p key={i} data-r>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-16">
              <h3 data-r className="label text-taupe">
                {about.credentialsHeading}
              </h3>
              <dl className="mt-5">
                {about.credentials.map((c) => (
                  <div key={c.label} data-r className="grid grid-cols-[1fr_auto] gap-6 border-t border-espresso/15 py-4 last:border-b">
                    <dt className="serif text-[1.3rem] leading-snug">{c.label}</dt>
                    <dd className="text-right text-small text-taupe">{c.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* The tools she draws and renders with, each on a sheet of drafting paper */}
            <div className="mt-16">
              <h3 data-r className="label text-taupe">
                Design Tools
              </h3>
              <ul className="mt-5 grid grid-cols-2 gap-px border border-espresso/15 bg-espresso/15">
                {about.tools.map((t, i) => (
                  <li key={t.name} data-r className="paper-grid group relative bg-ivory p-5 sm:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        aria-hidden
                        className="serif flex size-11 items-center justify-center rounded-full border border-espresso/35 text-[1.15rem] transition-colors duration-500 group-hover:bg-espresso group-hover:text-ivory"
                      >
                        {t.name.charAt(0)}
                      </span>
                      <span className="label text-taupe-brand">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <p className="serif mt-8 text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-none">{t.name}</p>
                    <p className="mt-2 text-small text-taupe">{t.kind}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The founder's story, set as a letter beside a print of where it begins */}
      <section aria-labelledby="story-title" className="bg-white/55 py-28 md:py-44">
        <div className="frame grid-12 gap-y-12">
          <h2 id="story-title" data-r className="col-span-12 text-h2 lg:col-span-10">
            {about.story.heading}
          </h2>
          <div className="col-span-12 lg:col-span-5">
            <JourneyPrint picture={pictures[about.story.print.id]} />
          </div>
          <div className="col-span-12 space-y-6 lg:sticky lg:top-32 lg:col-span-6 lg:col-start-7 lg:self-start">
            {about.story.paragraphs.map((p, i) => (
              <p
                key={i}
                data-r
                className={
                  i === 0
                    ? "first-letter:serif first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:text-[4.6rem] first-letter:leading-[0.8]"
                    : ""
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Her signature line, after the travels it comes from */}
      <PullQuote />



      {/* Values */}
      <section aria-labelledby="values-title" className="frame py-28 md:py-44">
        <h2 id="values-title" data-r className="text-h2">
          Our Core Values
        </h2>
        <ol className="mt-16 md:mt-24">
          {about.values.map((v, i) => (
            <li key={v.title} data-r className="grid-12 items-baseline gap-y-3 border-t border-espresso/20 py-9 last:border-b">
              <span className="label col-span-12 text-taupe md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="col-span-12 text-h3 md:col-span-5">{v.title}</h3>
              <p className="col-span-12 text-espresso/85 md:col-span-5 md:col-start-8">{v.text}</p>
            </li>
          ))}
        </ol>
      </section>

            {/* A personal note, in her own voice and signed */}
            <section aria-labelledby="note-title" className="bg-white/55 py-28 md:py-40">
        <div className="frame">
          <div className="mx-auto max-w-[44rem] text-center">
            <h2 id="note-title" data-r className="label text-taupe">
              {about.personalNote.label}
            </h2>
            <p data-r className="serif mt-10 text-lead italic">
              “{about.personalNote.text}”
            </p>
            <div data-r className="mt-12">
              <p className="serif text-[2.2rem] italic leading-none">{brand.founder.name}</p>
              <p className="mt-3 text-small text-taupe">{brand.founder.title}</p>
            </div>
          </div>
        </div>
      </section>

      <ClosingDoorway />
    </Reveals>
  );
}
