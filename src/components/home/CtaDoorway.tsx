"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { home } from "@/content/home";
import type { Picture } from "@/content/site";
import { scrollToY } from "@/components/motion/SmoothScroll";
import { Button } from "@/components/ui/Button";
import { gsap, useGSAP } from "@/lib/gsap";

/** The doorway at rest: an arch standing on the floor line, as an inset of the screen. */
const FLOOR = 0.84;
function door(el: HTMLElement) {
  const W = el.clientWidth || window.innerWidth;
  const H = el.clientHeight || window.innerHeight;
  const w = Math.min(W * 0.52, H * 0.36);
  const h = Math.min(w * 1.65, H * 0.6);
  return { w, h, side: (W - w) / 2, top: H * FLOOR - h, bottom: H * (1 - FLOOR) };
}

/**
 * Closing CTA · The Doorway. A dark screen with one lit arch at the end of it; scrolling walks
 * through the arch until the room fills the screen, and the invitation is waiting inside.
 * With reduced motion it opens on the room itself.
 *
 * The same on every page: pages use ClosingDoorway, which brings the picture. `href` lets a page send its visitors to the form with a service preselected.
 */
export function CtaDoorway({ href = home.cta.button.href, picture }: { href?: string; picture: Picture }) {
  const root = useRef<HTMLElement>(null);
  const { cta } = home;
  const cut = cta.heading.lastIndexOf(" ");

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const stage = q(".dw-stage")[0] as HTMLElement;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const closed = () => {
          const d = door(stage);
          return `inset(${d.top}px ${d.side}px ${d.bottom}px ${d.side}px round ${d.w / 2}px ${d.w / 2}px 0px 0px)`;
        };
        // sizes are read again on every refresh: the section may be hidden or the window resized
        const place = () => {
          const d = door(stage);
          stage.style.setProperty("--door-w", `${d.w}px`);
          stage.style.setProperty("--door-h", `${d.h}px`);
          stage.style.setProperty("--door-top", `${d.top}px`);
        };
        place();
        // set ahead of the timeline: staggered parts would otherwise show until their turn comes
        gsap.set(q(".dw-in"), { opacity: 0, y: 44 });
        gsap.set(q(".dw-copy"), { pointerEvents: "none" });
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true, onRefresh: place },
          })
          .to(q(".dw-before"), { autoAlpha: 0, duration: 0.25 }, 0.05)
          .to(q(".dw-light"), { autoAlpha: 0, duration: 0.3 }, 0.15)
          .fromTo(q(".dw-room"), { clipPath: closed }, { clipPath: "inset(0px 0px 0px 0px round 0px 0px 0px 0px)", duration: 1, ease: "power2.in" }, 0)
          .fromTo(q(".dw-photo"), { scale: 1.22 }, { scale: 1, duration: 1.25, ease: "power1.out" }, 0)
          .fromTo(q(".dw-shade"), { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.9)
          .to(q(".dw-in"), { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: "power2.out" }, 1)
          .to(q(".dw-copy"), { pointerEvents: "auto", duration: 0.01 }, 1.2)
          .to({}, { duration: 0.35 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // tabbing to a button that is still behind the door walks the visitor inside
  const walkIn = () => {
    const r = root.current!.getBoundingClientRect();
    if (r.bottom > window.innerHeight + 8) scrollToY(r.bottom + window.scrollY - window.innerHeight);
  };

  return (
    <section ref={root} aria-labelledby="cta-doorway-title" className="relative bg-espresso-deep text-ivory motion-safe:h-[260svh]">
      <div className="dw-stage sticky top-0 h-[100svh] overflow-hidden">
        {/* the dark room outside: light around the arch and across the floor */}
        <div className="dw-light absolute inset-0 motion-reduce:hidden" aria-hidden>
          <div
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              top: "calc(var(--door-top, 24svh) - var(--door-h, 50svh) * 0.35)",
              width: "calc(var(--door-w, 30svh) * 3.4)",
              height: "calc(var(--door-h, 50svh) * 1.7)",
              background: "radial-gradient(closest-side, rgb(232 205 164 / 0.3), rgb(232 205 164 / 0.08) 55%, transparent)",
            }}
          />
          <div className="absolute inset-x-0 h-px bg-ivory/10" style={{ top: `${FLOOR * 100}%` }} />
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2"
            style={{
              top: `${FLOOR * 100}%`,
              width: "calc(var(--door-w, 30svh) * 2)",
              background: "linear-gradient(rgb(240 218 182 / 0.5), rgb(240 218 182 / 0.04))",
              clipPath: "polygon(25% 0, 75% 0, 100% 100%, 0 100%)",
            }}
          />
        </div>

        <p
          className="dw-before label absolute inset-x-0 z-10 text-center text-ivory/75 motion-reduce:hidden"
          style={{ top: "calc(var(--door-top, 24svh) - 3.25rem)" }}
          aria-hidden
        >
          {cta.label}
        </p>

        {/* the room beyond */}
        <div className="dw-room absolute inset-0">
          <div className="dw-photo photo-grade absolute inset-0">
            <Image src={picture.src} alt={picture.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: picture.focus }} />
          </div>
          <div className="dw-shade absolute inset-0 bg-gradient-to-t from-espresso-deep/95 via-espresso-deep/60 to-espresso-deep/25" aria-hidden />
        </div>

        {/* the invitation, inside */}
        <div className="dw-copy frame absolute inset-0 flex flex-col items-center justify-center text-center" onFocusCapture={walkIn}>
          <h2 id="cta-doorway-title" className="dw-in max-w-[14ch] text-[clamp(3rem,1.4rem+5.6vw,7.5rem)] leading-[0.95]">
            {cta.heading.slice(0, cut)} <em>{cta.heading.slice(cut + 1)}</em>
          </h2>
          <p className="dw-in mt-7 max-w-[46ch] text-ivory/90 md:text-[1.1875rem]">{cta.text}</p>
          <div className="dw-in mt-10 flex flex-col items-center gap-5">
            <Button href={href} variant="ivory">
              {cta.button.label}
            </Button>
            <p className="text-ivory/80">
              {cta.secondary.label}{" "}
              <Link href={cta.secondary.href} className="text-link text-ivory">
                Talk to us
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
