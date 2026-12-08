"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToTop } from "@/components/motion/SmoothScroll";
import { cn } from "@/lib/cn";

const R = 23; // ring radius, in the 52 × 52 box
const LENGTH = 2 * Math.PI * R;

/**
 * Back to the top. Appears once the first screen is behind you, bottom right; a hairline ring
 * around it fills as you read down the page. A faint ivory edge keeps it visible on the dark sections.
 * It steps aside when the footer comes into view, where FooterBackToTop takes over.
 */
export function BackToTop() {
  const [shown, setShown] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      // step aside once the footer shows (it has its own way back up), so the wordmark stands clear
      const mainEnd = document.getElementById("main")?.getBoundingClientRect().bottom ?? Infinity;
      setShown(y > window.innerHeight * 1.1 && mainEnd > window.innerHeight - 24);
      if (ring.current) ring.current.style.strokeDashoffset = String(LENGTH * (1 - (max > 0 ? Math.min(1, y / max) : 0)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
      className={cn(
        "group fixed right-[var(--m)] bottom-5 z-30 grid size-[52px] place-items-center rounded-full bg-espresso text-ivory shadow-[0_14px_30px_-12px_rgb(0_0_0/0.55)] ring-1 ring-ivory/25 transition-[opacity,transform] duration-500 ease-[var(--ease-expo)] motion-reduce:transition-none md:bottom-8",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      {/* scroll progress */}
      <svg viewBox="0 0 52 52" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="26" cy="26" r={R} fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
        <circle
          ref={ring}
          cx="26"
          cy="26"
          r={R}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray={LENGTH}
          strokeDashoffset={LENGTH}
        />
      </svg>
      {/* the site's drawn arrow, turned upward */}
      <svg
        width="12"
        height="18"
        viewBox="0 0 12 18"
        fill="none"
        aria-hidden
        className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-0.5"
      >
        <path d="M6 18V2M1 7l5-5 5 5" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </button>
  );
}
