"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { home } from "@/content/home";
import { images } from "@/content/images";
import { jaaliMask } from "@/lib/jaali";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";

const CLIP = {
  desktop: "inset(15% 6% 9% 54% round 20vw 20vw 0vw 0vw)",
  mobile: "inset(11% 5% 50% 5% round 45vw 45vw 0vw 0vw)",
  open: "inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)",
  openPx: "inset(0px 0px 0px 0px round 0px 0px 0px 0px)",
};

const ARCH_VARS = ["--t", "--rs", "--l", "--bt", "--rad", "--clip", "--clip-hidden"];

/**
 * On phones the arch is fitted to the space left above the opening copy, so
 * the two never overlap however short the screen is. It narrows when it must
 * so it keeps the proportions of an arch. Returns the starting clip, in px.
 */
function fitPhoneArch(hero: HTMLElement): string | null {
  if (window.matchMedia("(min-width: 1024px)").matches) {
    ARCH_VARS.forEach((v) => hero.style.removeProperty(v));
    return null;
  }
  const copy = hero.querySelector<HTMLElement>(".hero-copy");
  const stage = copy?.offsetParent as HTMLElement | null;
  if (!copy || !stage) return null;
  const H = stage.clientHeight;
  const W = stage.clientWidth;
  const top = Math.max(92, H * 0.11); // clear of the header
  const h = Math.max(120, copy.offsetTop - 24 - top);
  const w = Math.min(W * 0.9, h * 0.86);
  const side = (W - w) / 2;
  const bottom = H - top - h;
  const r = w / 2;
  const clip = `inset(${top}px ${side}px ${bottom}px ${side}px round ${r}px ${r}px 0px 0px)`;
  const vars: Record<string, string> = {
    "--t": `${top}px`,
    "--rs": `${side}px`,
    "--l": `${side}px`,
    "--bt": `${bottom}px`,
    "--rad": `${r}px`,
    "--clip": clip,
    "--clip-hidden": `inset(${H - bottom}px ${side}px ${bottom}px ${side}px round ${r}px ${r}px 0px 0px)`,
  };
  Object.entries(vars).forEach(([k, v]) => hero.style.setProperty(k, v));
  return clip;
}

/**
 * The signature scene. A carved stone screen stands in an arch; the room is
 * seen only through its jaali. As the visitor scrolls, the arch widens to the
 * whole screen and the lattice opens until they are standing in the room:
 * where stories become spaces.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { hero } = home;
  const room = images.livingLakeView;

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      // fit the phone arch now, and again whenever the layout is measured afresh
      let phoneClip = fitPhoneArch(el);
      const refit = () => {
        phoneClip = fitPhoneArch(el);
      };
      ScrollTrigger.addEventListener("refreshInit", refit);

      mm.add(
        { desktop: "(min-width: 1024px)", motion: "(prefers-reduced-motion: no-preference)" },
        (ctx) => {
          const { desktop, motion } = ctx.conditions as { desktop: boolean; motion: boolean };
          if (!motion) return;
          const start = () => (desktop ? CLIP.desktop : (phoneClip ?? CLIP.mobile));
          const open = desktop || !phoneClip ? CLIP.open : CLIP.openPx;
          const tile = desktop ? 8 : 13;

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.9, invalidateOnRefresh: true },
          });
          tl.fromTo(q(".hero-window"), { clipPath: start }, { clipPath: open, duration: 1, ease: "power2.inOut" }, 0)
            .fromTo(q(".hero-frame"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.18 }, 0)
            .fromTo(q(".hero-surround"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.5, ease: "power1.in" }, 0)
            .fromTo(q(".hero-copy, .hero-cue"), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -90, duration: 0.45 }, 0)
            .fromTo(q(".hero-stone"), { "--s": tile }, { "--s": tile * 3.2, duration: 1, ease: "power1.in" }, 0)
            .to(q(".hero-stone"), { "--s": 520, duration: 1, ease: "power3.in" }, 1)
            .to(q(".hero-stone"), { autoAlpha: 0, duration: 0.25 }, 1.75)
            .fromTo(q(".hero-room"), { scale: 1.28 }, { scale: 1, duration: 2 }, 0)
            .fromTo(q(".hero-shade"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 1.6)
            .fromTo(q(".hero-after > *"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08 }, 1.7)
            .to({}, { duration: 0.35 });
        },
      );
      return () => {
        ScrollTrigger.removeEventListener("refreshInit", refit);
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="hero relative">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* An even plaster frame around the arch, behind the opening */}
        <div className="hero-surround pointer-events-none absolute inset-0" aria-hidden>
          <div className="arch-frame" />
        </div>

        {/* The room, seen through the screen */}
        <div className="hero-window absolute inset-0">
          <div className="hero-room absolute inset-0 photo-grade">
            <Image src={room.src} alt={room.alt} fill preload fetchPriority="high" sizes="100vw" quality={85} className="object-cover" />
          </div>
          <div className="hero-shade absolute inset-0 bg-espresso-deep/45" aria-hidden />
          {/* carved depth: a darker stone edge under the face of the screen */}
          <div className="hero-stone absolute inset-0" aria-hidden>
            <div className="jaali absolute inset-0 translate-x-[0.22vw] translate-y-[0.3vw] bg-[#a8977f]" style={{ maskImage: jaaliMask, WebkitMaskImage: jaaliMask }} />
            <div className="jaali absolute inset-0 bg-[#e6dccd]" style={{ maskImage: jaaliMask, WebkitMaskImage: jaaliMask }} />
          </div>
        </div>

        {/* the opening's edge: a soft shadow where the border meets the screen */}
        <div className="hero-frame pointer-events-none absolute inset-0" aria-hidden>
          <div className="arch-edge" />
        </div>

        {/* first screen */}
        <div className="hero-copy frame absolute inset-x-0 bottom-[7svh] lg:top-0 lg:bottom-0 lg:flex lg:items-center">
          <div className="lg:w-[50%]">
            <p className="label load-fade text-taupe" style={{ ["--d" as string]: "150ms" }}>
              Residential interiors · Across India
            </p>
            <h1 id="hero-title" className="mt-5 text-[clamp(3.1rem,1rem+5.6vw,7.25rem)] leading-[0.92] tracking-[-0.025em] lg:mt-7">
              <span className="mask load-rise" style={{ ["--i" as string]: 0 }}>
                <span>
                  Where <em>Stories</em>
                </span>
              </span>
              <span className="mask load-rise" style={{ ["--i" as string]: 1 }}>
                <span>Become Spaces.</span>
              </span>
            </h1>
            <p className="load-fade mt-6 max-w-[40ch] text-[1.0625rem] text-espresso/90 lg:mt-9 lg:text-[1.1875rem]" style={{ ["--d" as string]: "650ms" }}>
              {hero.text}
            </p>
            <div className="load-fade mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-10" style={{ ["--d" as string]: "800ms" }}>
              <Button href={hero.primary.href}>{hero.primary.label}</Button>
              <Link href={hero.secondary.href} className="u-link text-small font-medium">
                {hero.secondary.label}
              </Link>
            </div>
          </div>
        </div>

        {/* after the screen opens */}
        <div className="hero-after frame pointer-events-none absolute inset-x-0 bottom-[10svh] text-ivory">
          <p className="label text-ivory/80">Every home has a story</p>
          <p className="serif mt-5 max-w-[18ch] text-[clamp(2.2rem,1.2rem+3.4vw,4.75rem)] leading-[1.02]">
            Our purpose is to help yours take shape.
          </p>
        </div>

        <p className="hero-cue load-fade absolute right-[var(--m)] bottom-6 hidden text-small text-taupe lg:block" style={{ ["--d" as string]: "1200ms" }} aria-hidden>
          Scroll — the screen opens
        </p>
      </div>
    </section>
  );
}
