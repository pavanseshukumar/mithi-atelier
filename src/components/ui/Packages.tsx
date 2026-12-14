import { packages, packagesNote, type Package } from "@/content/services";
import { jaaliMask } from "@/lib/jaali";
import { cn } from "@/lib/cn";
import { Star } from "./Marquee";
import { Button } from "./Button";

/**
 * The design packages as three joined panels, the signature one in espresso under a
 * fading jaali lattice. On wide screens the panels share one row grid (subgrid), so the
 * number, title, summary, list, "best suited for" and button of each line up across all three.
 * Prices stay hidden until set.
 */
export function Packages({ id = "packages" }: { id?: string }) {
  const visible = packages.filter((p) => p.visible);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="jump-section py-28 [--pad:7rem] md:py-40 md:[--pad:10rem]">
      <div className="frame">
        <div className="grid-12 items-end gap-y-6">
          <h2 id={`${id}-title`} data-r className="col-span-12 text-h2 md:col-span-7">
            Design Packages
          </h2>
          <p data-r className="col-span-12 max-w-[42ch] text-taupe md:col-span-4 md:col-start-9">
            {packagesNote}
          </p>
        </div>

        <ul data-r className="mt-16 grid border border-espresso/10 md:mt-24 lg:grid-cols-3">
          {visible.map((p, i) => (
            <Panel key={p.slug} p={p} n={String(i + 1).padStart(2, "0")} first={i === 0} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "Best suited for early-stage planning…" is set as a label over "Early-stage planning…". */
function withoutLead(text: string) {
  const m = text.match(/^best suited for\s+(.*)$/i);
  return m ? m[1].charAt(0).toUpperCase() + m[1].slice(1) : text;
}

const nameHead = (name: string) => name.split(" ")[0];
const nameTail = (name: string) => name.split(" ").slice(1).join(" ");

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cn("mt-[0.35em] size-3.5 shrink-0", className)} fill="none" aria-hidden>
      <path d="M2.5 8.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Panel({ p, n, first }: { p: Package; n: string; first: boolean }) {
  const dark = !!p.featured;
  return (
    <li
      className={cn(
        "relative flex flex-col overflow-hidden p-8 sm:p-10",
        // one row grid shared by the three panels: number, title, summary, list, best for, button
        "lg:row-span-6 lg:grid lg:grid-rows-subgrid lg:gap-y-0",
        dark ? "bg-espresso text-ivory" : "bg-white/55",
        !first && !dark && "border-t border-espresso/10 lg:border-t-0 lg:border-l",
      )}
    >
      {dark && (
        // the jaali lattice catching the light at the top of the panel, fading into the espresso
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-56">
          <div className="jaali absolute inset-0 bg-stone/20 [--s:7] lg:[--s:2.6]" style={{ maskImage: jaaliMask, WebkitMaskImage: jaaliMask }} />
          <div className="absolute inset-0 bg-linear-to-b from-espresso/30 via-espresso/75 to-espresso" />
        </div>
      )}

      <p className={cn("label relative flex items-center gap-3", dark ? "text-stone" : "text-taupe")}>
        {n}
        {dark && (
          <>
            <Star className="size-3" />
            Our Signature
          </>
        )}
      </p>

      <div className="relative mt-10 lg:mt-12">
        {/* one line on wide screens, sized to the panel; below that every name breaks after "MITHI", so the three still match */}
        <h3 className="text-[1.9rem] leading-[1.1] tracking-[0.01em] uppercase xl:text-[min(2.2vw,2.25rem)] xl:whitespace-nowrap">
          {nameHead(p.name)} <span className="max-xl:block">{nameTail(p.name)}</span>
        </h3>
        <p className={cn("serif mt-3 text-[1.2rem] italic", dark ? "text-stone" : "text-taupe")}>{p.tagline}</p>
      </div>

      <div className="relative mt-8">
        <p className={dark ? "text-ivory/85" : "text-espresso/85"}>{p.summary}</p>
        {p.price && <p className="serif mt-4 text-lead">{p.price}</p>}
      </div>

      <ul className="relative mt-8 space-y-3">
        {p.includes.map((inc) => (
          <li key={inc} className="flex gap-3.5">
            <Check className={dark ? "text-stone" : "text-taupe-brand"} />
            {inc}
          </li>
        ))}
      </ul>

      <div className={cn("relative mt-10 border-t pt-7", dark ? "border-ivory/20" : "border-espresso/15")}>
        <p className={cn("label", dark ? "text-stone" : "text-taupe")}>Best suited for</p>
        <p className={cn("mt-3", dark ? "text-ivory/85" : "text-espresso/85")}>{withoutLead(p.bestFor)}</p>
      </div>

      <div className="relative mt-10">
        <Button href={`/start-your-project?service=${p.slug}`} variant={dark ? "line-ivory" : "line"} className="w-full px-5 tracking-[0.1em]">
          {/* three panels on a laptop leave too little width for the full label on one line */}
          Request a <span className="max-sm:hidden lg:max-xl:hidden">Personalised </span>Quote
        </Button>
      </div>
    </li>
  );
}
