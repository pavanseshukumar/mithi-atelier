"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { faqs } from "@/content/faq";
import { cn } from "@/lib/cn";

export function Faq({ heading = "Frequently Asked Questions", id = "faq" }: { heading?: string; id?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const base = useId();

  return (
    <section id={id} aria-labelledby={`${base}-title`} className="frame scroll-mt-28 py-28 md:py-40">
      <div className="grid-12 gap-y-12">
        <h2 id={`${base}-title`} data-r className="col-span-12 text-[clamp(2.6rem,1.6rem+2.8vw,4.25rem)] leading-[1] lg:col-span-5">
          {heading}
        </h2>
        <ul className="col-span-12 lg:col-span-6 lg:col-start-7">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} data-r className="border-t border-espresso/20 last:border-b">
                <h3>
                  <button
                    type="button"
                    id={`${base}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="serif text-[clamp(1.3rem,1.1rem+0.6vw,1.65rem)] leading-snug">{f.q}</span>
                    <span className="relative block size-4 shrink-0" aria-hidden>
                      <span className="absolute top-1/2 left-0 h-px w-full bg-current" />
                      <span
                        className={cn(
                          "absolute top-0 left-1/2 h-full w-px bg-current transition-transform duration-500 ease-[var(--ease-expo)]",
                          isOpen && "scale-y-0",
                        )}
                      />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${base}-a${i}`}
                      role="region"
                      aria-labelledby={`${base}-q${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[60ch] pb-7 text-espresso/85">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
