"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useReducedMotion } from "motion/react";
import { useState } from "react";
import { nav, studio } from "@/content/site";
import { cn } from "@/lib/cn";

/** A plain bar: links left, wordmark centred, one action right. Hides while
 *  scrolling down, returns on the way up. */
export function SiteHeader() {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 240 && y > prev);
  });

  return (
    <motion.header
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-bg transition-[padding] duration-300",
      )}
      animate={{ y: hidden && !reduce ? "-100%" : "0%" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        aria-label="Main"
        className="frame grid h-16 grid-cols-[1fr_auto_1fr] items-center text-small md:h-20"
      >
        <ul className="flex gap-5 md:gap-8">
          {nav.left.map((item, i) => (
            <li key={item.href} className={i > 0 ? "hidden sm:block" : undefined}>
              <Link href={item.href} className="nav-link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/"
          className="font-display text-body tracking-[-0.01em] md:text-lead"
          aria-label={`${studio.name}, home`}
        >
          {studio.name}
        </Link>
        <div className="flex justify-end">
          <Link href={nav.action.href} className="nav-link font-semibold">
            <span className="hidden sm:inline">{nav.action.label}</span>
            <span className="sm:hidden">Enquire</span>
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
