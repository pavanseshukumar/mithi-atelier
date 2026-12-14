import Image from "next/image";
import type { ReactNode } from "react";
import { about } from "@/content/about";
import type { Picture } from "@/content/site";
import { cn } from "@/lib/cn";

type Place = (typeof about.story.journey)[number]["id"];

type Print = { id: Place; lie: string };

/** Two columns of prints, left and right, each print a little askew. They overlap at the sides only, so every caption shows. */
const COLUMNS: { className: string; prints: Print[] }[] = [
  {
    className: "w-[54%]",
    prints: [
      { id: "journey-visakhapatnam", lie: "-rotate-[1.5deg]" },
      { id: "journey-fjords", lie: "ml-[8%] w-[84%] rotate-[1.5deg]" },
    ],
  },
  {
    className: "relative -ml-[2%] w-[48%] pt-[5%]",
    prints: [
      { id: "journey-bengaluru", lie: "ml-[10%] w-[88%] rotate-[2deg]" },
      { id: "journey-india", lie: "-rotate-[1deg]" },
      { id: "journey-cities", lie: "ml-[4%] w-[94%] rotate-[1.5deg]" },
    ],
  },
];

/**
 * The founder's journey as a collage of prints, from the sea at Visakhapatnam to the cities of
 * Europe. Each is a picture the owner adds in the dashboard; until then a drawing of the place
 * stands in, never a stock photograph that could be taken for her own.
 */
export function JourneyCollage({ pictures }: { pictures: Record<string, Picture | null> }) {
  return (
    <div role="group" aria-label="Places in the founder’s journey" className="flex items-start">
      {COLUMNS.map((c) => (
        <div key={c.className} className={cn("space-y-3 sm:space-y-4", c.className)}>
          {c.prints.map(({ id, lie }) => {
            const j = about.story.journey.find((p) => p.id === id)!;
            const pic = pictures[id];
            return (
              <div key={id} data-r>
                <figure className={cn("bg-white p-1.5 shadow-[0_10px_30px_-12px_rgb(58_47_38/0.35)] ring-1 ring-espresso/10 sm:p-2", lie)}>
                  <div className={cn("relative overflow-hidden", pic ? "photo-grade bg-stone/40" : "paper-grid bg-ivory")} style={{ aspectRatio: j.ratio }}>
                    {pic ? (
                      <Image src={pic.src} alt={pic.alt} fill sizes="(min-width: 640px) 300px, 50vw" className="object-cover" style={{ objectPosition: pic.focus }} />
                    ) : (
                      <Drawing place={id} />
                    )}
                  </div>
                  <figcaption className="px-1 pt-2 pb-1">
                    <span className="serif block text-[0.95rem] leading-tight sm:text-[1.1rem]">{j.place}</span>
                    <span className="mt-0.5 block text-[0.75rem] leading-snug text-taupe">{j.note}</span>
                  </figcaption>
                </figure>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function Drawing({ place }: { place: Place }) {
  return (
    <svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" className="drawing absolute inset-0 size-full text-espresso" aria-hidden data-draw>
      {DRAWINGS[place]}
    </svg>
  );
}

const DRAWINGS: Record<Place, ReactNode> = {
  // the sun over the bay, and the headland
  "journey-visakhapatnam": (
    <>
      <circle className="ln" cx="72" cy="42" r="11" />
      <path className="ln" d="M0 62 H120" />
      <path className="ln" d="M0 48 C12 44 20 46 28 52 S42 60 50 62" />
      <path className="ln ln-dim" d="M58 68 H88 M64 73 H82 M68 78 H77" />
      <path className="ln" d="M0 88 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" />
      <path className="ln ln-dim" d="M0 98 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" />
      <path className="ln ln-dim" d="M0 108 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" />
    </>
  ),
  // the garden city: towers behind trees
  "journey-bengaluru": (
    <>
      <path className="ln" d="M0 98 H120" />
      <path className="ln" d="M38 98 V34 H60 V98 M60 98 V50 H80 V98 M80 64 H96 V98" />
      <path className="ln ln-dim" d="M38 46 H60 M38 58 H60 M38 70 H60 M38 82 H60 M49 34 V98 M60 62 H80 M60 74 H80 M60 86 H80 M80 76 H96 M80 87 H96" />
      <path className="ln" d="M23 98 V78 M23 86 L29 80" />
      <circle className="ln" cx="23" cy="66" r="13" />
      <path className="ln" d="M104 98 V86" />
      <circle className="ln" cx="104" cy="78" r="9" />
    </>
  ),
  // the Ghats behind, the dunes in front
  "journey-india": (
    <>
      <circle className="ln" cx="88" cy="36" r="9" />
      <path className="ln ln-dim" d="M0 58 C14 40 24 40 36 54 C46 38 60 38 72 56 C86 46 102 48 120 60" />
      <path className="ln" d="M0 82 C24 62 44 62 62 76 S100 90 120 72" />
      <path className="ln" d="M62 76 C54 84 50 92 52 104" />
      <path className="ln" d="M0 98 C20 90 36 92 52 104" />
      <path className="ln ln-dim" d="M70 88 C84 96 102 96 120 88 M66 97 C84 106 104 105 120 98" />
    </>
  ),
  // peaks either side of still water
  "journey-fjords": (
    <>
      <path className="ln" d="M0 48 L20 26 L34 44 L42 36 L62 76" />
      <path className="ln" d="M54 60 L80 22 L98 46 L106 38 L120 54" />
      <path className="ln ln-dim" d="M13 34 L19 39 L23 33 L27 36 M73 33 L79 38 L83 32 L88 34" />
      <path className="ln" d="M0 76 H120" />
      <path className="ln ln-dim" d="M14 84 H52 M66 84 H108 M28 92 H78 M44 100 H96" />
    </>
  ),
  // a dome, an arcade and a tower
  "journey-cities": (
    <>
      <path className="ln" d="M0 94 H120" />
      <path className="ln" d="M12 94 V62 H50 V94 M16 62 C16 40 46 40 46 62 M31 45 V34" />
      <path className="ln ln-dim" d="M31 45 V62 M24 62 C24 52 27 47 31 45 C35 47 38 52 38 62" />
      <path className="ln" d="M22 94 V80 a4 4 0 0 1 8 0 V94 M33 94 V80 a4 4 0 0 1 8 0 V94" />
      <path className="ln" d="M50 70 H84 V94 M55 94 V84 a4 4 0 0 1 8 0 V94 M70 94 V84 a4 4 0 0 1 8 0 V94" />
      <path className="ln" d="M84 94 V42 H102 V94 M84 42 L93 26 L102 42" />
      <circle className="ln ln-dim" cx="93" cy="52" r="5" />
    </>
  ),
};
