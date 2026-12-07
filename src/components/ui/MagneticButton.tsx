"use client";

import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** A round call to action that leans toward the pointer. */
export function MagneticButton({ href, children, className, variant = "solid" }: { href: string; children: ReactNode; className?: string; variant?: "solid" | "ivory" }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 160, damping: 14, mass: 0.4 });

  const move = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div style={{ x: sx, y: sy }} className="inline-block" onPointerMove={move} onPointerLeave={leave}>
      <Link
        href={href}
        className={cn(
          "magnetic group relative flex size-[11.5rem] items-center justify-center overflow-hidden rounded-full p-6 text-center text-[0.8125rem] font-semibold tracking-[0.14em] uppercase md:size-[13.5rem]",
          variant === "solid" ? "bg-espresso text-ivory" : "bg-ivory text-espresso",
          className,
        )}
      >
        <span
          className={cn(
            "absolute inset-0 translate-y-full rounded-full transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-y-0 group-focus-visible:translate-y-0",
            variant === "solid" ? "bg-taupe-brand" : "bg-white",
          )}
          aria-hidden
        />
        <span className="relative">{children}</span>
      </Link>
    </motion.div>
  );
}
