"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { home } from "@/content/home";
import type { Picture } from "@/content/site";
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
 * Below desktop the arch is fitted to the space left above the opening copy, so
 * the two never overlap however short the screen is. On phones it always spans the
 * full text measure, lined up with the page margins and the copy beneath.
 * On tablets it keeps the slimmer proportions of an arch. Returns the starting clip, in px.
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
  // down to just above the heading: the eyebrow line is set over the foot of the window itself
  const h = Math.max(120, copy.offsetTop - 22 - top);
  const phone = W < 640;
  const margin = parseFloat(getComputedStyle(copy).paddingLeft) || 20;
  // phones: always the full measure, the same width the page first paints, so it never shrinks
  // after load; tablets keep the slimmer proportions of an arch
  const w = phone ? W - 2 * margin : Math.min(W * 0.9, h * 0.86);
  const side = (W - w) / 2;
  const bottom = H - top - h;
  // the crown is a half circle; only on an extremely short screen does it flatten to fit
  const r = Math.min(w / 2, h);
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
 * The same fit, run inline the moment the hero's markup has arrived, before the page first paints
 * and long before the scripts load. It leaves its numbers on <html> as --hero-*, which the
 * stylesheet's arch prefers over its own estimate, so the arch rises in at its final size instead of
 * correcting itself once the page has loaded. Keep in step with fitPhoneArch above.
 */
const PRE_FIT = `(function(){try{
var s=document.currentScript,hero=s&&s.closest(".hero");if(!hero||matchMedia("(min-width: 1024px)").matches)return;
var copy=hero.querySelector(".hero-copy"),stage=copy&&copy.offsetParent;if(!stage)return;
var H=stage.clientHeight,W=stage.clientWidth,top=Math.max(92,H*0.11),h=Math.max(120,copy.offsetTop-22-top);
var m=parseFloat(getComputedStyle(copy).paddingLeft)||20,w=W<640?W-2*m:Math.min(W*0.9,h*0.86);
var side=(W-w)/2,bottom=H-top-h,r=Math.min(w/2,h),d=document.documentElement.style,px=function(v){return v+"px"};
var round=" round "+px(r)+" "+px(r)+" 0px 0px)";
d.setProperty("--hero-t",px(top));d.setProperty("--hero-side",px(side));d.setProperty("--hero-bt",px(bottom));d.setProperty("--hero-rad",px(r));
d.setProperty("--hero-clip","inset("+px(top)+" "+px(side)+" "+px(bottom)+" "+px(side)+round);
d.setProperty("--hero-clip-hidden","inset("+px(H-bottom)+" "+px(side)+" "+px(bottom)+" "+px(side)+round);
}catch(e){}})()`;

/**
 * The signature scene. A carved stone screen stands in an arch; the room is
 * seen only through its jaali. As the visitor scrolls, the arch widens to the
 * whole screen and the lattice opens until they are standing in the room:
 * where stories become spaces.
 */
export function Hero({ picture: room }: { picture: Picture }) {
  const root = useRef<HTMLElement>(null);
  const { hero } = home;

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
            .fromTo(q(".hero-copy, .hero-cue, .hero-eyebrow"), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -90, duration: 0.45 }, 0)
            .fromTo(q(".hero-scrim"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3 }, 0)
            .fromTo(q(".hero-stone"), { "--s": tile }, { "--s": tile * 3.2, duration: 1, ease: "power1.in" }, 0)
            .to(q(".hero-stone"), { "--s": 520, duration: 1, ease: "power3.in" }, 1)
            .to(q(".hero-stone"), { autoAlpha: 0, duration: 0.25 }, 1.75)
            .fromTo(q(".hero-room"), { scale: 1.28 }, { scale: 1, duration: 2 }, 0)
            .fromTo(q(".hero-shade"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 1.6)
            .fromTo(q(".hero-after > *"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08 }, 1.7)
            .to({}, { duration: 0.35 });

          // The arch's border (plaster frame and edge shadow) is a state, not part of the scrub: it
          // leaves the moment the room starts to open and returns only once the arch has fully closed
          // again. It follows the timeline's own (smoothed) progress, i.e. what is on screen, so it
          // never lags behind or creeps in with the scroll.
          const border = q(".hero-surround, .hero-frame");
          let shown = true;
          const sync = () => {
            // 3% of the scene: the arch's clip eases in, so it has moved about a pixel at most, and the
            // smoothed scroll reaches it without waiting out its last, invisible settling
            const open = tl.progress() > 0.03;
            if (open === !shown) return;
            shown = !open;
            gsap.to(border, {
              autoAlpha: shown ? 1 : 0,
              duration: shown ? 0.35 : 0.22,
              ease: shown ? "power2.out" : "power1.out",
              overwrite: true,
            });
          };
          tl.eventCallback("onUpdate", sync);
          sync();

          return () => gsap.set(border, { clearProps: "opacity,visibility" });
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
            {/* the picture is 16:9 and covers the screen, so on tall screens it is drawn wider than they are */}
            <Image src={room.src} alt={room.alt} fill preload fetchPriority="high" sizes="(max-aspect-ratio: 16/9) 178vh, 100vw" quality={85} className="object-cover" style={{ objectPosition: room.focus }} />
          </div>
          <div className="hero-shade absolute inset-0 bg-[linear-gradient(to_top,rgb(58_47_38/0.72),rgb(58_47_38/0.42)_55%,rgb(58_47_38/0.35))]" aria-hidden />
          {/* carved depth: a darker stone edge under the face of the screen */}
          <div className="hero-stone absolute inset-0" aria-hidden>
            <div className="jaali absolute inset-0 translate-x-[0.22vw] translate-y-[0.3vw] bg-[#a8977f]" style={{ maskImage: jaaliMask, WebkitMaskImage: jaaliMask }} />
            <div className="jaali absolute inset-0 bg-[#e6dccd]" style={{ maskImage: jaaliMask, WebkitMaskImage: jaaliMask }} />
          </div>
          {/* phones and tablets: a soft shade at the foot of the window, under the eyebrow line */}
          <div
            className="hero-scrim absolute inset-x-0 h-32 bg-gradient-to-t from-espresso-deep/75 via-espresso-deep/35 to-transparent lg:hidden"
            style={{ bottom: "var(--bt)" }}
            aria-hidden
          />
        </div>

        {/* the opening's edge: a soft shadow where the border meets the screen */}
        <div className="hero-frame pointer-events-none absolute inset-0" aria-hidden>
          <div className="arch-edge" />
        </div>

        {/* phones and tablets: the line that places the atelier is set over the foot of the window */}
        <p
          className="hero-eyebrow label load-fade frame absolute inset-x-0 bottom-[calc(var(--bt)+18px)] text-center text-ivory lg:hidden"
          style={{ ["--d" as string]: "150ms" }}
        >
          Residential interiors · Across India
        </p>

        {/* first screen */}
        <div className="hero-copy frame absolute inset-x-0 bottom-[7svh] lg:top-0 lg:bottom-0 lg:flex lg:items-center">
          <div className="lg:w-[50%]">
            <p className="label load-fade hidden text-taupe lg:block" style={{ ["--d" as string]: "150ms" }}>
              Residential interiors · Across India
            </p>
            <h1 id="hero-title" className="text-[clamp(3.1rem,1rem+5.6vw,7.25rem)] leading-[0.92] tracking-[-0.025em] lg:mt-3 lg:text-[clamp(3.5rem,6.2vw,7.25rem)]">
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
            <div className="load-fade mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-10" style={{ ["--d" as string]: "800ms" }}>
              {/* phones: the primary action takes the full measure */}
              <Button href={hero.primary.href} className="w-full sm:w-auto">
                {hero.primary.label}
              </Button>
              {/* touch: an underlined link with the site's arrow; desktop: the line draws in on hover */}
              <Link href={hero.secondary.href} className="group text-link u-link inline-flex items-center gap-2.5 text-small font-medium lg:no-underline">
                {hero.secondary.label}
                <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1 lg:hidden">
                  <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </Link>
              {/* phones and tablets: the scroll cue, set opposite the link (desktop has its own, below) */}
              <p className="hero-cue-touch ml-auto flex items-center gap-3 text-small text-taupe lg:hidden" aria-hidden>
                Scroll
                <span className="relative block h-7 w-px overflow-hidden bg-espresso/20">
                  <span className="scroll-drop absolute inset-x-0 top-0 block h-3 bg-espresso" />
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* fit the arch before the first paint (see PRE_FIT) */}
        <script dangerouslySetInnerHTML={{ __html: PRE_FIT }} />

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
