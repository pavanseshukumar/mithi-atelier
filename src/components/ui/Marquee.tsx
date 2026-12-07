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

/** A slow band of words that loops; duplicated once so the loop is seamless. */
export function Marquee({ items, className, duration = 38 }: { items: string[]; className?: string; duration?: number }) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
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
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
