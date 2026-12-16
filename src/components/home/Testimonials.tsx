"use client";

import { home } from "@/content/home";
import { CarouselButtons, useCarousel } from "@/components/ui/carousel";

const two = (n: number) => String(n).padStart(2, "0");

/** The first letters of a name, for the arch monogram ("Ananya & Rohit" → "AR", "Priya S." → "PS"). */
const initials = (name: string) =>
  name
    .split(/[\s&]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

/**
 * Kind words from clients: a row of cards swiped by hand or moved with the buttons beside the heading.
 * One card at a time on phones, two and a glimpse of the next on wider screens.
 */
export function Testimonials() {
  const t = home.testimonials;
  const { track, active, edge, read, go } = useCarousel();

  return (
    <section aria-labelledby="testimonials-title" className="pb-28 md:pb-44">
      <div className="frame">
        <div className="grid-12 items-end gap-y-6">
          <div className="col-span-12 md:col-span-7">
            <p data-r className="label label-rule text-taupe">
              {t.label}
              {t.sample && (
                <span className="ml-1 rounded-full border border-espresso/25 px-2.5 py-0.5 text-[0.625rem] tracking-[0.14em] text-espresso">
                  Sample
                </span>
              )}
            </p>
            <h2 id="testimonials-title" data-r className="mt-6 text-h2">
              {t.heading}
            </h2>
          </div>
          <div data-r className="col-span-12 flex items-end justify-between gap-6 md:col-span-5 md:col-start-8 md:flex-col md:items-start lg:flex-row lg:items-end">
            <p className="max-w-[36ch] text-taupe">{t.text}</p>
            <CarouselButtons item="testimonial" controls="testimonials-track" edge={edge} go={go} tone="light" className="max-sm:hidden" />
          </div>
        </div>
      </div>

      <ul
        ref={track}
        id="testimonials-track"
        onScroll={read}
        aria-label="What our clients say"
        className="frame relative mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain [scroll-padding-inline:var(--m)] [scrollbar-width:none] sm:gap-5 md:mt-16 [&::-webkit-scrollbar]:hidden"
      >
        {t.items.map((item, i) => (
          <li key={item.name} data-card className="w-[86%] shrink-0 snap-start sm:w-[58%] lg:w-[42%]">
            <figure className="flex h-full flex-col border border-espresso/15 bg-white/55 p-7 sm:p-10">
              <div className="flex items-start justify-between">
                <svg width="40" height="30" viewBox="0 0 40 30" aria-hidden className="text-taupe-brand">
                  <path
                    fill="currentColor"
                    d="M0 30V18.6C0 8.4 5.2 2.2 15.6 0l1.6 3.4C11.4 5 8.4 8.4 8 13.6h7.6V30H0Zm22.4 0V18.6C22.4 8.4 27.6 2.2 38 0l1.6 3.4C33.8 5 30.8 8.4 30.4 13.6H38V30H22.4Z"
                  />
                </svg>
                <span className="label text-taupe tabular-nums">{two(i + 1)}</span>
              </div>
              <blockquote className="serif mt-8 flex-1 text-[clamp(1.25rem,1.05rem+0.7vw,1.625rem)] leading-[1.4]">
                <p>{item.quote}</p>
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4 border-t border-espresso/15 pt-6">
                <span
                  className="serif grid h-14 w-11 shrink-0 place-items-center rounded-t-full bg-espresso pt-1 text-[0.95rem] tracking-[0.04em] text-ivory"
                  aria-hidden
                >
                  {initials(item.name)}
                </span>
                <span>
                  <span className="block font-semibold">{item.name}</span>
                  <span className="mt-1 block text-small text-taupe">
                    {item.project} · {item.place}
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="frame mt-8 flex items-center gap-5">
        <span className="text-small tabular-nums" aria-hidden>
          {two(active + 1)} / {two(t.items.length)}
        </span>
        <span className="relative block h-px flex-1 bg-espresso/15" aria-hidden>
          <span
            className="absolute inset-y-0 left-0 block w-full origin-left bg-espresso transition-transform duration-500 ease-[var(--ease-expo)] motion-reduce:transition-none"
            style={{ transform: `scaleX(${(active + 1) / t.items.length})` }}
          />
        </span>
        <CarouselButtons item="testimonial" controls="testimonials-track" edge={edge} go={go} tone="light" className="sm:hidden" />
      </div>
    </section>
  );
}
