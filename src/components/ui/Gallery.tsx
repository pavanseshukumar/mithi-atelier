"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import type { Picture } from "@/content/site";
import { cn } from "@/lib/cn";

type Item = Picture & { caption?: string };

/** An uneven editorial gallery; any picture opens full screen (arrows, swipe-free keys, Esc). */
export function Gallery({ items, label }: { items: Item[]; label: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  if (!items.length) return null;

  return (
    <>
      <ul className="grid-12 gap-y-[var(--g)]" aria-label={label}>
        {items.map((it, i) => {
          const wide = i % 3 === 0;
          return (
            <li key={it.src + i} className={cn("col-span-12", wide ? "md:col-span-8" : "md:col-span-4", i % 3 === 2 && "md:mt-24")}>
              <button type="button" onClick={() => setIndex(i)} className="group block w-full text-left" aria-label={`View full screen: ${it.alt}`}>
                <div className="photo-grade relative overflow-hidden" style={{ aspectRatio: wide ? "16 / 10" : "4 / 5" }} data-r-img>
                  <Image
                    src={it.src}
                    alt={it.alt}
                    fill
                    sizes={wide ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                    className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.03]"
                    style={{ objectPosition: it.focus }}
                  />
                </div>
                {it.caption && <p className="mt-3 text-small text-taupe">{it.caption}</p>}
              </button>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${label}, image ${index + 1} of ${items.length}`}
            className="fixed inset-0 z-[80] flex flex-col bg-espresso-deep/97 text-ivory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35 }}
            data-lenis-prevent
          >
            <div className="frame flex h-20 items-center justify-between text-small">
              <span>
                {index + 1} / {items.length}
              </span>
              <button type="button" onClick={close} className="u-link" autoFocus>
                Close
              </button>
            </div>
            <div className="relative flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  className="absolute inset-0 mx-[var(--m)]"
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image src={items[index].src} alt={items[index].alt} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="frame flex min-h-20 items-center justify-between gap-6 py-4 text-small">
              <button type="button" onClick={() => step(-1)} className="u-link">
                ← Previous
              </button>
              <p className="text-center text-ivory/75">{items[index].caption ?? items[index].alt}</p>
              <button type="button" onClick={() => step(1)} className="u-link">
                Next →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
