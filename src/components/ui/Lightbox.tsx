"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect } from "react";
import type { Picture } from "@/content/site";

export type GalleryItem = Picture & { caption?: string };

type Props = {
  items: GalleryItem[];
  label: string;
  /** The picture shown, or null while closed. */
  index: number | null;
  onStep: (d: 1 | -1) => void;
  onClose: () => void;
};

/** One picture of a set, whole and full screen (arrow keys, Esc). Used by Gallery and Slideshow. */
export function Lightbox({ items, label, index, onStep, onClose }: Props) {
  const reduce = useReducedMotion();
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, onStep]);

  return (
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
            <button type="button" onClick={onClose} className="u-link" autoFocus>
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
            <button type="button" onClick={() => onStep(-1)} className="u-link">
              ← Previous
            </button>
            <p className="text-center text-ivory/75">{items[index].caption ?? items[index].alt}</p>
            <button type="button" onClick={() => onStep(1)} className="u-link">
              Next →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
