import Image from "next/image";
import { about } from "@/content/about";
import type { Picture } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * A print of Visakhapatnam, where the founder's story begins. The owner adds the picture in the
 * dashboard; until then a drawing of the place stands in, never a stock photograph that could be
 * taken for her own.
 */
export function JourneyPrint({ picture }: { picture: Picture | null }) {
  return (
    <div data-r className="relative mx-auto w-[min(92%,28rem)]">
      {/* the white border is deeper at the foot, as on an instant print */}
      <div className="-rotate-[1.5deg] bg-white p-1.5 pb-14 shadow-[0_10px_30px_-12px_rgb(58_47_38/0.35)] ring-1 ring-espresso/10 sm:p-2 sm:pb-[3.8rem]">
        <div className={cn("relative overflow-hidden", picture ? "bg-stone/40" : "paper-grid bg-ivory")} style={{ aspectRatio: about.story.print.ratio }}>
          {picture ? (
            <Image src={picture.src} alt={picture.alt} fill sizes="(min-width: 500px) 448px, 92vw" className="object-cover" style={{ objectPosition: picture.focus }} />
          ) : (
            <SeaDrawing />
          )}
        </div>
      </div>
      <PushPin />
    </div>
  );
}

/**
 * A glossy plastic push pin pressed straight in, seen almost head-on as on a wall at eye level: the
 * round cap faces the viewer and hides most of the waist and collar behind it. The collar is at 0,0.
 */
function PushPin() {
  return (
    <svg viewBox="0 0 10 10" className="absolute top-4 left-1/2 size-[14px] overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="pin-body" x1="0" x2="1">
          <stop offset="0" stopColor="#c9705a" />
          <stop offset="0.3" stopColor="#b85a45" />
          <stop offset="0.8" stopColor="#7d3527" />
          <stop offset="1" stopColor="#954333" />
        </linearGradient>
        <radialGradient id="pin-cap" cx="0.38" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#dc8a74" />
          <stop offset="0.5" stopColor="#c0604a" />
          <stop offset="1" stopColor="#984433" />
        </radialGradient>
        <filter id="pin-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1" />
        </filter>
        <filter id="pin-gloss" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="0.35" />
        </filter>
      </defs>
      {/* light from the upper left: the cap stands off the print, so its shadow falls clear of it and softer */}
      <g fill="#3a2f26" filter="url(#pin-blur)">
        <path d="M-5 3 L3 -5 L11 1 L5 9 Z" opacity="0.2" />
        <ellipse cx="6" cy="4.5" rx="7.4" ry="7" opacity="0.3" />
      </g>
      <ellipse cx="0.7" cy="0.9" rx="6.6" ry="6.2" fill="#3a2f26" opacity="0.5" filter="url(#pin-gloss)" />
      {/* collar, flat against the print */}
      <ellipse rx="6.3" ry="5.9" fill="#6f2e21" />
      <ellipse cy="-0.8" rx="6.3" ry="5.9" fill="url(#pin-body)" />
      {/* waist */}
      <path d="M-4 -0.6 C-3.6 -3 -3.8 -4 -4 -6 H4.6 C4.4 -4 4.2 -3 4.2 -0.6 C3.4 2.4 -3.2 2.4 -4 -0.6 Z" fill="#7d3527" opacity="0.75" />
      {/* cap: its rim, then its face */}
      <ellipse cx="0.4" cy="-5" rx="8" ry="7.5" fill="#7d3527" />
      <ellipse cx="0.5" cy="-6.4" rx="8" ry="7.5" fill="url(#pin-cap)" />
      <ellipse cx="0.5" cy="-6.4" rx="7.6" ry="7.1" fill="none" stroke="#f3c0b1" strokeWidth="0.35" opacity="0.5" />
      {/* the window, caught in the plastic */}
      <ellipse cx="-2.4" cy="-9.4" rx="2.5" ry="1.5" transform="rotate(-38 -2.4 -9.4)" fill="#fff" opacity="0.8" filter="url(#pin-gloss)" />
    </svg>
  );
}

/** The sun over the bay, and the headland. */
function SeaDrawing() {
  return (
    <svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" className="drawing absolute inset-0 size-full text-espresso [&_.ln-dim]:[stroke-width:0.5] [&_.ln]:[stroke-width:0.75]" aria-hidden data-draw>
      <circle className="ln" cx="72" cy="42" r="11" />
      <path className="ln" d="M0 62 H120" />
      <path className="ln" d="M0 48 C12 44 20 46 28 52 S42 60 50 62" />
      <path className="ln ln-dim" d="M58 68 H88 M64 73 H82 M68 78 H77" />
      <path className="ln" d="M0 88 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" />
      <path className="ln ln-dim" d="M0 98 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" />
    </svg>
  );
}
