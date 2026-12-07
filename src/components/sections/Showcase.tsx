import Image from "next/image";
import Link from "next/link";
import { showcase } from "@/content/site";

/**
 * Band of unequal panels. Four pictures edge to edge, flex-grow 5/2/3/2.
 * Hovering a panel widens it (CSS, .band in globals.css). Phone: a 2×2 block.
 */
const grow = [5, 2, 3, 2];

export function Showcase() {
  return (
    <section aria-labelledby="showcase-title" className="pb-32 md:pb-48">
      <div className="frame grid-12">
        <h2
          id="showcase-title"
          data-r
          className="col-span-12 text-head md:col-span-8 md:col-start-3"
        >
          {showcase.heading}
        </h2>
      </div>

      {/* Desktop band */}
      <div data-r-img className="band mt-16 hidden h-[68svh] min-h-[440px] md:flex">
        {showcase.panels.map((pic, i) => (
          <div key={pic.src + i} className="band-panel relative overflow-hidden" style={{ flexGrow: grow[i], flexBasis: 0 }}>
            <Image src={pic.src} alt={pic.alt} fill sizes="45vw" className="object-cover" />
            {i === 0 && <PanelTitle />}
          </div>
        ))}
      </div>

      {/* Phone block: rows split 64/36 then 36/64 */}
      <div className="mt-8 grid h-[84svh] grid-rows-2 md:hidden">
        {[
          [0, 1],
          [2, 3],
        ].map((row, r) => (
          <div key={r} className="flex">
            {row.map((idx, j) => {
              const pic = showcase.panels[idx];
              const basis = (r === 0 ? [64, 36] : [36, 64])[j];
              return (
                <div key={idx} className="relative overflow-hidden" style={{ flexBasis: `${basis}%` }}>
                  <Image src={pic.src} alt={pic.alt} fill sizes="64vw" className="object-cover" />
                  {idx === 0 && <PanelTitle />}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <p data-r className="frame mt-5 text-body">
        {showcase.caption}{" "}
        <Link href={`/work/${showcase.slug}`} className="link whitespace-nowrap">
          See the project
        </Link>
      </p>
    </section>
  );
}

function PanelTitle() {
  return (
    <div className="scrim absolute inset-x-0 top-0 p-5 pb-16 md:p-6 md:pb-24">
      <p className="font-display text-lead leading-[1.1] text-ink">
        {showcase.panelTitle[0]}
        <br />
        {showcase.panelTitle[1]}
      </p>
    </div>
  );
}
