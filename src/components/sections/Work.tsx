import Link from "next/link";
import { projects, workRemark, type Project } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";

/**
 * Loose scatter with pauses. Each project is its own row on the 12-column grid,
 * cycling through three placements:
 *   A  cols 1–6, 3:2, hugging the left margin
 *   B  cols 9–12, 4:5, hugging the right margin, lifted so it overlaps A in height
 *   C  cols 3–9, 16:9, inset
 */
const placements = [
  { col: "md:col-start-1 md:col-span-6", row: "", ratio: "3 / 2", phone: "w-full", sizes: "(min-width: 768px) 50vw, 100vw" },
  { col: "md:col-start-9 md:col-span-4", row: "md:-mt-[18vh]", ratio: "4 / 5", phone: "ml-auto w-[68%]", sizes: "(min-width: 768px) 33vw, 68vw" },
  { col: "md:col-start-3 md:col-span-7", row: "", ratio: "16 / 9", phone: "w-[82%]", sizes: "(min-width: 768px) 58vw, 82vw" },
];

function ProjectItem({ project, place }: { project: Project; place: (typeof placements)[number] }) {
  return (
    <article className={cn("group col-span-12", place.col)}>
      <Link href={`/work/${project.slug}`} className={cn("block md:w-full", place.phone)}>
        <p data-r className="mb-3 text-small text-muted">
          {project.name} <span className="sr-only">,</span>
          <span className="ml-2">{project.kind}, {project.year}</span>
        </p>
        <div className="overflow-hidden">
          <div className="transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.025]">
            <Photo picture={project.cover} ratio={place.ratio} sizes={place.sizes} />
          </div>
        </div>
        <p data-r className="mt-3 flex items-baseline justify-between gap-6 text-body">
          <span>{project.summary}</span>
          <span
            aria-hidden
            className="shrink-0 -translate-x-1.5 opacity-0 transition-[transform,opacity] duration-300 ease-[var(--ease-out)] group-hover:translate-x-0 group-hover:opacity-100"
          >
            →
          </span>
        </p>
      </Link>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="frame scroll-mt-20 pt-32 pb-24 md:pt-48 md:pb-40">
      <h2 id="work-title" data-r className="text-head">
        Selected work
      </h2>

      <div className="mt-14 flex flex-col gap-[72px] md:mt-24 md:gap-[24vh]">
        {projects.map((p, i) => {
          const place = placements[i % 3];
          return (
            <div key={p.slug} className={cn("grid-12 items-center", place.row)}>
              {i === 1 && (
                <p data-r className="col-span-12 order-2 mt-10 font-display text-lead leading-[1.2] md:order-none md:col-span-4 md:col-start-2 md:mt-0">
                  {workRemark}
                </p>
              )}
              <ProjectItem project={p} place={place} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
