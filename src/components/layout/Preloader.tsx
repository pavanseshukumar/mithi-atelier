import { jaaliStar } from "@/lib/jaali";
import { Wordmark } from "./Wordmark";

/** First visit of a session only (see the head script in the root layout). CSS runs and removes it. */
export function Preloader() {
  return (
    <div className="preloader" aria-hidden>
      <div className="flex flex-col items-center">
        <svg viewBox="-4 -4 108 108" className="pre-star size-28 md:size-36">
          <path d={jaaliStar} pathLength={1} fill="none" stroke="currentColor" strokeWidth="0.8" />
        </svg>
        <div className="pre-word mt-10">
          <Wordmark />
        </div>
      </div>
      <p className="pre-count label absolute right-[var(--m)] bottom-8 tabular-nums text-taupe" />
      <p className="label absolute bottom-8 left-[var(--m)] text-taupe">Where Stories Become Spaces</p>
    </div>
  );
}
