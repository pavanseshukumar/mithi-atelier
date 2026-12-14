"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Suspense, useEffect, useState } from "react";
import { brand, nav, primaryCta, settings } from "@/content/site";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { Wordmark } from "./Wordmark";
import { NavLinks } from "./NavLinks";

export function Header() {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 30);
    setHidden(!open && y > 300 && y > prev);
  });

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500",
          // solid once scrolled: at 95% the headings beneath ghosted through the bar
          scrolled && !open ? "bg-ivory shadow-[0_1px_0_var(--line)]" : "bg-transparent",
        )}
        animate={{ y: hidden && !reduce ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav aria-label="Main" className="frame flex h-[76px] items-center justify-between gap-6 md:h-[88px]">
          <Link href="/" className="relative z-[60] flex shrink-0 items-center gap-3 md:gap-3.5" aria-label={`${brand.name}, home`} onClick={() => setOpen(false)}>
            <Logo eager className="h-12 w-auto md:h-14" />
            <Wordmark />
          </Link>

          <Suspense fallback={<NavLinks static className="hidden lg:flex" />}>
            <NavLinks className="hidden lg:flex" />
          </Suspense>

          <div className="flex items-center gap-3">
            <Link href={primaryCta.href} className="btn btn-solid hidden !min-h-11 !px-5 sm:inline-flex">
              <span>{primaryCta.label}</span>
            </Link>
            <button
              type="button"
              className="relative z-[60] flex size-11 items-center justify-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-7">
                <span
                  className={cn(
                    "absolute left-0 block h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-expo)]",
                    open ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-expo)]",
                    open ? "top-1.5 -rotate-45" : "top-3",
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ivory pt-[96px] lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0 : 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="frame flex flex-1 flex-col justify-center gap-1">
              {[...nav, { label: "Mithi Online", href: "/mithi-online" }].map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduce ? 0 : 0.25 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link href={item.href} onClick={() => setOpen(false)} className="serif block py-1 text-[2.6rem] leading-[1.1]">
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="frame flex flex-col gap-5 pb-10">
              <Link href={primaryCta.href} onClick={() => setOpen(false)} className="btn btn-solid w-full">
                <span>{primaryCta.label}</span>
              </Link>
              <p className="text-small text-taupe">{settings.serviceArea}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
