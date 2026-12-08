"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { home } from "@/content/home";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";
import { ServicesSwipe } from "./ServicesSwipe";

/**
 * The home page's services, as an editorial index: the six set large as a quiet list. With a mouse, hovering a row floats that service's
 * photograph beside the cursor (it trails the pointer and opens from the bottom as it changes);
 * the other rows step back. Touch screens get the photograph cards instead (ServicesSwipe).
 */
export function ServicesIndex() {
  const [active, setActive] = useState(-1);
  const [canHover, setCanHover] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // the preview trails the pointer
  useEffect(() => {
    if (!canHover) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const loop = () => {
      const k = reduce ? 1 : 0.14;
      pos.current.x += (target.current.x - pos.current.x) * k;
      pos.current.y += (target.current.y - pos.current.y) * k;
      if (preview.current) preview.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [canHover]);

  const onMove = (e: React.MouseEvent) => {
    target.current = { x: e.clientX + 40, y: e.clientY };
    if (active < 0) pos.current = { ...target.current }; // first hover: appear at the pointer, not fly in
  };

  return (
    <section aria-labelledby="services-title" className="relative bg-espresso-deep pt-24 pb-28 text-ivory md:pt-36 md:pb-40">
      <div className="frame grid-12 items-end gap-y-8">
        <h2 id="services-title" className="col-span-12 text-[clamp(3rem,1.6rem+4.4vw,6.5rem)] leading-[0.92] lg:col-span-6">
          {home.services.heading}
        </h2>
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <p className="max-w-[40ch] text-ivory/80">Six ways we shape a home, each tailored to your space, your story and the way you live.</p>
          <Link href={home.services.cta.href} className="u-link mt-6 inline-block text-small font-semibold tracking-[0.14em] uppercase">
            {home.services.cta.label}
          </Link>
        </div>
      </div>

      {/* touch screens, phones and tablets alike: the photograph cards, carried sideways by the scroll */}
      <div className="can-hover:hidden">
        <ServicesSwipe />
      </div>

      {/* with a mouse on a wide screen: the index */}
      <ul className="frame mt-24 hidden can-hover:block" onMouseMove={canHover ? onMove : undefined} onMouseLeave={() => setActive(-1)}>
        {services.map((s, i) => (
          <li key={s.slug} className="border-t border-ivory/15 last:border-b">
            <Link
              href={`/services#${s.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={cn(
                "grid-12 group items-center py-9 transition-opacity duration-500",
                active >= 0 && active !== i ? "opacity-35" : "opacity-100",
              )}
            >
              <h3 className="serif col-span-7 text-[clamp(1.75rem,1rem+3vw,4.5rem)] leading-[1] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-4">
                {s.title}
              </h3>
              <p className="col-span-3 col-start-9 max-w-[36ch] text-small text-ivory/70">{s.short}</p>
              <span
                aria-hidden
                className="col-span-1 col-start-12 justify-self-end text-ivory/60 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1.5"
              >
                {/* the site's drawn arrow, as on the buttons */}
                <svg width="26" height="12" viewBox="0 0 26 12" fill="none">
                  <path d="M0 6h24M19 1l5 5-5 5" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* the floating preview (mouse only) */}
      {canHover && (
        <div
          ref={preview}
          aria-hidden
          className={cn(
            "pointer-events-none fixed top-0 left-0 z-30 w-[22vw] max-w-[360px] transition-opacity duration-300",
            active >= 0 ? "opacity-100" : "opacity-0",
          )}
        >
          <div className="photo-grade relative aspect-[4/5] overflow-hidden bg-espresso shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]">
            {services.map((s, i) => (
              <div
                key={s.slug}
                className="absolute inset-0 transition-[clip-path] duration-700 ease-[var(--ease-expo)]"
                style={{ clipPath: active === i ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", zIndex: active === i ? 2 : 1 }}
              >
                <Image src={s.picture.src} alt="" fill sizes="22vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
