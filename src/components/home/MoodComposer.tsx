"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type CSSProperties } from "react";
import { images } from "@/content/images";
import type { Picture } from "@/content/site";
import { cn } from "@/lib/cn";

type Mood = {
  name: string;
  line: string;
  swatches: { name: string; hex: string }[];
  colors: Record<"wall" | "panel" | "niche" | "art" | "wood" | "metal" | "seat" | "floor" | "leaf", string>;
  materials: [Picture, Picture];
};

/** Illustrative palettes. A client's own palette is developed with them. */
const moods: Mood[] = [
  {
    name: "Sandstone & Brass",
    line: "Warm, carved and lamp-lit.",
    swatches: [
      { name: "Lime plaster", hex: "#EADFCF" },
      { name: "Sandstone", hex: "#B98B63" },
      { name: "Aged brass", hex: "#B08D57" },
      { name: "Madder red", hex: "#8E4A32" },
    ],
    colors: { wall: "#EADFCF", panel: "#DDCCB4", niche: "#B98B63", art: "#8E4A32", wood: "#5E4330", metal: "#B08D57", seat: "#9C7A5B", floor: "#CBB89D", leaf: "#6F7A55" },
    materials: [images.sandstone, images.brassBrushed],
  },
  {
    name: "Marble & Linen",
    line: "Pale, quiet and full of light.",
    swatches: [
      { name: "Linen", hex: "#F4F0E9" },
      { name: "Veined marble", hex: "#D8D1C5" },
      { name: "Oat", hex: "#E9E1D3" },
      { name: "Smoke", hex: "#6B5F53" },
    ],
    colors: { wall: "#F4F0E9", panel: "#E8E2D7", niche: "#D8D1C5", art: "#A7A08F", wood: "#6B5F53", metal: "#B9AE9E", seat: "#E3D9C8", floor: "#DDD6CA", leaf: "#7D8668" },
    materials: [images.marbleStatuarietto, images.linen],
  },
  {
    name: "Terrazzo & Walnut",
    line: "Grounded, crafted, a little playful.",
    swatches: [
      { name: "Terrazzo", hex: "#D3CABF" },
      { name: "Walnut", hex: "#6B4A33" },
      { name: "Terracotta", hex: "#C2754E" },
      { name: "Bone", hex: "#EFE7DC" },
    ],
    colors: { wall: "#EFE7DC", panel: "#D9CAB6", niche: "#6B4A33", art: "#C2754E", wood: "#4A3324", metal: "#A98A5B", seat: "#B5643F", floor: "#D3CABF", leaf: "#66704C" },
    materials: [images.terrazzo, images.walnutGrain],
  },
  {
    name: "Indigo & Lime",
    line: "Deep, cool and composed.",
    swatches: [
      { name: "Indigo", hex: "#34405A" },
      { name: "Lime wash", hex: "#EDE8DF" },
      { name: "Antique gold", hex: "#B8935A" },
      { name: "Cocoa", hex: "#6C5947" },
    ],
    colors: { wall: "#EDE8DF", panel: "#DAD4C8", niche: "#34405A", art: "#B8935A", wood: "#6C5947", metal: "#B48E57", seat: "#4C5B78", floor: "#CEC4B4", leaf: "#5E6B52" },
    materials: [images.indigoQuilt, images.travertineIvory],
  },
];

export function MoodComposer() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const mood = moods[active];
  const vars = Object.fromEntries(Object.entries(mood.colors).map(([k, v]) => [`--${k}`, v])) as CSSProperties;

  return (
    <section aria-labelledby="mood-title" className="frame py-28 md:py-44">
      <div className="grid-12 gap-y-14">
        <div className="col-span-12 self-start lg:sticky lg:top-28 lg:col-span-4">
          <p data-r className="label text-taupe">
            Material curation
          </p>
          <h2 id="mood-title" data-r className="mt-6 text-h2">
            Compose a Mood.
          </h2>
          <p data-r className="mt-6 max-w-[38ch] text-espresso/90">
            Every palette we develop begins with your story. Try a few of ours on this wall — then imagine one made only for your home.
          </p>

          <div data-r role="radiogroup" aria-label="Palettes" className="mt-10 border-t border-espresso/15">
            {moods.map((m, i) => {
              const on = i === active;
              return (
                <button
                  key={m.name}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setActive(i)}
                  className="group flex w-full items-center gap-5 border-b border-espresso/15 py-4 text-left"
                >
                  <span className="flex shrink-0 overflow-hidden rounded-full ring-1 ring-espresso/15">
                    {m.swatches.map((s) => (
                      <span key={s.hex} className="block h-7 w-4" style={{ background: s.hex }} />
                    ))}
                  </span>
                  <span className="flex-1">
                    <span className={cn("serif block text-[1.5rem] leading-tight transition-colors", on ? "text-espresso" : "text-espresso/45 group-hover:text-espresso/80")}>
                      {m.name}
                    </span>
                  </span>
                  <span className={cn("block size-2 rounded-full bg-espresso transition-transform duration-500", on ? "scale-100" : "scale-0")} aria-hidden />
                </button>
              );
            })}
          </div>
          <p className="mt-6 text-small text-taupe">Illustrative palettes. Yours is developed with you, during the design process.</p>
        </div>

        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <div className="grid grid-cols-6 gap-[var(--g)]">
            {/* the wall */}
            <figure data-r className="col-span-6 bg-white p-[5%]">
              <MoodWall style={vars} />
              <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2 text-small">
                <span className="serif text-[1.25rem] italic">{mood.line}</span>
                <span className="text-taupe">Elevation A · Living</span>
              </figcaption>
            </figure>

            {/* materials */}
            {mood.materials.map((pic, i) => (
              <div key={i} className={cn("relative overflow-hidden bg-stone/40", i === 0 ? "col-span-3 aspect-[4/5]" : "col-span-3 aspect-[4/5] sm:col-span-2 sm:aspect-[3/4] sm:self-end")}>
                <AnimatePresence initial={false}>
                  <motion.div
                    key={pic.src}
                    className="photo-grade absolute inset-0"
                    initial={{ clipPath: reduce ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)" }}
                    animate={{ clipPath: "inset(0% 0 0 0)" }}
                    exit={{ opacity: reduce ? 0 : 1 }}
                    transition={{ duration: reduce ? 0 : 1, ease: [0.76, 0, 0.24, 1], delay: i * 0.08 }}
                  >
                    <Image src={pic.src} alt={pic.alt} fill sizes="(min-width: 1024px) 26vw, 50vw" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
              </div>
            ))}
            <ul className="col-span-6 grid grid-cols-2 gap-x-[var(--g)] gap-y-3 self-end sm:col-span-1 sm:grid-cols-1" aria-label={`${mood.name} palette`}>
              {mood.swatches.map((s) => (
                <li key={s.name} className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-1.5">
                  <span className="block size-9 shrink-0 ring-1 ring-espresso/10 transition-colors duration-700 sm:h-10 sm:w-full" style={{ background: s.hex }} />
                  <span className="text-small leading-tight">{s.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * A living-room elevation, drawn as a designer's coloured elevation: a fluted
 * timber panel, an arched niche with a framed work, a low fluted sideboard and
 * a lounge chair under an arc lamp. Every surface takes its colour from the
 * chosen palette; light falls from the left.
 */
function MoodWall({ style }: { style: CSSProperties }) {
  const f = (v: string) => ({ fill: `var(--${v})` });
  const niche = "M232 372 V180 A88 88 0 0 1 408 180 V372 Z";
  return (
    <svg viewBox="0 0 640 430" className="mood-wall block w-full" style={style} role="img" aria-label="A living-room wall coloured in the chosen palette">
      <defs>
        <pattern id="mw-flutes" width="9" height="10" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="2" height="10" fill="rgb(255 255 255 / 0.16)" />
          <rect x="6.5" y="0" width="2.5" height="10" fill="rgb(30 20 12 / 0.2)" />
        </pattern>
        <linearGradient id="mw-wash" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#2a1d12" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="mw-niche" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2a1d12" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="#2a1d12" stopOpacity="0.06" />
          <stop offset="1" stopColor="#2a1d12" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="mw-round" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#2a1d12" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id="mw-glow">
          <stop offset="0" stopColor="#fff6e2" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff6e2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mw-pool">
          <stop offset="0" stopColor="#2a1d12" stopOpacity="0.3" />
          <stop offset="1" stopColor="#2a1d12" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* the room: wall, cornice, skirting, floor */}
      <rect x="20" y="30" width="600" height="352" style={f("wall")} />
      <rect x="20" y="30" width="600" height="15" style={f("panel")} />
      <path d="M20 41 H620 M20 45 H620" className="mw-ln mw-fine" />
      <rect x="20" y="382" width="600" height="34" style={f("floor")} />
      <rect x="20" y="382" width="600" height="7" className="mw-shade" />

      {/* fluted timber panel, full height */}
      <rect x="20" y="45" width="118" height="327" style={f("wood")} />
      <rect x="20" y="45" width="118" height="327" fill="url(#mw-flutes)" />
      <rect x="138" y="45" width="7" height="327" className="mw-shade" />

      {/* the arched niche */}
      <path d={niche} style={f("niche")} />
      <path d={niche} fill="url(#mw-niche)" />
      <path d="M232 372 V180 A88 88 0 0 1 408 180 V372" className="mw-ln" />

      {/* a framed work in the niche: a low sun over a horizon */}
      <rect x="270" y="138" width="100" height="126" className="mw-shade" transform="translate(3 4)" />
      <rect x="266" y="134" width="108" height="130" style={f("metal")} />
      <rect x="271" y="139" width="98" height="120" fill="#f6f1e8" />
      <rect x="279" y="147" width="82" height="104" style={f("art")} />
      <circle cx="320" cy="196" r="21" style={f("wall")} />
      <rect x="279" y="214" width="82" height="37" style={f("niche")} />
      <path d="M279 214 H361" className="mw-ln mw-fine mw-light" />

      {/* a wall light, left of the niche */}
      <circle cx="184" cy="142" r="44" fill="url(#mw-glow)" />
      <rect x="180" y="150" width="8" height="24" rx="2" style={f("metal")} />
      <circle cx="184" cy="142" r="10" fill="#f8f2e6" />
      <circle cx="184" cy="142" r="10" className="mw-ln mw-fine" />

      {/* soft daylight across the wall */}
      <rect x="20" y="30" width="600" height="352" fill="url(#mw-wash)" pointerEvents="none" />

      {/* skirting */}
      <rect x="20" y="372" width="600" height="10" style={f("panel")} />
      <path d="M20 372 H620" className="mw-ln mw-fine" />

      {/* arc floor lamp over the chair */}
      <ellipse cx="548" cy="196" rx="54" ry="40" fill="url(#mw-glow)" />
      <path d="M470 380 V170 C470 112 520 98 548 130" className="mw-ln mw-metal" />
      <path d="M528 154 Q528 131 548 129 Q568 131 568 154 Z" style={f("metal")} />
      <path d="M528 154 Q528 131 548 129 Q568 131 568 154 Z" fill="url(#mw-round)" />
      <ellipse cx="470" cy="380" rx="13" ry="3.5" style={f("metal")} />

      {/* low fluted sideboard */}
      <ellipse cx="320" cy="384" rx="150" ry="6" fill="url(#mw-pool)" />
      <rect x="196" y="300" width="248" height="58" rx="2" style={f("wood")} />
      <rect x="202" y="307" width="236" height="45" fill="url(#mw-flutes)" />
      <path d="M202 307 H438 V352 H202 Z M320 307 V352" className="mw-ln mw-fine" />
      <path d="M197 300.5 H443" className="mw-ln mw-fine mw-light" />
      <path d="M206 358 V372 M434 358 V372" className="mw-ln mw-leg" />

      {/* on the sideboard: a vase with branches, books and a bowl, a table lamp */}
      <path d="M229 257 C211 236 209 214 214 196 M229 257 C233 228 245 210 262 202 M229 257 C226 236 228 214 236 190" className="mw-ln mw-branch" />
      <g style={f("leaf")}>
        <ellipse cx="214" cy="200" rx="3" ry="6" transform="rotate(-20 214 200)" />
        <ellipse cx="222" cy="222" rx="2.6" ry="5" transform="rotate(-40 222 222)" />
        <ellipse cx="248" cy="210" rx="3" ry="6" transform="rotate(50 248 210)" />
        <ellipse cx="261" cy="203" rx="2.6" ry="5" transform="rotate(70 261 203)" />
        <ellipse cx="236" cy="193" rx="2.6" ry="5.5" transform="rotate(15 236 193)" />
      </g>
      <path d="M218 300 C212 288 214 272 223 266 C220 262 222 257 226 256 H232 C236 257 238 262 235 266 C244 272 246 288 240 300 Z" style={f("panel")} />
      <path d="M218 300 C212 288 214 272 223 266 C220 262 222 257 226 256 H232 C236 257 238 262 235 266 C244 272 246 288 240 300 Z" fill="url(#mw-round)" />
      <rect x="296" y="290" width="54" height="10" style={f("art")} />
      <rect x="300" y="282" width="46" height="8" style={f("panel")} />
      <path d="M308 282 Q323 268 338 282 Z" style={f("metal")} />
      <ellipse cx="404" cy="246" rx="30" ry="22" fill="url(#mw-glow)" />
      <rect x="402" y="262" width="4" height="36" style={f("metal")} />
      <ellipse cx="404" cy="299" rx="12" ry="2.5" style={f("metal")} />
      <path d="M384 264 Q384 241 404 239 Q424 241 424 264 Z" style={f("metal")} />
      <path d="M384 264 Q384 241 404 239 Q424 241 424 264 Z" fill="url(#mw-round)" />

      {/* lounge chair */}
      <ellipse cx="545" cy="384" rx="70" ry="5" fill="url(#mw-pool)" />
      <path d="M498 332 V292 C498 268 520 256 545 256 C570 256 592 268 592 292 V332 Z" style={f("seat")} />
      <rect x="486" y="300" width="22" height="58" rx="11" style={f("seat")} />
      <rect x="582" y="300" width="22" height="58" rx="11" style={f("seat")} />
      <rect x="504" y="324" width="82" height="28" rx="8" style={f("seat")} />
      <path d="M498 332 V292 C498 268 520 256 545 256 C570 256 592 268 592 292 V332 Z M486 311 A11 11 0 0 1 508 311 V347 A11 11 0 0 1 486 347 Z M582 311 A11 11 0 0 1 604 311 V347 A11 11 0 0 1 582 347 Z" fill="url(#mw-round)" />
      <path d="M504 336 H586" className="mw-ln mw-fine mw-light" />
      <path d="M498 358 L494 381 M592 358 L596 381" className="mw-ln mw-leg" />
    </svg>
  );
}
