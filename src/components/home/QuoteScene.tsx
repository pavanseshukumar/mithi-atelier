"use client";

import Image from "next/image";
import { useRef } from "react";
import { home } from "@/content/home";
import { brand } from "@/content/site";
import { LivingRoomSketch } from "@/components/drawings/LivingRoomSketch";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * The founder's line, performed by the page: while the first half is read,
 * a house is drawn; as the second half arrives, the drawing becomes a home.
 * Desktop holds the scene for about two screens; phones scrub it in place.
 */
export function QuoteScene() {
  const root = useRef<HTMLElement>(null);
  const { quote } = home;

  useGSAP(
    () => {
      const el = root.current!;
      const lines = el.querySelectorAll(".ln");
      const texts = el.querySelectorAll(".txt");
      const photo = el.querySelector<HTMLElement>(".qs-photo")!;
      const ink = el.querySelector<HTMLElement>(".qs-ink")!;
      const house = el.querySelector<HTMLElement>(".qs-house")!;
      const homeLine = el.querySelector<HTMLElement>(".qs-home")!;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const desktop = window.matchMedia("(min-width: 1024px)").matches;
        gsap.set(lines, { drawSVG: "0%" });
        gsap.set(texts, { autoAlpha: 0 });
        gsap.set(photo, { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(homeLine, { autoAlpha: 0.12 });

        const tl = gsap.timeline({
          scrollTrigger: desktop
            ? { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.8 }
            : { trigger: el.querySelector(".qs-frame"), start: "top 80%", end: "bottom 30%", scrub: 0.8 },
        });
        tl.to(lines, { drawSVG: "100%", duration: 2, ease: "none", stagger: { amount: 1.6 } })
          .to(texts, { autoAlpha: 1, duration: 0.4 }, "-=0.6")
          .to(photo, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "power2.inOut" }, "+=0.2")
          .to(ink, { color: "#F1EDE5", opacity: 0.5, duration: 0.8 }, "<0.4");

        if (desktop) {
          // the second half of the line arrives with the photograph, while the quote is held on screen
          tl.to(house, { autoAlpha: 0.35, duration: 0.8 }, "<").to(homeLine, { autoAlpha: 1, duration: 0.8 }, "<");
        } else {
          // on phones the drawing sits below the quote, so the line brightens as it is read, on its own
          gsap.to(homeLine, {
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: { trigger: homeLine, start: "top 85%", end: "bottom 55%", scrub: 0.6 },
          });
        }
        tl.to({}, { duration: 0.6 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="A word from the founder" className="relative bg-white/55 lg:h-[260svh]">
      <div className="frame lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center">
        <div className="grid-12 w-full items-center gap-y-12 py-28 lg:py-0">
          <blockquote className="col-span-12 lg:col-span-6">
            <p className="serif text-[clamp(2rem,1.2rem+2.6vw,3.6rem)] leading-[1.08]">
              <span className="qs-house block">{quote.first}</span>
              <span className="qs-home mt-4 block italic">{quote.second}</span>
            </p>
            <footer className="mt-10">
              <p className="font-medium">— {brand.founder.name}</p>
              <p className="text-small text-taupe">{brand.founder.title}</p>
            </footer>
          </blockquote>
          <div className="qs-frame relative col-span-12 aspect-[4/3] overflow-hidden bg-white lg:col-span-6 lg:col-start-7">
            <div className="paper-grid absolute inset-0" aria-hidden />
            <div className="qs-photo photo-grade absolute inset-0">
              <Image src={quote.picture.src} alt={quote.picture.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="qs-ink pointer-events-none absolute inset-0 text-espresso">
              <LivingRoomSketch className="block h-full w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
