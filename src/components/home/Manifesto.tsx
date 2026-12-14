"use client";

import Link from "next/link";
import { useRef } from "react";
import { home } from "@/content/home";
import type { Picture } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { Photo } from "@/components/ui/Photo";
import { Star } from "@/components/ui/Marquee";

/**
 * The atelier's belief, set large. Its words light up as they are read; two
 * crafted things drift alongside: a carved sandstone jaali and a brass lamp.
 */
export function Manifesto({ large, small }: { large: Picture; small: Picture }) {
  const root = useRef<HTMLElement>(null);
  const { intro } = home;
  const words = intro.paragraphs[0].split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".mf-word",
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: ".mf-text", start: "top 78%", end: "bottom 45%", scrub: 0.6 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="manifesto-title" className="relative overflow-hidden py-28 md:py-48">
      <div className="frame grid-12 gap-y-16">
        <div className="col-span-12 lg:col-span-9">
          <h2 id="manifesto-title" data-r className="label label-rule text-taupe">
            {intro.heading}
          </h2>
          <p className="mf-text serif mt-10 text-[clamp(2rem,1.1rem+2.9vw,4.4rem)] leading-[1.1] tracking-[-0.015em]">
            {words.map((w, i) => (
              <span key={i} className="mf-word">
                {w}{" "}
              </span>
            ))}
          </p>
        </div>

        <div className="col-span-12 grid grid-cols-12 items-start gap-[var(--g)] gap-y-12 lg:mt-6">
          <div className="relative z-10 col-span-7 sm:col-span-5 lg:col-span-4 lg:col-start-2">
            <Photo picture={large} ratio="4 / 5" sizes="(min-width: 1024px) 30vw, 55vw" speed={0.08} />
            {/* the belief, pinned to the picture like a note on a drawing */}
            <div
              data-r
              className="absolute -bottom-24 left-[10%] w-[clamp(11rem,72%,17rem)] sm:-bottom-10 sm:left-[38%] border border-line bg-ivory p-5 shadow-[0_24px_40px_-28px_rgb(58_47_38/0.45)] md:-bottom-12 md:p-6"
            >
              <p className="label flex items-center gap-2.5 text-taupe">
                <Star className="size-3 text-taupe-brand" />
                {intro.belief.label}
              </p>
              <p className="serif mt-3 text-[clamp(1.375rem,1.1rem+0.8vw,1.75rem)] leading-[1.1] italic">{intro.belief.line}</p>
              <p className="mt-2 text-small text-taupe">{intro.belief.text}</p>
            </div>
          </div>
          <div className="col-span-5 mt-[40%] sm:col-span-3 lg:col-span-3 lg:col-start-7 lg:mt-[45%]">
            <Photo picture={small} ratio="3 / 4" sizes="(min-width: 1024px) 16vw, 40vw" speed={-0.1} />
          </div>
          <div className="col-span-12 mt-20 sm:col-span-4 sm:col-start-9 sm:mt-0 lg:col-span-3 lg:col-start-10 lg:-mt-2">
            {intro.paragraphs.slice(1, 2).map((p) => (
              <p key={p} data-r className="text-espresso/90">
                {p}
              </p>
            ))}
            <div data-r className="mt-8">
              <Link href={intro.cta.href} className="u-link text-small font-semibold tracking-[0.14em] uppercase">
                {intro.cta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
