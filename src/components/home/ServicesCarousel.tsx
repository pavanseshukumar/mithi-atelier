"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { services } from "@/content/services";
import type { Picture } from "@/content/site";
import { cn } from "@/lib/cn";

const two = (n: number) => String(n).padStart(2, "0");

/**
 * Our Services below desktop: the six as photograph cards in a row, swiped by hand or moved with the
 * two buttons at the top right, beside the heading. Nothing here is tied to the page's own scroll.
 */
export function ServicesCarousel({ heading, intro, pictures }: { heading: ReactNode; intro: ReactNode; pictures: Picture[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  /** Where the row rests for each card; the last ones share the row's end when several fit on screen. */
  const stops = useCallback(() => {
    const ul = track.current!;
    const cards = Array.from(ul.children) as HTMLElement[];
    const max = ul.scrollWidth - ul.clientWidth;
    return cards.map((c) => Math.min(c.offsetLeft - cards[0].offsetLeft, max));
  }, []);

  const read = useCallback(() => {
    const ul = track.current;
    if (!ul || !ul.clientWidth) return; // not shown at this width
    const x = ul.scrollLeft;
    const at = stops();
    const end = x >= ul.scrollWidth - ul.clientWidth - 4;
    const nearest = at.reduce((best, s, i) => (Math.abs(s - x) < Math.abs(at[best] - x) ? i : best), 0);
    setActive(end ? at.length - 1 : nearest);
    setEdge({ start: x <= 4, end });
  }, [stops]);

  useEffect(() => {
    const ro = new ResizeObserver(read);
    ro.observe(track.current!);
    return () => ro.disconnect();
  }, [read]);

  const go = (dir: 1 | -1) => {
    const ul = track.current!;
    const x = ul.scrollLeft;
    const at = stops();
    const to = dir === 1 ? at.find((s) => s > x + 8) : at.findLast((s) => s < x - 8);
    if (to === undefined) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ul.scrollTo({ left: to, behavior: reduce ? "auto" : "smooth" });
  };

  const button = (dir: 1 | -1) => {
    const off = dir === 1 ? edge.end : edge.start;
    return (
      <button
        type="button"
        onClick={() => go(dir)}
        aria-disabled={off}
        aria-controls="services-carousel"
        aria-label={dir === 1 ? "Next service" : "Previous service"}
        className={cn(
          "grid size-11 place-items-center rounded-full border border-ivory/40 transition-[opacity,background-color,color] duration-300 active:bg-ivory active:text-espresso-deep",
          off && "pointer-events-none opacity-35",
        )}
      >
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden className={dir === -1 ? "rotate-180" : undefined}>
          <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
    );
  };

  return (
    <div>
      <div className="frame">
        <div className="flex items-center justify-between gap-4">
          {heading}
          <div className="flex shrink-0 gap-2">
            {button(-1)}
            {button(1)}
          </div>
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
          <li key={s.slug} className="w-[84%] shrink-0 snap-start sm:w-[46%]">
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
