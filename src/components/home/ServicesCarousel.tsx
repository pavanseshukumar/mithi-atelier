"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CarouselButtons, useCarousel } from "@/components/ui/carousel";
import { services } from "@/content/services";
import type { Picture } from "@/content/site";

const two = (n: number) => String(n).padStart(2, "0");

/**
 * Our Services below desktop: the six as photograph cards in a row, swiped by hand or moved with the
 * two buttons at the top right, beside the heading. Nothing here is tied to the page's own scroll.
 */
export function ServicesCarousel({ heading, intro, pictures }: { heading: ReactNode; intro: ReactNode; pictures: Picture[] }) {
  const { track, active, edge, read, go } = useCarousel();

  return (
    <div>
      <div className="frame">
        <div className="flex items-center justify-between gap-4">
          {heading}
          <CarouselButtons item="service" controls="services-carousel" edge={edge} go={go} />
        </div>
        <div className="mt-7">{intro}</div>
      </div>

      <ul
        ref={track}
        id="services-carousel"
        onScroll={read}
        aria-label="Our services"
        className="frame relative mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain [scroll-padding-inline:var(--m)] [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden"
      >
        {services.map((s, i) => (
          <li key={s.slug} data-card className="w-[84%] shrink-0 snap-start sm:w-[46%]">
            <Link href={`/services#${s.slug}`} className="block">
              <div className="photo-grade relative aspect-[4/5] overflow-hidden bg-espresso">
                <Image src={pictures[i].src} alt="" fill sizes="(min-width: 640px) 46vw, 84vw" className="object-cover" style={{ objectPosition: pictures[i].focus }} />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/95 via-espresso-deep/65 to-transparent" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h3 className="text-[clamp(1.75rem,1rem+3vw,2.5rem)] leading-[1.05]">{s.title}</h3>
                  <p className="mt-3 max-w-[32ch] text-ivory/80">{s.short}</p>
                  <p className="mt-5 text-small font-semibold tracking-[0.08em] whitespace-nowrap uppercase sm:tracking-[0.14em]" aria-hidden>
                    Explore this service →
                  </p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="frame mt-6 flex items-center gap-5" aria-hidden>
        <span className="text-small text-ivory tabular-nums">
          {two(active + 1)} / {two(services.length)}
        </span>
        <span className="relative block h-px flex-1 bg-ivory/15">
          <span
            className="absolute inset-y-0 left-0 block w-full origin-left bg-ivory transition-transform duration-500 ease-[var(--ease-expo)] motion-reduce:transition-none"
            style={{ transform: `scaleX(${(active + 1) / services.length})` }}
          />
        </span>
      </div>
    </div>
  );
}
