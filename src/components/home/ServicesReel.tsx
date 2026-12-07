"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { home } from "@/content/home";
import { services } from "@/content/services";
import { gsap, useGSAP } from "@/lib/gsap";
import { FloorPlan } from "@/components/drawings/FloorPlan";

/**
 * Six services as a reel of tall panels. On desktop the section holds while the
 * reel slides past; on touch screens it is a row to swipe.
 */
export function ServicesReel() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const track = el.querySelector<HTMLElement>(".sr-track")!;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => track.scrollWidth - window.innerWidth;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            pin: el.querySelector<HTMLElement>(".sr-stage"),
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => -distance(), ease: "none" }, 0).fromTo(".sr-bar", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
        gsap.utils.toArray<HTMLElement>(".sr-img").forEach((img) => {
          tl.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: "none" }, 0);
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="services-title" className="relative bg-espresso-deep text-ivory">
      <div className="sr-stage lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="sr-track flex snap-x snap-mandatory items-stretch gap-[var(--g)] overflow-x-auto px-[var(--m)] pt-24 pb-16 lg:snap-none lg:overflow-visible lg:py-0 [&::-webkit-scrollbar]:hidden">
          {/* opening panel */}
          <div className="flex w-[82vw] shrink-0 snap-start flex-col justify-between sm:w-[56vw] lg:w-[34vw] lg:pr-[4vw]">
            <div>
              <p className="label text-stone">What we do</p>
              <h2 id="services-title" className="mt-6 text-[clamp(3rem,1.6rem+4.4vw,6.5rem)] leading-[0.92]">
                {home.services.heading}
              </h2>
            </div>
            <div className="mt-10">
              <p className="max-w-[34ch] text-ivory/80">
                Six ways we shape a home — each tailored to your space, your story and the way you live.
              </p>
              <Link href={home.services.cta.href} className="u-link mt-8 inline-block text-small font-semibold tracking-[0.14em] uppercase">
                {home.services.cta.label}
              </Link>
            </div>
          </div>

          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services#${s.slug}`}
              data-cursor="View"
              className="group relative flex w-[78vw] shrink-0 snap-start flex-col sm:w-[46vw] lg:w-[27vw]"
            >
              <div className="relative h-[52svh] overflow-hidden bg-espresso lg:h-[60svh]">
                {s.slug === "space-planning-technical-design" ? (
                  <div className="paper-grid absolute inset-0 flex items-center bg-ivory p-[8%] text-espresso">
                    <FloorPlan className="w-full transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.04]" title="A space plan" />
                  </div>
                ) : (
                  <div className="sr-img photo-grade absolute -inset-x-[10%] inset-y-0">
                    <Image
                      src={s.picture.src}
                      alt={s.picture.alt}
                      fill
                      sizes="(min-width: 1024px) 32vw, 80vw"
                      className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.07]"
                    />
                  </div>
                )}
                <span className="label absolute top-4 left-4 bg-espresso-deep/70 px-2.5 py-1.5 text-ivory backdrop-blur-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="serif mt-6 text-[clamp(1.6rem,1.2rem+1vw,2.25rem)] leading-[1.1]">{s.title}</h3>
              <p className="mt-3 max-w-[36ch] text-small text-ivory/75">{s.short}</p>
            </Link>
          ))}
          <div className="w-[2vw] shrink-0" aria-hidden />
        </div>

        <div className="frame mt-0 hidden lg:mt-12 lg:block" aria-hidden>
          <div className="h-px bg-ivory/15">
            <div className="sr-bar h-px origin-left bg-ivory" />
          </div>
        </div>
      </div>
    </section>
  );
}
