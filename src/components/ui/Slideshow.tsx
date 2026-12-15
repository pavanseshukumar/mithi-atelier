"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Lightbox, type GalleryItem } from "@/components/ui/Lightbox";
import { cn } from "@/lib/cn";

/** How long each picture stays while playing. */
const STAY = 2500;

const num = (i: number) => String(i + 1).padStart(2, "0");
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The pane takes the shape most of the pictures have (their median), within what sits well on a page. */
function paneRatio(items: GalleryItem[]) {
  const all = items.map((p) => p.width / p.height).sort((a, b) => a - b);
  return Math.min(Math.max(all[Math.floor(all.length / 2)] || 1.6, 0.75), 2);
}

/**
 * One picture at a time, always whole: a picture of another shape than the pane gets a margin, never
 * a crop. It plays by itself once in view, round and round, until paused; it waits while the mouse
 * rests on the picture, while it is out of view or open full screen, and does not start by itself
 * with reduced motion. Also moved with the buttons, or by swiping.
 */
export function Slideshow({ items, label }: { items: GalleryItem[]; label: string }) {
  const n = items.length;
  const [at, setAt] = useState<{ i: number; from: number | null; dir: 1 | -1 }>({ i: 0, from: null, dir: 1 });
  const [playing, setPlaying] = useState<boolean | null>(null); // null until first seen
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLLIElement | null)[]>([]);
  const bar = useRef<HTMLSpanElement>(null);
  const timer = useRef<Animation | null>(null);
  const down = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  const go = useCallback((dir: 1 | -1) => setAt((s) => ({ i: (s.i + dir + n) % n, from: s.i, dir })), [n]);
  const close = useCallback(() => setOpen(false), []);

  const several = n > 1;
  const play = several && playing === true;
  const held = !inView || hover || open;

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting) setPlaying((p) => p ?? !reduced());
      },
      { threshold: 0.4 },
    );
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  // the old picture leaves on one side as the new one follows from the other
  useLayoutEffect(() => {
    if (at.from === null || at.from === at.i || reduced()) return;
    const move = (el: HTMLElement | null, a: number, b: number) =>
      el?.animate(
        [a, b].map((x) => ({ transform: `translateX(${x}%)`, visibility: "visible" })),
        { duration: 900, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    const runs = [move(slides.current[at.from], 0, -100 * at.dir), move(slides.current[at.i], 100 * at.dir, 0)];
    return () => runs.forEach((r) => r?.cancel());
  }, [at]);

  // the hairline that fills under the picture is also the clock
  useEffect(() => {
    if (!play) return;
    const t = bar.current!.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: STAY, fill: "forwards" });
    t.onfinish = () => go(1);
    timer.current = t;
    return () => {
      t.onfinish = null;
      t.cancel();
      timer.current = null;
    };
  }, [at, play, go]);

  useEffect(() => {
    if (held) timer.current?.pause();
    else timer.current?.play();
  }, [held, at, play]);

  if (!n) return null;

  const onDown = (e: PointerEvent) => {
    swiped.current = false;
    down.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: PointerEvent) => {
    const from = down.current;
    down.current = null;
    if (!from || !several) return;
    const dx = e.clientX - from.x;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(e.clientY - from.y)) return;
    swiped.current = true; // so the click that follows does not open the picture
    go(dx < 0 ? 1 : -1);
  };

  /** Only the picture shown and its neighbours are loaded. */
  const near = (i: number) => [0, 1, n - 1].includes((i - at.i + n) % n) || i === at.from;
  const item = items[at.i];

  return (
    <div ref={root} role="group" aria-roledescription="carousel" aria-label={label}>
      <ul
        data-r
        data-enlarge
        className="relative max-h-[80svh] w-full touch-pan-y overflow-hidden bg-stone/40 select-none"
        style={{ aspectRatio: paneRatio(items) }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (down.current = null)}
      >
        {items.map((it, i) => (
          <li
            key={it.src + i}
            ref={(el) => {
              slides.current[i] = el;
            }}
            className={cn("absolute inset-0", i !== at.i && "invisible")}
            aria-hidden={i !== at.i}
          >
            <button
              type="button"
              onClick={() => !swiped.current && setOpen(true)}
              className="absolute inset-0 size-full focus-visible:-outline-offset-4"
              aria-label={`View full screen: ${it.alt}`}
            >
              {near(i) && <Image src={it.src} alt={it.alt} fill sizes="100vw" draggable={false} className="object-contain" />}
            </button>
          </li>
        ))}
      </ul>

      {several && (
        <div className="mt-5 flex gap-1.5" aria-hidden>
          {items.map((it, i) => (
            <span key={it.src + i} className="relative h-0.5 flex-1 overflow-hidden bg-espresso/15">
              {i <= at.i && <span ref={i === at.i ? bar : undefined} className="absolute inset-0 origin-left bg-espresso" />}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 sm:flex-nowrap">
        {several && (
          <p className="shrink-0 text-small tabular-nums">
            {num(at.i)}
            <span className="text-taupe"> / {num(n - 1)}</span>
          </p>
        )}
        {/* on phones the caption has a line of its own, under the buttons */}
        <p className="text-small text-taupe max-sm:order-last max-sm:w-full sm:min-w-0 sm:flex-1" aria-live={play ? "off" : "polite"}>
          {item.caption}
        </p>
        {several && (
          <div className="flex shrink-0 gap-2">
            <RoundButton label="Previous picture" onClick={() => go(-1)}>
              <Arrow className="rotate-180" />
            </RoundButton>
            <RoundButton label={play ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!play)} solid>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
                {play ? <path d="M2 1h2.5v10H2zM7.5 1H10v10H7.5z" /> : <path d="M2.5 0.8 11 6l-8.5 5.2z" />}
              </svg>
            </RoundButton>
            <RoundButton label="Next picture" onClick={() => go(1)}>
              <Arrow />
            </RoundButton>
          </div>
        )}
      </div>

      <Lightbox items={items} label={label} index={open ? at.i : null} onStep={go} onClose={close} />
    </div>
  );
}

function RoundButton({ label, onClick, solid, children }: { label: string; onClick: () => void; solid?: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "grid size-11 place-items-center rounded-full border transition-colors duration-300",
        solid ? "border-espresso bg-espresso text-ivory hover:bg-taupe" : "border-espresso/35 text-espresso hover:bg-espresso hover:text-ivory",
      )}
    >
      {children}
    </button>
  );
}

function Arrow({ className }: { className?: string }) {
  return (
    <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden className={className}>
      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
