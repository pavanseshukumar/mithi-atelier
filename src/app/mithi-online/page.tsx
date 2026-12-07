import type { Metadata } from "next";
import { online } from "@/content/online";
import { settings } from "@/content/site";
import { Reveals } from "@/components/motion/Reveals";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { Packages } from "@/components/ui/Packages";
import { ClosingCta } from "@/components/home/ClosingCta";

export const metadata: Metadata = {
  title: "Mithi Online — Online Interior Design Across India",
  description:
    "Virtual interior design across India: one-to-one consultations, 2D layouts, 3D visualisations, mood boards and design documentation for local execution.",
  alternates: { canonical: "/mithi-online" },
};

export default function MithiOnlinePage() {
  const [a, b, c] = online.pictures;
  return (
    <Reveals>
      <section aria-labelledby="online-title" className="bg-espresso-deep text-ivory">
        <div className="frame grid-12 items-center gap-y-16 pt-[150px] pb-24 md:pt-[190px] md:pb-36">
          <div className="col-span-12 lg:col-span-6">
            <p className="label load-fade text-stone" style={{ ["--d" as string]: "80ms" }}>
              {online.name} · {online.tagline}
            </p>
            <h1 id="online-title" className="mt-7 text-[clamp(3rem,1.4rem+5.2vw,7rem)] leading-[0.95]">
              <span className="mask load-rise">
                <span style={{ ["--i" as string]: 0 }}>Design Without</span>
              </span>
              <span className="mask load-rise">
                <span style={{ ["--i" as string]: 1 }}>
                  <em className="font-light italic">Boundaries.</em>
                </span>
              </span>
            </h1>
            <p className="load-fade mt-9 max-w-[50ch] text-[1.125rem] text-ivory/85" style={{ ["--d" as string]: "550ms" }}>
              {online.text}
            </p>
            <div className="load-fade mt-10" style={{ ["--d" as string]: "700ms" }}>
              <Button href={online.cta.href} variant="ivory">
                {online.cta.label}
              </Button>
            </div>
          </div>
          <div className="relative col-span-12 lg:col-span-5 lg:col-start-8">
            <div className="relative mx-auto aspect-[5/6] max-w-[560px]">
              <div className="absolute top-0 right-0 w-[64%]">
                <Photo picture={a} ratio="4 / 5" reveal={false} preload sizes="30vw" />
              </div>
              <div className="absolute bottom-[4%] left-0 w-[44%]">
                <Photo picture={b} ratio="1 / 1" reveal={false} sizes="22vw" />
              </div>
              <div className="absolute right-[8%] bottom-0 w-[30%]">
                <Photo picture={c} ratio="4 / 5" reveal={false} sizes="16vw" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="offers-title" className="frame py-28 md:py-40">
        <div className="grid-12 gap-y-12">
          <h2 id="offers-title" data-r className="col-span-12 text-h2 lg:col-span-5">
            What Mithi Online Offers
          </h2>
          <ul className="col-span-12 grid gap-x-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {online.offers.map((o) => (
              <li key={o} data-r className="serif border-t border-espresso/20 py-5 text-[1.4rem] leading-snug">
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="how-title" className="bg-white/55 py-28 md:py-40">
        <div className="frame">
          <h2 id="how-title" data-r className="text-h2">
            How It Works
          </h2>
          <ol className="mt-16 grid gap-x-[var(--g)] gap-y-14 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
            {online.steps.map((s, i) => (
              <li key={s} data-r className="border-t border-espresso pt-6">
                <span className="serif text-[3.5rem] leading-none text-taupe-brand">{i + 1}</span>
                <p className="serif mt-5 text-[1.6rem] leading-snug">{s}</p>
              </li>
            ))}
          </ol>
          <p data-r className="mt-16 max-w-[60ch] text-taupe">
            {online.measurementsNote} {settings.locationsStatement}
          </p>
        </div>
      </section>

      <Packages />
      <ClosingCta
        heading="Wherever You Call Home."
        text="Tell us about your space and how you want to live in it. We'll take it from there, together."
        button={online.cta}
      />
    </Reveals>
  );
}
