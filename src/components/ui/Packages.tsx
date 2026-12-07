import { packages, packagesNote } from "@/content/services";
import { Button } from "./Button";

/** The three design packages, set like columns of a printed fee schedule. Prices stay hidden until set. */
export function Packages({ id = "packages" }: { id?: string }) {
  const visible = packages.filter((p) => p.visible);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 bg-white/55 py-28 md:py-40">
      <div className="frame">
        <div className="grid-12 items-end gap-y-6">
          <h2 id={`${id}-title`} data-r className="col-span-12 text-h2 md:col-span-7">
            Design Packages
          </h2>
          <p data-r className="col-span-12 max-w-[42ch] text-taupe md:col-span-4 md:col-start-9">
            {packagesNote}
          </p>
        </div>

        <ul className="mt-16 grid gap-x-[var(--g)] gap-y-16 md:mt-24 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.slug} data-r className="flex flex-col border-t border-espresso pt-8">
              <p className="label text-taupe">{p.name}</p>
              <h3 className="mt-5 text-h3 italic">{p.tagline}</h3>
              <p className="mt-5 text-espresso/85">{p.summary}</p>
              {p.price && <p className="serif mt-4 text-lead">{p.price}</p>}
              <ul className="mt-8 flex-1 space-y-2.5 text-small">
                {p.includes.map((inc) => (
                  <li key={inc} className="flex gap-3">
                    <span className="mt-[0.7em] block h-px w-3 shrink-0 bg-espresso/50" aria-hidden />
                    {inc}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-small text-taupe">{p.bestFor}</p>
              <div className="mt-8">
                <Button href={`/start-your-project?service=${p.slug}`} variant="line">
                  Request a Personalised Quote
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
