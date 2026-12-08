"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { services } from "@/content/services";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Touch screens: the six as tall photograph cards in a sideways row, each titled over the foot of its
 * photograph. Scrolling the page carries the row along: the cards hold in place and slide through,
 * settling on each card in turn, with a count and a hairline that fills as you go. With reduced motion
 * the row is simply swiped by hand.
 */
export function ServicesSwipe() {
  const [active, setActive] = useState(0);
  const [linked, setLinked] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const last = services.length - 1;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desk: "(hover: hover) and (pointer: fine) and (min-width: 1024px)",
        },
        (ctx) => {
          const { motion, desk } = ctx.conditions as { motion: boolean; desk: boolean };
          if (!motion || desk) return; // desktop shows the index; reduced motion swipes by hand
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
              start: "center center",
              end: () => `+=${distance()}`,
              scrub: 0.5,
              invalidateOnRefresh: true,
              snap: { snapTo: 1 / last, duration: { min: 0.2, max: 0.6 }, delay: 0.05, ease: "power2.inOut" },
              onUpdate: (self) => setActive(Math.round(self.progress * last)),
            },
          });
          // the pin adds scroll length: everything further down the page must measure again
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
          return () => setLinked(false);
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  // reduced motion: follow the hand swipe
  const onScroll = () => {
    if (linked || !track.current) return;
    const el = track.current;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
    const left = el.scrollLeft;
    let best = 0;
    cards.forEach((c, i) => {
      if (Math.abs(c.offsetLeft - cards[0].offsetLeft - left) < Math.abs(cards[best].offsetLeft - cards[0].offsetLeft - left)) best = i;
    });
    setActive(best);
  };

  return (
    <div ref={root} className="mt-14 overflow-hidden py-2">
      <ul
        ref={track}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-[var(--m)] [scroll-padding-inline:var(--m)] [scrollbar-width:none] will-change-transform sm:gap-4 [&::-webkit-scrollbar]:hidden"
        aria-label="Our services"
      >
        {services.map((s, i) => (
          <li key={s.slug} data-card className="w-[80%] shrink-0 snap-start sm:w-[46%]">
            <Link href={`/services#${s.slug}`} className="group block">
              <div className="photo-grade relative aspect-[4/5] overflow-hidden bg-espresso">
                <Image src={s.picture.src} alt="" fill sizes="(min-width: 640px) 46vw, 80vw" className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-espresso-deep/95 via-espresso-deep/55 to-transparent" />
                <span className="absolute top-4 left-4 text-small text-ivory/80 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="serif text-[clamp(1.75rem,1rem+3vw,2.5rem)] leading-[1.02]">{s.title}</h3>
                  <p className="mt-3 max-w-[30ch] text-small text-ivory/75">{s.short}</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
        {/* lets the last card come to rest at the start edge */}
        <li aria-hidden className="w-[calc(20%-0.75rem)] shrink-0 sm:w-[calc(54%-1rem)]" />
      </ul>

      <div className="frame mt-6 flex items-center gap-5" aria-hidden>
        <span className="text-small text-ivory tabular-nums">
          {String(active + 1).padStart(2, "0")}
          <span className="text-ivory/50"> / {String(services.length).padStart(2, "0")}</span>
        </span>
        <span className="relative block h-px flex-1 bg-ivory/15">
          <span
            className="absolute inset-y-0 left-0 block bg-ivory transition-[width] duration-500 ease-[var(--ease-expo)] motion-reduce:transition-none"
            style={{ width: `${((active + 1) / services.length) * 100}%` }}
          />
        </span>
        <span className="text-small text-ivory/60">{linked ? "Scroll" : "Swipe"}</span>
      </div>
    </div>
  );
}
