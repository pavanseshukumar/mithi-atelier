"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { Star } from "@/components/ui/Marquee";

declare global {
  interface Window {
    __mithiArrived?: boolean;
  }
}

/**
 * Each client-side navigation arrives behind an espresso curtain that lifts
 * away at once and quickly (0.5s, no delay), so it adds polish without holding the page back.
 * The first page of a visit (server-rendered, with its own intro) skips it.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [curtain] = useState(() => typeof window !== "undefined" && window.__mithiArrived === true);

  useEffect(() => {
    window.__mithiArrived = true;
  }, []);

  return (
    <>
      {curtain && !reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-espresso-deep text-stone"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.span initial={{ opacity: 1, rotate: 0 }} animate={{ opacity: 0, rotate: 45 }} transition={{ duration: 0.25 }}>
            <Star className="size-12" />
          </motion.span>
        </motion.div>
      )}
      {children}
    </>
  );
}
