"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Wraps a page and gives its parts their entrances, once, as they reach
 * ~88% down the viewport. Content is visible in the HTML; the script only
 * hides what is below the fold and then brings it in.
 *
 *  data-r           heading / text / any block: rises 24px with opacity
 *  data-r-img       picture: opens from the bottom (clip) while its image settles from 1.12 scale
 *  data-speed="0.1" picture drifts against the scroll (parallax), fraction of its height
 */
export function Reveals({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.9;

        const blocks = gsap.utils.toArray<HTMLElement>("[data-r]").filter(below);
        gsap.set(blocks, { autoAlpha: 0, y: 24 });
        ScrollTrigger.batch(blocks, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "expo.out",
              stagger: 0.08,
              overwrite: true,
            }),
        });

        const pictures = gsap.utils.toArray<HTMLElement>("[data-r-img]").filter(below);
        pictures.forEach((pic) => {
          const img = pic.querySelector("img");
          const tl = gsap.timeline({
            scrollTrigger: { trigger: pic, start: "top 90%", once: true },
          });
          tl.fromTo(
            pic,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut" },
          );
          if (img) tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0);
        });

        gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
          const speed = parseFloat(el.dataset.speed || "0.1");
          gsap.fromTo(
            el,
            { yPercent: speed * 100 },
            {
              yPercent: -speed * 100,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });

      // Fonts and images change heights; re-measure once everything has loaded.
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
