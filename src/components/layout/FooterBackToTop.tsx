"use client";

import { scrollToTop } from "@/components/motion/SmoothScroll";

/**
 * The footer's own way back up. The floating button steps aside once the footer is in view
 * (so the wordmark stands clear), and this takes over: a hairline circle that fills on hover.
 */
export function FooterBackToTop() {
  return (
    <button type="button" onClick={scrollToTop} className="group inline-flex shrink-0 items-center gap-3 text-small text-ivory/75 transition-colors hover:text-ivory">
      Back to top
      <span className="grid size-10 place-items-center rounded-full ring-1 ring-ivory/30 transition-[background-color,color,box-shadow] duration-500 ease-[var(--ease-out)] group-hover:bg-ivory group-hover:text-espresso-deep group-hover:ring-ivory">
        <svg width="10" height="15" viewBox="0 0 10 15" fill="none" aria-hidden className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-0.5">
          <path d="M5 15V1.5M1 5.5l4-4 4 4" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </span>
    </button>
  );
}
