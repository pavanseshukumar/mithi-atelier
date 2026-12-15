import Link from "next/link";
import { home } from "@/content/home";
import { getProjects } from "@/lib/server/projects";
import { FloorPlan } from "@/components/drawings/FloorPlan";
import { Elevation } from "@/components/drawings/Elevation";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";

/** The home page stays short; the portfolio shows the rest. */
const MOST = 3;

/**
 * The first few featured projects, in the order set in the dashboard, those with placeholders included (their stand-in images carry a "Placeholder"
 * tag). With no featured project, the section shows the atelier's drawing table.
 */
export async function FeaturedProjects() {
  const featured = (await getProjects()).filter((p) => p.featured).slice(0, MOST);

  return (
    <section aria-labelledby="projects-title" className="frame pb-28 md:pb-44">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="projects-title" data-r className="text-h2">
          {home.projects.heading}
        </h2>
        {featured.length > 0 && (
          <div data-r>
            <Button href="/portfolio" variant="line">
              View Portfolio
            </Button>
          </div>
        )}
      </div>

      {featured.length === 0 ? (
        <div className="grid-12 mt-14 items-center gap-y-10 md:mt-20">
          <div className="paper-grid col-span-12 bg-white p-[5%] text-espresso md:col-span-7" data-draw>
            <FloorPlan className="w-full" title="A floor plan on the drawing table" />
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <p data-r className="serif text-lead italic">
              On the drawing table.
            </p>
            <p data-r className="mt-5 text-espresso/85">
              {home.projects.emptyNote}
            </p>
            <div data-r className="mt-8">
              <Button href="/start-your-project" variant="line">
                Begin Your Story
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <ul className="mt-16 md:mt-20">
            {featured.map((p, i) => {
              const meta = [p.category, p.location, p.style].filter(Boolean).join(" · ");
              return (
                <li key={p.slug} data-r className="group relative">
                  <span data-line className="absolute inset-x-0 top-0 block h-px bg-espresso/20" aria-hidden />
                  <Link href={`/portfolio/${p.slug}`} className="grid-12 items-center gap-y-6 py-10 md:py-14">
                    <span className="label col-span-12 text-taupe md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                    <div className="col-span-12 md:col-span-7">
                      <h3 className="text-[clamp(2.4rem,1.4rem+3.6vw,5rem)] leading-[1] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3">
                        {p.name}
                      </h3>
                      <p className="mt-4 text-small text-taupe">{meta}</p>
                      <p className="mt-2 text-small">{p.status === "published" ? "Read the case study →" : "View the project →"}</p>
                    </div>
                    <div className="col-span-12 md:col-span-4 md:col-start-9">
                      {p.cover ? (
                        <div className="relative">
                          {p.cover.placeholder && <PlaceholderTag />}
                          <Photo picture={p.cover} ratio="4 / 3" sizes="30vw" />
                        </div>
                      ) : (
                        <div className="paper-grid aspect-[4/3] bg-white p-[8%] text-espresso" data-draw>
                          {i % 2 === 0 ? <FloorPlan className="h-full w-full" /> : <Elevation className="h-full w-full" />}
                        </div>
                      )}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          <span data-line className="block h-px bg-espresso/20" aria-hidden />
        </>
      )}
    </section>
  );
}
