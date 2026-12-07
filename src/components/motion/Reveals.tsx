"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Entrances for a page, once each, as parts reach ~88% of the viewport.
 *  data-r          rises 28px with opacity (stagger within a batch)
 *  data-r-img      picture opens from the bottom while its image settles
 *  data-draw       an SVG drawing draws its .ln strokes when it enters ("scrub" ties it to scroll;
 *                  data-draw-trigger="#id" ties it to another element's scroll, e.g. a sticky sheet)
 *  data-speed      parallax drift (fraction of height)
 *  data-line       a hairline that draws from left to right
 * Content is in the HTML; without script everything is simply visible.
 */
export function Reveals({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

        const blocks = gsap.utils.toArray<HTMLElement>("[data-r]").filter(below);
        gsap.set(blocks, { autoAlpha: 0, y: 28 });
        ScrollTrigger.batch(blocks, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.09, overwrite: true }),
        });

        gsap.utils.toArray<HTMLElement>("[data-r-img]").filter(below).forEach((pic) => {
          const img = pic.querySelector("img");
          const tl = gsap.timeline({ scrollTrigger: { trigger: pic, start: "top 90%", once: true } });
          tl.fromTo(pic, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power4.inOut" });
          if (img) tl.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0);
        });

        gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
          const lines = el.querySelectorAll(".ln");
          const texts = el.querySelectorAll(".txt");
          const scrub = el.dataset.draw === "scrub";
          const driver = el.dataset.drawTrigger ? document.querySelector<HTMLElement>(el.dataset.drawTrigger) : null;
          gsap.set(lines, { drawSVG: "0%" });
          if (texts.length) gsap.set(texts, { autoAlpha: 0 });
          const tl = gsap.timeline({
            scrollTrigger: driver
              ? { trigger: driver, start: "top 60%", end: "bottom 80%", scrub: 0.8 }
              : scrub
              ? { trigger: el, start: "top 85%", end: "bottom 40%", scrub: 0.8 }
              : { trigger: el, start: "top 82%", once: true },
          });
          tl.to(lines, { drawSVG: "100%", duration: 1.8, ease: "power2.inOut", stagger: { amount: 1.2 } });
          if (texts.length) tl.to(texts, { autoAlpha: 1, duration: 0.5 }, "-=0.5");
        });

        gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 92%", once: true } },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
          const speed = parseFloat(el.dataset.speed || "0.1");
          gsap.fromTo(
            el,
            { yPercent: speed * 100 },
            { yPercent: -speed * 100, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);
      return () => {
        window.removeEventListener("load", refresh);
        mm.revert();
      };
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
