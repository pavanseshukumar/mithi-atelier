"use client";

import { useRef } from "react";
import { home } from "@/content/home";
import { brand } from "@/content/site";
import { jaaliStar } from "@/lib/jaali";
import { gsap, useGSAP } from "@/lib/gsap";

/** Places along the route: x, y on a 1200 × 120 sheet. */
const stops = [
  [60, 78],
  [330, 34],
  [610, 86],
  [880, 40],
  [1140, 72],
];

/**
 * The founder's line about travel, set large and centred. A dotted route runs
 * above it, collecting a jaali star at each place it passes, and the words
 * light up as they are read: every place leaves a little something.
 */
export function PullQuote({ text = home.pullQuote.text, label = home.pullQuote.label }: { text?: string; label?: string }) {
  const root = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 75%", end: "center 45%", scrub: 0.6 },
        });
        tl.fromTo(".pq-map", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none", duration: 1 }, 0)
          .fromTo(".pq-stop", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, ease: "back.out(2)", duration: 0.12, stagger: 0.2 }, 0.02)
          .fromTo(".pq-word", { opacity: 0.16 }, { opacity: 1, ease: "none", duration: 0.08, stagger: 0.07 }, 0.15);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label={label} className="relative overflow-hidden bg-stone/30 py-28 md:py-40">
      <div className="frame">
        <svg viewBox="0 0 1200 120" className="pq-map drawing mx-auto block w-full max-w-[1100px] text-taupe-brand" aria-hidden>
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="0.5 10"
            d={`M0 96 C 30 92 40 82 ${stops.map(([x, y], i) => (i === 0 ? `${x} ${y}` : `S ${x - 140} ${y + (y < 60 ? -26 : 26)} ${x} ${y}`)).join(" ")} S 1180 90 1200 84`}
          />
          {stops.map(([x, y], i) => (
            <svg key={i} x={x - 14} y={y - 14} width="28" height="28" viewBox="0 0 100 100" overflow="visible">
              <g className="pq-stop">
                <circle cx="50" cy="50" r="62" fill="var(--color-stone)" opacity="0.55" />
                <path d={jaaliStar} fill="currentColor" />
              </g>
            </svg>
          ))}
        </svg>

        <figure className="mt-10 text-center md:mt-14">
          <p className="label label-rule justify-center text-taupe">{label}</p>
          <blockquote className="serif mx-auto mt-8 max-w-[19ch] text-[clamp(2.25rem,1.2rem+3.6vw,5rem)] leading-[1.06] italic">
            <p>
              {words.map((w, i) => (
                <span key={i} className="pq-word">
                  {w}{" "}
                </span>
              ))}
            </p>
          </blockquote>
          <figcaption className="mt-10 flex flex-col items-center gap-1">
            <span className="font-medium">— {brand.founder.name}</span>
            <span className="text-small text-taupe">{brand.founder.title}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
