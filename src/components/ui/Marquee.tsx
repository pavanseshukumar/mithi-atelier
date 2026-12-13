import { jaaliStar } from "@/lib/jaali";
import { cn } from "@/lib/cn";

/** A jaali star, used as the atelier's typographic ornament. */
export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("inline-block", className)} aria-hidden>
      <path d={jaaliStar} fill="currentColor" />
    </svg>
  );
}

/**
 * A slow band of words that loops; duplicated once so the loop is seamless. One half must be at least as
 * wide as the screen, so small type needs its words repeated: `repeat` sets how often within each half.
 */
export function Marquee({ items, className, duration = 38, repeat = 1 }: { items: string[]; className?: string; duration?: number; repeat?: number }) {
  const row = (n: number) => (
    <div key={n} className="flex shrink-0 items-center" aria-hidden={n > 0 || undefined}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-[0.45em]">{t}</span>
          <Star className="mx-[0.35em] size-[0.32em] opacity-60" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn("marquee-wrap overflow-hidden whitespace-nowrap", className)}>
      <div className="marquee" style={{ ["--dur" as string]: `${duration}s` }}>
        {Array.from({ length: repeat * 2 }, (_, n) => row(n))}
      </div>
    </div>
  );
}
