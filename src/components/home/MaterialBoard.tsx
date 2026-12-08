import Image from "next/image";
import { images } from "@/content/images";
import type { Picture } from "@/content/site";
import { Star } from "@/components/ui/Marquee";

type Sample = { name: string; note: string; picture: Picture; tilt: number };

/** Illustrative samples: the kinds of material a palette is built from. */
const samples: Sample[] = [
  { name: "Sandstone", note: "Carved, warm and lamp-lit.", picture: images.sandstone, tilt: -2 },
  { name: "Aged Brass", note: "Catches the evening light.", picture: images.brassBrushed, tilt: 1.5 },
  { name: "Statuarietto Marble", note: "Quiet veins, cool underfoot.", picture: images.marbleStatuarietto, tilt: -1 },
  { name: "Natural Linen", note: "Soft, slubbed and breathable.", picture: images.linen, tilt: 2 },
  { name: "Oiled Walnut", note: "A deep grain that ages well.", picture: images.walnutGrain, tilt: 1 },
  { name: "Terrazzo", note: "Crafted, a little playful.", picture: images.terrazzo, tilt: -1.5 },
  { name: "Travertine", note: "Porous, soft and sunlit.", picture: images.travertineIvory, tilt: 2.5 },
  { name: "Indigo Cloth", note: "Hand-dyed, deep and calm.", picture: images.indigoQuilt, tilt: -2 },
];

/**
 * The materials a home is made of, pinned to a board the way a designer
 * gathers them before anything is drawn in colour. Each sample sits a little
 * askew on its pin; hovering straightens it and lifts it from the board.
 */
export function MaterialBoard() {
  return (
    <section aria-labelledby="materials-title" className="frame py-28 md:py-44">
      <div className="grid-12 items-end gap-y-8">
        <div className="col-span-12 lg:col-span-7">
          <p data-r className="label label-rule text-taupe">
            Material Curation
          </p>
          <h2 id="materials-title" data-r className="mt-6 text-h2">
            Chosen by Hand, <em className="italic">Felt Every Day.</em>
          </h2>
        </div>
        <p data-r className="col-span-12 max-w-[42ch] text-espresso/85 lg:col-span-4 lg:col-start-9">
          Before a room is drawn in colour, we gather its stone, timber, metal and cloth on a board and live with them a while. A few we keep returning to:
        </p>
      </div>

      {/* the board */}
      <div className="paper-grid relative mt-16 border border-line bg-white/50 px-[clamp(16px,3vw,48px)] pt-[clamp(28px,4vw,64px)] pb-[clamp(20px,3vw,48px)] md:mt-24">
        <ul className="grid grid-cols-2 gap-x-[clamp(14px,2.4vw,40px)] gap-y-[clamp(28px,4vw,64px)] md:grid-cols-4">
          {samples.map((s, i) => (
            <li key={s.name} data-r>
              <figure
                className="group relative mx-auto max-w-[260px] transition-transform duration-700 ease-[var(--ease-expo)] rotate-[var(--tilt)] hover:z-10 hover:-translate-y-2 hover:rotate-0 motion-reduce:transition-none"
                style={{ ["--tilt" as string]: `${s.tilt}deg` }}
              >
                {/* the pin */}
                <Star className="absolute -top-2.5 left-1/2 z-10 size-5 -translate-x-1/2 text-espresso drop-shadow-[0_2px_2px_rgb(58_47_38/0.35)]" />
                <div className="bg-ivory p-2.5 pb-0 shadow-[0_18px_30px_-22px_rgb(58_47_38/0.55)] transition-shadow duration-700 group-hover:shadow-[0_34px_50px_-26px_rgb(58_47_38/0.6)] md:p-3 md:pb-0">
                  <div className="photo-grade relative aspect-square overflow-hidden">
                    <Image
                      src={s.picture.src}
                      alt={s.picture.alt}
                      fill
                      sizes="(min-width: 768px) 22vw, 45vw"
                      className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.06]"
                    />
                  </div>
                  <figcaption className="px-1 pt-3 pb-3.5 md:pt-4 md:pb-4">
                    <span className="label block text-taupe tabular-nums">No. {String(i + 1).padStart(2, "0")}</span>
                    <span className="serif mt-1 block text-[clamp(1.125rem,0.95rem+0.6vw,1.5rem)] leading-tight">{s.name}</span>
                    <span className="mt-1 block text-small leading-snug text-taupe">{s.note}</span>
                  </figcaption>
                </div>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-center text-small text-taupe md:mt-16">Illustrative samples. Your palette is chosen with you, during the design process.</p>
      </div>
    </section>
  );
}
