"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { scrollToTop } from "@/components/motion/SmoothScroll";
import { cn } from "@/lib/cn";

/**
 * Follows the scroll. `away`: between the first screen and the footer. `recent`: the reader headed
 * back up within the last moments. The share of the page read is written to the button as --read
 * (0 to 1), without a render.
 */
function useReading(button: RefObject<HTMLButtonElement | null>) {
  const [state, setState] = useState({ away: false, recent: false });

  useEffect(() => {
    let raf = 0;
    let idle = 0;
    let turn = window.scrollY; // where the current direction began
    let last = window.scrollY;
    const put = (next: Partial<typeof state>) =>
      setState((s) => (Object.entries(next).every(([k, v]) => s[k as keyof typeof s] === v) ? s : { ...s, ...next }));

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      button.current?.style.setProperty("--read", String(max > 0 ? Math.min(1, y / max) : 0));
      const mainEnd = document.getElementById("main")?.getBoundingClientRect().bottom ?? Infinity;
      put({ away: y > window.innerHeight * 1.1 && mainEnd > window.innerHeight - 24 });

      if (Math.sign(y - last) !== Math.sign(last - turn)) turn = last;
      last = y;
      if (y - turn > 8) put({ recent: false });
      // a deliberate move, not a twitch of the finger
      if (turn - y > 100) {
        put({ recent: true });
        window.clearTimeout(idle);
        idle = window.setTimeout(() => put({ recent: false }), 2600);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [button]);

  return state;
}

/**
 * Back to the top: the atelier's doorway, standing on the bottom edge of the screen. Light rises
 * inside it as you read; pointed at, it grows to its full height and shows its word. It waits until
 * the first screen is behind the reader and steps aside for the footer, where FooterBackToTop takes over.
 *
 * It stands in the page margin, beside the content. The margin is wide enough for that from 1024px;
 * on narrower screens it comes only while the reader is heading back up, and leaves after a moment.
 */
export function BackToTop() {
  const ref = useRef<HTMLButtonElement>(null);
  const { away, recent } = useReading(ref);
  return (
    <button
      ref={ref}
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={cn(
        "group fixed right-2 bottom-[var(--review-bar,0px)] z-30 h-[92px] w-11 overflow-hidden lg:right-[calc((var(--m)-2.75rem)/2)] transition-[opacity,visibility] duration-500 outline-offset-2 motion-reduce:transition-none",
        !away
          ? "pointer-events-none invisible opacity-0"
          : !recent && "max-lg:pointer-events-none max-lg:invisible max-lg:opacity-0",
      )}
    >
      <span
        className="absolute inset-0 flex translate-y-[26px] flex-col items-center overflow-hidden rounded-t-full bg-espresso pt-[18px] text-ivory ring-1 ring-ivory/30 transition-transform duration-700 ease-[var(--ease-expo)] ring-inset group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
      >
        {/* the light inside; only the part above the resting edge is measured */}
        <span
          className="absolute inset-x-0 bottom-0 h-full origin-bottom bg-gradient-to-t from-[rgb(232_205_164/0.5)] to-[rgb(232_205_164/0.18)]"
          style={{ transform: "scaleY(calc(0.28 + 0.72 * var(--read, 0)))" }}
          aria-hidden
        />
        {/* the site's drawn arrow, turned upward */}
        <svg
          width="12"
          height="18"
          viewBox="0 0 12 18"
          fill="none"
          aria-hidden
          className="relative transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-0.5"
        >
          <path d="M6 18V2M1 7l5-5 5 5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="relative mt-8 text-[0.6875rem] leading-none font-semibold tracking-[0.12em] uppercase" aria-hidden>
          Top
        </span>
      </span>
    </button>
  );
}
