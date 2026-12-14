"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ProjectRoom } from "@/content/projects";
import { CarouselButtons, useCarousel } from "@/components/ui/carousel";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Template · Room-by-room walkthrough. The rooms as large photographs in a sideways row on an
 * espresso field. Scrolling the page walks through them: the row holds in place and slides,
 * settling on each room, with a count and a hairline that fills as you go. On phones it is a
 * carousel like Our Services instead: swiped, or moved with the two buttons, and not tied to the
 * page's scroll. With reduced motion the row is moved by hand at every width.
 */
export function RoomWalk({ rooms, name }: { rooms: ProjectRoom[]; name: string }) {
  const [linked, setLinked] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const { track, active, setActive, edge, read, go } = useCarousel(linked);
  const last = rooms.length - 1;

  useGSAP(
    () => {
      if (last < 1) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const ul = track.current!;
        const cards = Array.from(ul.querySelectorAll<HTMLElement>("[data-card]"));
        const distance = () => cards[last].offsetLeft - cards[0].offsetLeft;

        gsap.set(ul, { overflow: "visible", scrollSnapType: "none" });
        setLinked(true);
        gsap.to(ul, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
            snap: { snapTo: 1 / last, duration: { min: 0.2, max: 0.6 }, delay: 0.05, ease: "power2.inOut" },
            onUpdate: (self) => setActive(Math.round(self.progress * last)),
          },
        });
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
        return () => setLinked(false);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="rooms" data-template="rooms" aria-labelledby="rooms-title" className="mb-24 scroll-mt-24 md:mb-36">
      <div ref={root} className="flex flex-col justify-center overflow-hidden bg-espresso-deep py-20 text-ivory md:min-h-svh md:py-16">
        <div className="frame flex flex-wrap items-center justify-between gap-x-3 gap-y-4 md:items-end md:gap-x-4">
          <h2 id="rooms-title" className="text-h2 whitespace-nowrap max-md:text-[clamp(1.6rem,calc((100vw-152px)/6.5),2.75rem)]">
            Room by <em className="italic">Room</em>
          </h2>
          {last > 0 && <CarouselButtons item="room" controls="rooms-carousel" edge={edge} go={go} className="md:hidden" />}
          <p className="w-full text-small text-ivory/70 md:w-auto">A walk through the home, in the order you would enter it.</p>
        </div>

        <ul
          ref={track}
          id="rooms-carousel"
          onScroll={read}
          className="relative mt-10 flex snap-x snap-mandatory gap-3 sm:gap-4 overflow-x-auto overscroll-x-contain px-[var(--m)] [scroll-padding-inline:var(--m)] [scrollbar-width:none] md:will-change-transform md:mt-12 md:gap-6 [&::-webkit-scrollbar]:hidden"
          aria-label={`${name}: rooms`}
        >
          {rooms.map((r, i) => (
            <li key={r.name + i} data-card className="w-[84%] shrink-0 snap-start md:w-[min(64vw,1040px)]">
              <figure>
                <div className="photo-grade relative aspect-[4/5] overflow-hidden bg-espresso sm:aspect-[16/10] md:h-[58svh] md:aspect-auto">
                  {r.picture.placeholder && <PlaceholderTag />}
                  <Image src={r.picture.src} alt={r.picture.alt} fill sizes="(min-width: 768px) 64vw, 84vw" className="object-cover" style={{ objectPosition: r.picture.focus }} />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-espresso-deep/90 via-espresso-deep/40 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 md:p-8">
                    <div>
                      <span className="label text-ivory/70 tabular-nums">{num(i)}</span>
                      <h3 className="serif mt-1 text-[clamp(1.9rem,1.1rem+2.6vw,3.5rem)] leading-[1]">{r.name}</h3>
                    </div>
                    {r.text && <p className="hidden max-w-[36ch] text-small text-ivory/80 md:block">{r.text}</p>}
                  </figcaption>
                </div>
                {r.text && <p className="mt-3 text-small text-ivory/75 md:hidden">{r.text}</p>}
              </figure>
            </li>
          ))}
          {/* from tablets up, lets the last room come to rest at the start edge */}
          <li aria-hidden className="hidden shrink-0 md:block md:w-[calc(100vw-min(64vw,1040px)-var(--m)*2-1.5rem)]" />
        </ul>

        <div className="frame mt-8 flex items-center gap-5" aria-hidden>
          <span className="text-small tabular-nums">
            {num(active)}
            <span className="text-ivory/50"> / {num(last)}</span>
          </span>
          <span className="relative block h-px flex-1 bg-ivory/15">
            <span
              className="absolute inset-y-0 left-0 block bg-ivory transition-[width] duration-500 ease-[var(--ease-expo)] motion-reduce:transition-none"
              style={{ width: `${((active + 1) / rooms.length) * 100}%` }}
            />
          </span>
          <span className="text-small text-ivory/60">{rooms[active]?.name}</span>
        </div>
      </div>
    </section>
  );
}
