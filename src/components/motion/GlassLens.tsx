"use client";

import { useEffect, useRef } from "react";

/** Width of the lens, and how much it enlarges what is under it. */
const SIZE = 92;
const ZOOM = 1.45;

/**
 * Where each point of the lens looks: red moves it across, green moves it down. Both run from full
 * to none, so every point looks towards the centre and the picture under the glass comes out larger.
 */
const bend = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" color-interpolation="sRGB"><defs><linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#0f0"/><stop offset="1" stop-color="#000"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#x)"/><rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/></svg>`,
)}`;

/**
 * Over anything marked data-enlarge (pictures that open full screen), the pointer becomes a
 * magnifying glass of clear, liquid glass with a handle tinted espresso. Mouse only: the system's
 * zoom pointer stays until this one is ready, and there is none on touch screens. Chromium really
 * enlarges the picture under it; other browsers show clear, brightened glass.
 */
export function GlassLens() {
  const lens = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = lens.current!;
    const root = document.documentElement;
    let at: { x: number; y: number } | null = null;

    const show = (target: Element | null) => {
      const on = !!target?.closest("[data-enlarge]");
      el.toggleAttribute("data-on", on);
      root.classList.toggle("has-lens", on);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      at = { x: e.clientX, y: e.clientY };
      el.style.translate = `${e.clientX - SIZE / 2}px ${e.clientY - SIZE / 2}px`;
      show(e.target as Element | null);
    };
    // the page can move under a resting mouse
    const scroll = () => at && show(document.elementFromPoint(at.x, at.y));
    const leave = () => {
      at = null;
      show(null);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      root.removeEventListener("pointerleave", leave);
      root.classList.remove("has-lens");
    };
  }, []);

  return (
    <div ref={lens} aria-hidden className="glass-lens" style={{ width: SIZE, height: SIZE }}>
      <svg className="absolute size-0">
        <filter id="lens-bend" x="0" y="0" width={SIZE} height={SIZE} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feImage href={bend} x="0" y="0" width={SIZE} height={SIZE} preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale={SIZE * (1 - 1 / ZOOM)} xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.45" />
        </filter>
      </svg>
      <span className="glass-lens-handle" />
      <span className="glass-lens-glass" />
    </div>
  );
}
