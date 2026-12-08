"use client";

import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** The Lenis ref, while smooth scrolling is on, for ScrollReset to read at reset time. */
let activeLenis: { current: LenisRef | null } | null = null;

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

/** Weighted scrolling for mouse and trackpad. Native scrolling on touch and for reduced motion. */
export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null);
  const [enabled, setEnabled] = useState(false);

  // The root layout's inline script sets "js" on <html> before the first paint, and the hero's scroll
  // length depends on it. If hydration ever fails, React re-renders <html> from its props and drops the
  // class, so set it again here (this runs before the hero's own layout effect measures the page).
  useLayoutEffect(() => {
    document.documentElement.classList.add("js");
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(!reduce.matches && fine.matches);
    update();
    reduce.addEventListener("change", update);
    fine.addEventListener("change", update);
    return () => {
      reduce.removeEventListener("change", update);
      fine.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const tick = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    activeLenis = lenisRef;
    return () => {
      gsap.ticker.remove(tick);
      activeLenis = null;
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.11, anchors: { offset: -90 } }}>
      <ScrollTriggerSync />
    </ReactLenis>
  );
}

/** Glides back to the top: through Lenis when it is driving the scroll, natively otherwise. */
export function scrollToTop() {
  const lenis = activeLenis?.current?.lenis;
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.4, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

/**
 * Every page opens at its top. Next's own scroll handling can lose to Lenis, which keeps
 * animating toward the old position, so on each route change both are set to 0 at once,
 * before the new page paints. Links to a section (/services#packages) are left to their anchor.
 */
export function ScrollReset() {
  const pathname = usePathname();
  const first = useRef(true);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.location.hash) return;
    activeLenis?.current?.lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);

  return null;
}
