"use client";

import { useRef } from "react";
import { processStages } from "@/content/process";
import { gsap, useGSAP } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";

/** Discover → Bring to Life. A drawn line carries the eye across the six stages as you scroll. */
export function ProcessTimeline({ showText = false, cta = true }: { showText?: boolean; cta?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const horizontal = window.matchMedia("(min-width: 1024px)").matches;
        const track = root.current!.querySelector<HTMLElement>(".pt-progress")!;
        const nodes = gsap.utils.toArray<HTMLElement>(".pt-node", root.current);
        const steps = gsap.utils.toArray<HTMLElement>(".pt-step", root.current);
        gsap.set(track, horizontal ? { scaleX: 0, transformOrigin: "left" } : { scaleY: 0, transformOrigin: "top" });
        gsap.set(steps, { autoAlpha: 0.25 });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 55%", scrub: 0.6 },
        });
        tl.to(track, { [horizontal ? "scaleX" : "scaleY"]: 1, ease: "none", duration: steps.length });
        steps.forEach((s, i) => {
          tl.to(s, { autoAlpha: 1, duration: 0.3 }, i + 0.1);
          tl.to(nodes[i], { backgroundColor: "#493B30", scale: 1, duration: 0.3 }, i + 0.1);
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <ol className="relative grid gap-12 pl-10 lg:grid-cols-6 lg:gap-6 lg:pt-12 lg:pl-0">
        {/* rails */}
        <span className="absolute top-1 bottom-1 left-[7px] w-px bg-espresso/15 lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" aria-hidden />
        <span className="pt-progress absolute top-1 bottom-1 left-[7px] w-px bg-espresso lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" aria-hidden />
        {processStages.map((s, i) => (
          <li key={s.slug} className="pt-step relative">
            <span
              className="pt-node absolute top-1 -left-10 block size-[15px] scale-75 rounded-full border border-espresso bg-ivory lg:-top-12 lg:left-0"
              aria-hidden
            />
            <span className="label text-taupe">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-2 text-[clamp(1.6rem,1.2rem+1vw,2.1rem)] leading-tight">{s.title}</h3>
            {showText && <p className="mt-3 text-small text-espresso/85">{s.text}</p>}
          </li>
        ))}
      </ol>
      {cta && (
        <div className="mt-16 flex flex-wrap gap-3">
          <Button href="/process" variant="line">
            Our Design Process
          </Button>
        </div>
      )}
    </div>
  );
}
