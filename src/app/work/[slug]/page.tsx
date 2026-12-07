import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { Reveals } from "@/components/motion/Reveals";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const [g1, g2, g3] = project.gallery;

  return (
    <Reveals>
      <article>
        <header className="frame grid-12 gap-y-8 pt-28 md:pt-40">
          <h1 className="col-span-12 text-[15vw] md:col-span-9 md:text-display">
            <span className="mask-line">
              <span style={{ ["--i" as string]: 0 }}>{project.name}</span>
            </span>
          </h1>
          <p className="load-fade col-span-12 max-w-[40ch] text-lead leading-[1.4] md:col-span-6" style={{ ["--d" as string]: "300ms" }}>
            {project.summary}
          </p>
          <dl
            className="load-fade col-span-12 grid grid-cols-2 gap-x-6 gap-y-4 text-small md:col-span-4 md:col-start-9 md:self-end"
            style={{ ["--d" as string]: "380ms" }}
          >
            {[{ label: "Kind", value: project.kind }, { label: "Place", value: project.place }, { label: "Year", value: project.year }, ...project.facts].map(
              (f) => (
                <div key={f.label}>
                  <dt className="text-muted">{f.label}</dt>
                  <dd className="mt-1 text-body">{f.value}</dd>
                </div>
              ),
            )}
          </dl>
        </header>

        <div className="load-picture mt-16 md:mt-24" style={{ ["--d" as string]: "200ms" }}>
          <Photo picture={project.cover} ratio="21 / 10" reveal={false} preload speed={0.06} sizes="100vw" />
        </div>

        <div className="frame grid-12 gap-y-16 py-24 md:py-40">
          <div className="col-span-12 space-y-6 md:col-span-5 md:col-start-2">
            {project.body.map((para, i) => (
              <p key={i} data-r className="text-body">
                {para}
              </p>
            ))}
          </div>
          {g1 && (
            <div className="col-span-12 ml-auto w-[72%] md:col-span-4 md:col-start-9 md:mt-32 md:w-auto">
              <Photo picture={g1} ratio="4 / 5" sizes="(min-width: 768px) 33vw, 72vw" />
            </div>
          )}
          {g2 && (
            <div className="col-span-12 md:col-span-7 md:col-start-1">
              <Photo picture={g2} ratio="16 / 10" sizes="(min-width: 768px) 58vw, 100vw" />
            </div>
          )}
          {g3 && (
            <div className="col-span-12 w-[60%] md:col-span-3 md:col-start-9 md:mt-48 md:w-auto">
              <Photo picture={g3} ratio="1 / 1" sizes="(min-width: 768px) 25vw, 60vw" />
            </div>
          )}
        </div>
      </article>

      <nav aria-label="Next project" className="frame pb-28 md:pb-40">
        <Link href={`/work/${next.slug}`} className="group grid-12 items-end gap-y-6">
          <div className="col-span-12 md:col-span-7">
            <p className="text-small text-muted">Next project</p>
            <p className="display mt-3 text-head transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-2">
              {next.name} <span aria-hidden>→</span>
            </p>
          </div>
          <div className="col-span-8 overflow-hidden md:col-span-3 md:col-start-10">
            <div className="transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]">
              <Photo picture={next.cover} ratio="4 / 3" sizes="25vw" />
            </div>
          </div>
        </Link>
      </nav>
    </Reveals>
  );
}
