import type { Metadata } from "next";
import Image from "next/image";
import { online } from "@/content/online";
import { sitePicture } from "@/lib/server/pictures";
import { settings } from "@/content/site";
import { jaaliMask } from "@/lib/jaali";
import { Reveals } from "@/components/motion/Reveals";
import { Button } from "@/components/ui/Button";
import { Star } from "@/components/ui/Marquee";
import { Packages } from "@/components/ui/Packages";
import { ClosingDoorway } from "@/components/home/ClosingDoorway";

export const metadata: Metadata = {
  title: "Mithi Online — Online Interior Design Across India",
  description:
    "Virtual interior design across India: one-to-one consultations, 2D layouts, 3D visualisations, mood boards and design documentation for local execution.",
  alternates: { canonical: "/mithi-online" },
};

export default async function MithiOnlinePage() {
  const [room, swatch] = await Promise.all([sitePicture("online-header"), sitePicture("online-sample")]);
  return (
    <Reveals>
      {/* Opening: on ivory, so the site header reads above it. The room sits in the atelier's arch,
          with a material sample laid against it, as if on the design table of a video call. */}
      <section aria-labelledby="online-title" className="frame pt-[140px] pb-24 md:pt-[180px] md:pb-32">
        <div className="grid-12 items-center gap-y-16">
          <div className="col-span-12 lg:col-span-6">
            <p className="label load-fade text-taupe" style={{ ["--d" as string]: "80ms" }}>
              {online.name}
            </p>
            <h1 id="online-title" className="mt-7 text-[clamp(3rem,1.4rem+5.2vw,7rem)] leading-[0.95]">
              <span className="mask load-rise">
                <span style={{ ["--i" as string]: 0 }}>Design Without</span>
              </span>
              <span className="mask load-rise">
                <span style={{ ["--i" as string]: 1 }}>
                  <em className="italic">Boundaries.</em>
                </span>
              </span>
            </h1>
            <p className="serif load-fade mt-8 text-[1.35rem] italic text-taupe" style={{ ["--d" as string]: "450ms" }}>
              {online.tagline}
            </p>
            <p className="load-fade mt-6 max-w-[52ch] text-espresso/85" style={{ ["--d" as string]: "550ms" }}>
              {online.text}
            </p>
            <div className="load-fade mt-10 flex flex-wrap items-center gap-x-8 gap-y-5" style={{ ["--d" as string]: "700ms" }}>
              <Button href={online.cta.href} short={online.cta.short}>
                {online.cta.label}
              </Button>
              <a href="#how-title" className="text-link text-small font-medium">
                How it works
              </a>
            </div>
            <ul className="load-fade mt-14 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-espresso/15 pt-6" style={{ ["--d" as string]: "850ms" }}>
              {online.facts.map((f, i) => (
                <li key={f} className="flex items-center gap-3 text-small text-taupe sm:gap-5">
                  {/* phones: every fact has its star; wider: the star separates them */}
                  <Star className={`size-2.5 text-taupe-brand ${i === 0 ? "sm:hidden" : ""}`} />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 sm:col-span-10 sm:col-start-2 lg:col-span-5 lg:col-start-8">
            <div className="relative mx-auto max-w-[480px] pb-[12%] pl-[12%]">
              {/* the arch */}
              <div className="relative p-3">
                <div className="load-fade absolute inset-0 rounded-t-[999px] border border-espresso/30" style={{ ["--d" as string]: "700ms" }} aria-hidden />
                <div className="arch-rise photo-grade relative aspect-[4/5] overflow-hidden rounded-t-[999px]">
                  <Image src={room.src} alt={room.alt} fill preload sizes="(min-width: 1024px) 34vw, 80vw" className="object-cover" style={{ objectPosition: room.focus }} />
                </div>
              </div>
              {/* a material sample laid against it */}
              <div
                className="load-fade absolute bottom-0 left-0 aspect-square w-[38%] overflow-hidden rounded-full border-[6px] border-ivory shadow-[0_18px_40px_-18px_rgb(58_47_38/0.45)]"
                style={{ ["--d" as string]: "900ms" }}
              >
                <Image src={swatch.src} alt={swatch.alt} fill sizes="180px" className="object-cover" style={{ objectPosition: swatch.focus }} />
              </div>
              {/* the session itself */}
              <p
                className="load-fade absolute top-[16%] -right-2 flex items-center gap-2.5 rounded-full bg-ivory/95 px-4 py-2 text-small font-medium shadow-[0_10px_30px_-14px_rgb(58_47_38/0.5)] sm:-right-6"
                style={{ ["--d" as string]: "1050ms" }}
              >
                <span className="relative flex size-2" aria-hidden>
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#6f8a5f] opacity-60 motion-reduce:animate-none" />
                  <span className="relative size-2 rounded-full bg-[#6f8a5f]" />
                </span>
                Virtual consultation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What it offers: the nine offers in the three stages of a design, on espresso under the jaali */}
      <section aria-labelledby="offers-title" className="relative overflow-hidden bg-espresso text-ivory">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-72">
          <div className="jaali absolute inset-0 bg-stone/15 [--s:9] lg:[--s:3.2]" style={{ maskImage: jaaliMask, WebkitMaskImage: jaaliMask }} />
          <div className="absolute inset-0 bg-linear-to-b from-espresso/20 via-espresso/75 to-espresso" />
        </div>
        <div className="frame relative py-28 md:py-40">
          <h2 id="offers-title" data-r className="text-h2">
            What Mithi Online <em className="italic">Offers</em>
          </h2>

          <ol className="mt-16 grid border-t border-ivory/20 md:mt-24 lg:grid-cols-3">
            {online.offerGroups.map((g, i) => (
              <li key={g.title} data-r className="border-b border-ivory/20 py-10 lg:border-b-0 lg:px-10 lg:py-14 lg:first:pl-0 lg:last:pr-0 lg:[&+&]:border-l">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="label text-stone">Stage {String(i + 1).padStart(2, "0")}</span>
                  <Star className="size-4 text-stone/70" />
                </div>
                <h3 className="mt-8 text-[clamp(2.2rem,1.6rem+1.6vw,3.2rem)] leading-none italic">{g.title}</h3>
                <p className="mt-4 text-ivory/70">{g.text}</p>
                <ul className="mt-10 space-y-0">
                  {g.items.map((item) => (
                    <li key={item} className="serif flex items-baseline justify-between gap-6 border-t border-ivory/15 py-4 text-[1.2rem] leading-snug">
                      {item}
                      <span aria-hidden className="h-px w-5 shrink-0 translate-y-[-0.3em] bg-stone/60" />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="how-title" className="scroll-mt-24 bg-white/55 py-28 md:py-40">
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
      <ClosingDoorway href={online.cta.href} />
    </Reveals>
  );
}
