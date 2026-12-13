import Link from "next/link";
import type { Project } from "@/content/projects";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Photo } from "@/components/ui/Photo";
import { FloorPlan } from "@/components/drawings/FloorPlan";

const two = (n: number) => String(n).padStart(2, "0");

/**
 * Layout · Chapters. Each project is a chapter of its own: a full-width cover drifting under a
 * large title, with its number, its facts and a way into the story.
 */
export function PortfolioChapters({ list }: { list: Project[] }) {
  return (
    <section aria-label="Projects" className="pb-28 md:pb-40">
      <ol>
        {list.map((p, i) => (
          <li key={p.slug} className="frame pb-24 md:pb-36">
            <Link href={`/portfolio/${p.slug}`} className="group block" data-cursor="View">
              <div className="flex items-baseline justify-between gap-6 border-t border-espresso/20 pt-5">
                <span className="label text-taupe tabular-nums">
                  Chapter {two(i + 1)}
                  <span className="text-taupe/60"> / {two(list.length)}</span>
                </span>
                <span className="label hidden text-taupe sm:inline">{p.category}</span>
              </div>

              <h2 className="mt-6 text-[clamp(2.8rem,1rem+6.4vw,8rem)] leading-[0.92] md:mt-8">
                <span className="mask inline-block">
                  <span data-r className="inline-block transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3">
                    {p.name}
                  </span>
                </span>
              </h2>

              <div className="relative mt-10 overflow-hidden md:mt-14">
                {p.cover ? (
                  <>
                    {p.cover.placeholder && <PlaceholderTag />}
                    <div className="transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.02]">
                      <Photo picture={p.cover} ratio="21 / 10" sizes="100vw" speed={0.06} className="max-md:aspect-[4/5]!" />
                    </div>
                  </>
                ) : (
                  <div className="paper-grid bg-white p-[6%] text-espresso" data-draw>
                    <FloorPlan className="mx-auto w-full max-w-[900px]" />
                  </div>
                )}
              </div>

              <div className="grid-12 mt-8 gap-y-4">
                <dl data-r className="col-span-12 flex flex-wrap gap-x-12 gap-y-4 md:col-span-8">
                  {[
                    ["Location", p.location],
                    ["Style", p.style],
                  ]
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <div key={k}>
                        <dt className="label text-taupe">{k}</dt>
                        <dd className="serif mt-1 text-[1.3rem]">{v}</dd>
                      </div>
                    ))}
                </dl>
                <p data-r className="col-span-12 self-end text-small font-semibold tracking-[0.14em] uppercase md:col-span-4 md:text-right">
                  <span className="u-link">Read the story →</span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
