import Image from "next/image";
import { brand, type Picture } from "@/content/site";

/**
 * The founder's portrait. Until the real portrait is uploaded, a drawn
 * monogram sheet stands in — never a stock photograph of a person.
 */
export function PortraitSlot({ portrait }: { portrait: Picture | null }) {
  if (portrait) {
    return (
      <div className="photo-grade relative aspect-[4/5] overflow-hidden" data-r-img>
        <Image src={portrait.src} alt={portrait.alt} fill sizes="(min-width: 1024px) 35vw, 80vw" className="object-cover" style={{ objectPosition: portrait.focus }} />
      </div>
    );
  }
  return (
    <div className="paper-grid relative flex aspect-[4/5] flex-col justify-between bg-white p-8 md:p-10" data-r>
      <div className="flex justify-between text-small text-taupe">
        <span>Founder</span>
        <span>Atelier sheet 01</span>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <svg viewBox="0 0 200 200" className="drawing w-[62%] text-espresso" aria-hidden data-draw>
          <circle className="ln ln-fine" cx="100" cy="100" r="92" />
          <circle className="ln ln-dim" cx="100" cy="100" r="80" />
          <path className="ln" d="M52 140 V62 L100 118 L148 62 V140" />
          <path className="ln ln-dim" d="M8 100 H36 M164 100 H192 M100 8 V20 M100 180 V192" />
        </svg>
      </div>
      <div>
        <p className="serif text-h3">{brand.founder.name}</p>
        <p className="mt-1 text-small text-taupe">{brand.founder.title}</p>
      </div>
    </div>
  );
}
