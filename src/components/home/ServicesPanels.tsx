"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { home } from "@/content/home";
import { services } from "@/content/services";
import type { Picture } from "@/content/site";
import { cn } from "@/lib/cn";
import { ServicesCarousel } from "./ServicesCarousel";

const two = (n: number) => String(n).padStart(2, "0");

/**
 * Services · Panels. The six as tall photograph strips side by side; the one you point at or focus
 * opens wide to show its title, line and link, while the others narrow to a spine with a
 * vertical title. `pictures` follow the order of the services. Below desktop they are a carousel of cards instead (ServicesCarousel).
 */
export function ServicesPanels({ pictures }: { pictures: Picture[] }) {
  const [active, setActive] = useState(0);

  const intro = (
    <>
      <p className="max-w-[40ch] text-ivory/80">Six ways we shape a home, each tailored to your space, your story and the way you live.</p>
      <Link href={home.services.cta.href} className="u-link mt-6 inline-block text-small font-semibold tracking-[0.14em] uppercase">
        {home.services.cta.label}
      </Link>
    </>
  );

  return (
    <section aria-label={home.services.heading} className="relative bg-espresso-deep pt-24 pb-28 text-ivory md:pt-36 md:pb-40">
      <div className="lg:hidden">
        <ServicesCarousel
          pictures={pictures}
          heading={
            <h2 className="text-[clamp(2.1rem,10.5vw,4.5rem)] leading-[0.95] whitespace-nowrap">{home.services.heading}</h2>
          }
          intro={intro}
        />
      </div>

      <div className="frame grid-12 hidden items-end lg:grid">
        <h2 className="col-span-6 text-[clamp(3rem,1.6rem+4.4vw,6.5rem)] leading-[0.92]">{home.services.heading}</h2>
        <div className="col-span-5 col-start-8">{intro}</div>
      </div>

      <ul className="frame mt-20 hidden h-[min(76svh,760px)] gap-3 lg:flex" aria-label="Our services">
        {services.map((s, i) => {
          const open = active === i;
          return (
            <li
              key={s.slug}
              onMouseEnter={() => setActive(i)}
              className={cn(
                "photo-grade relative overflow-hidden bg-espresso transition-[flex-grow] duration-[900ms] ease-[var(--ease-expo)] motion-reduce:transition-none",
                "min-w-0 basis-0",
                open ? "grow-[5]" : "grow",
              )}
            >
              <Image
                src={pictures[i].src}
                alt=""
                fill
                sizes="50vw"
                className={cn("object-cover transition-[transform,opacity] duration-[1200ms] ease-[var(--ease-expo)]", open ? "scale-100 opacity-100" : "scale-110 opacity-45")}
                style={{ objectPosition: pictures[i].focus }}
              />
              <div className={cn("absolute inset-0 transition-colors duration-700", open ? "bg-gradient-to-t from-espresso-deep/95 via-espresso-deep/30 to-transparent" : "bg-espresso-deep/55")} />

              {/* closed: a button that opens the panel (tap or keyboard); its title runs up the spine */}
              {!open && (
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-expanded={false}
                  className="absolute inset-0 flex flex-col items-center justify-end pb-8 text-left"
                >
                  <span className="text-small text-ivory/70 tabular-nums order-2 mt-6">{two(i + 1)}</span>
                  <span className="serif text-[1.25rem] leading-tight order-1 [writing-mode:vertical-rl] rotate-180 whitespace-nowrap xl:text-[1.5rem]">
                    {s.title}
                  </span>
                </button>
              )}

              {/* open: the service */}
              <div
                className={cn(
                  "absolute inset-x-0 bottom-0 p-6 transition-[opacity,transform] duration-700 ease-[var(--ease-expo)] md:p-9",
                  open ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-6 opacity-0",
                )}
                aria-hidden={!open}
              >
                <span className="text-small text-ivory/70 tabular-nums">
                  {two(i + 1)} / {two(services.length)}
                </span>
                <h3 className="serif mt-3 max-w-[16ch] text-[clamp(2rem,1.2rem+2.6vw,3.5rem)] leading-[1]">{s.title}</h3>
                <p className="mt-4 max-w-[38ch] text-ivory/80">{s.short}</p>
                <Link
                  href={`/services#${s.slug}`}
                  tabIndex={open ? 0 : -1}
                  className="u-link mt-6 inline-block text-small font-semibold tracking-[0.14em] uppercase"
                >
                  Explore this service →
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
