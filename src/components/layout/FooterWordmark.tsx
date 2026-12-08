"use client";

import { useEffect, useRef } from "react";

/**
 * The closing wordmark: upright Playfair Display in one flat tone, standing on the page's bottom edge.
 * When it is uncovered, the whole line rises out of that edge, and it sinks back
 * when it is covered again.
 *
 * "Uncovered" is measured by hand. On large screens the footer is sticky beneath <main>, so it is always
 * inside the viewport and an intersection observer would fire at once. What counts is how much of the
 * wordmark lies below main's bottom edge and above the bottom of the viewport.
 */
export function FooterWordmark({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const main = document.getElementById("main");

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const coverEdge = main ? main.getBoundingClientRect().bottom : -Infinity;
      const top = Math.max(r.top, coverEdge);
      const bottom = Math.min(r.bottom, window.innerHeight);
      const shown = Math.max(0, bottom - top) / r.height;
      // hysteresis: enter once a third is showing, leave only once it is fully hidden again
      if (shown > 0.35) el.classList.add("is-in");
      else if (shown <= 0) el.classList.remove("is-in");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="footer-mark relative mt-12 overflow-hidden select-none md:mt-16" aria-hidden>
      {/* With Playfair Display's metrics (ascent 1.08em, descent 0.25em) a line height of 0.83 puts the baseline on the bottom of the line box,
          so whole capitals sit flush on the edge (the small bottom padding leaves room for the pressed-in
          highlight). The letterpress look itself is in globals.css. */}
      {/* the line is about 8.7em wide: phones size it to the page margins, wider screens to 81% of the width */}
      <p className="serif text-center text-[10.1vw] leading-[0.83] whitespace-nowrap md:text-[clamp(3.1rem,9.3vw,11.5rem)]">
        {text}
      </p>
    </div>
  );
}
