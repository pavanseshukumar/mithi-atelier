"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * A row of cards (each marked `data-card`) swiped by hand or moved with CarouselButtons.
 * `paused` stops it reading the row while something else is moving it.
 */
export function useCarousel(paused = false) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  /** Where the row rests for each card; the last ones share the row's end when several fit on screen. */
  const stops = useCallback(() => {
    const ul = track.current!;
    const cards = Array.from(ul.querySelectorAll<HTMLElement>("[data-card]"));
    const max = ul.scrollWidth - ul.clientWidth;
    return cards.map((c) => Math.min(c.offsetLeft - cards[0].offsetLeft, max));
  }, []);

  const read = useCallback(() => {
    const ul = track.current;
    if (paused || !ul || !ul.clientWidth) return; // not shown at this width
    const x = ul.scrollLeft;
    const at = stops();
    const end = x >= ul.scrollWidth - ul.clientWidth - 4;
    const nearest = at.reduce((best, s, i) => (Math.abs(s - x) < Math.abs(at[best] - x) ? i : best), 0);
    setActive(end ? at.length - 1 : nearest);
    setEdge({ start: x <= 4, end });
  }, [paused, stops]);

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

  return { track, active, setActive, edge, read, go };
}

/** The previous and next buttons; `item` names what they move through ("service", "room"). `tone` is the
    background they sit on: dark (the default) or light. */
export function CarouselButtons({
  item,
  controls,
  edge,
  go,
  tone = "dark",
  className,
}: {
  item: string;
  controls: string;
  edge: { start: boolean; end: boolean };
  go: (dir: 1 | -1) => void;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("flex shrink-0 gap-2", className)}>
      {([-1, 1] as const).map((dir) => {
        const off = dir === 1 ? edge.end : edge.start;
        return (
          <button
            key={dir}
            type="button"
            onClick={() => go(dir)}
            aria-disabled={off}
            aria-controls={controls}
            aria-label={`${dir === 1 ? "Next" : "Previous"} ${item}`}
            className={cn(
              "grid size-11 place-items-center rounded-full border transition-[opacity,background-color,color,border-color] duration-300",
              tone === "dark"
                ? "border-ivory/40 active:bg-ivory active:text-espresso-deep"
                : "border-espresso/30 text-espresso hover:border-espresso hover:bg-espresso hover:text-ivory active:bg-espresso active:text-ivory",
              off && "pointer-events-none opacity-35",
            )}
          >
            <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden className={dir === -1 ? "rotate-180" : undefined}>
              <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}
