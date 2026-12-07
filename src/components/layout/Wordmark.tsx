import { brand } from "@/content/site";
import { cn } from "@/lib/cn";

/** Typographic wordmark until the final logo is uploaded. */
export function Wordmark({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)} aria-label={brand.name}>
      <span aria-hidden className={cn("serif tracking-[0.06em]", size === "md" ? "text-[1.375rem]" : "text-[clamp(2.5rem,7vw,6rem)]")}>
        {brand.wordmarkTop}
      </span>
      <span
        aria-hidden
        className={cn(
          "font-sans font-medium uppercase",
          size === "md" ? "mt-1 text-[0.5625rem] tracking-[0.62em] pl-[0.62em]" : "mt-3 text-[clamp(0.75rem,1.6vw,1.25rem)] tracking-[0.9em] pl-[0.9em]",
        )}
      >
        {brand.wordmarkBottom}
      </span>
    </span>
  );
}
