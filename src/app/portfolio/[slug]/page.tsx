import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findProject, projects, visibleProjects } from "@/content/projects";
import { Reveals } from "@/components/motion/Reveals";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Photo } from "@/components/ui/Photo";
import { Gallery } from "@/components/ui/Gallery";
import { FloorPlan } from "@/components/drawings/FloorPlan";
import { ClosingCta } from "@/components/home/ClosingCta";

export function generateStaticParams() {
  // Published projects only; drafts are rendered on demand in local preview.
  const published = projects.filter((p) => p.status === "published");
  return published.length ? published.map((p) => ({ slug: p.slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = findProject(slug);
  if (!p) return { robots: { index: false } };
  return {
    title: p.name,
    description: p.summary ?? `${p.name} — ${p.category} by S.V. MITHI ATELIER.`,
    alternates: { canonical: `/portfolio/${p.slug}` },
    robots: p.status === "published" ? undefined : { index: false, follow: false },
  };
}

const storyBlocks = [
  ["overview", "Project Overview"],
  ["brief", "Client Brief"],
  ["challenge", "Design Challenge"],
  ["concept", "Design Concept"],
  ["solution", "Design Solution"],
  ["contribution", "Designer's Contribution"],
] as const;

export default async function ProjectPage({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const p = findProject(slug);
  if (!p) notFound();

  const list = visibleProjects();
  const next = list.length > 1 ? list[(list.findIndex((x) => x.slug === p.slug) + 1) % list.length] : null;
  const facts = [
    ["Project type", p.category],
    ["Location", p.location],
    ["Design style", p.style],
  ].filter(([, v]) => v) as [string, string][];
  const story = storyBlocks.filter(([k]) => p.story[k]);

  return (
    <Reveals>
      {p.status === "draft" && (
        <div className="fixed inset-x-0 bottom-0 z-40 bg-espresso py-2 text-center text-small text-ivory">
          Draft preview — this case study is not public. Only you can see it in local preview.
        </div>
      )}

      <header className="frame pt-[140px] pb-16 md:pt-[180px] md:pb-24">
        <p className="label load-fade text-taupe">
          <Link href="/portfolio" className="u-link">
            Portfolio
          </Link>{" "}
          / {p.category}
        </p>
        <h1 className="mt-6 text-[clamp(3rem,1.2rem+6vw,8rem)] leading-[0.95]">
          <span className="mask load-rise">
            <span>{p.name}</span>
          </span>
        </h1>
        {p.summary && <p className="load-fade mt-8 max-w-[56ch] text-lead serif">{p.summary}</p>}
        {facts.length > 0 && (
          <dl className="load-fade mt-12 flex flex-wrap gap-x-14 gap-y-6" style={{ ["--d" as string]: "500ms" }}>
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="label text-taupe">{k}</dt>
                <dd className="serif mt-2 text-[1.4rem]">{v}</dd>
              </div>
            ))}
          </dl>
        )}
        {p.attribution && <p className="load-fade mt-8 max-w-[60ch] text-small text-taupe">{p.attribution}</p>}
      </header>

      <div className="frame">
        {p.cover ? (
          <div className="relative">
            {p.cover.placeholder && <PlaceholderTag />}
            <Photo picture={p.cover} ratio="21 / 10" reveal={false} preload sizes="100vw" speed={0.05} />
          </div>
        ) : (
          <div className="paper-grid bg-white p-[6%] text-espresso" data-draw>
            <FloorPlan className="mx-auto w-full max-w-[900px]" title="Placeholder drawing until project imagery is added" />
          </div>
        )}
      </div>

      {/* Project Story → Design Concept */}
      {(story.length > 0 || p.designDirection.length > 0) && (
        <section aria-labelledby="story-title" className="frame py-24 md:py-36">
          <h2 id="story-title" data-r className="text-h2">
            Project Story
          </h2>
          <div className="mt-14 space-y-14">
            {story.map(([k, label]) => (
              <div key={k} className="grid-12 gap-y-4">
                <h3 data-r className="label col-span-12 pt-2 text-taupe md:col-span-3">
                  {label}
                </h3>
                <p data-r className="col-span-12 text-[1.125rem] md:col-span-7 md:col-start-5">
                  {p.story[k]}
                </p>
              </div>
            ))}
            {p.designDirection.length > 0 && (
              <div className="grid-12 gap-y-4">
                <h3 data-r className="label col-span-12 pt-2 text-taupe md:col-span-3">
                  Design Direction
                </h3>
                <ul className="col-span-12 md:col-span-7 md:col-start-5">
                  {p.designDirection.map((d) => (
                    <li key={d} data-r className="serif border-t border-espresso/15 py-4 text-[1.5rem] leading-snug last:border-b">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {p.palette.length > 0 && (
        <section aria-labelledby="palette-title" className="frame pb-24 md:pb-36">
          <h2 id="palette-title" data-r className="text-h3">
            Colour Palette
          </h2>
          <ul className="mt-8 flex flex-wrap gap-4">
            {p.palette.map((c) => (
              <li key={c.hex} data-r className="w-28">
                <span className="block aspect-square" style={{ background: c.hex }} />
                <span className="mt-2 block text-small">{c.name}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {[
        ["2D Layouts & Drawings", p.layouts],
        ["3D Visualisations", p.renders],
        ["Actual Photography", p.photography],
      ].map(([title, g]) =>
        typeof g === "object" && g.items.length > 0 ? (
          <section key={title as string} aria-label={title as string} className="frame pb-24 md:pb-36">
            <h2 data-r className="text-h2">
              {title as string}
            </h2>
            <div className="mt-12">
              <Gallery items={g.items} label={`${p.name}: ${title}`} />
            </div>
          </section>
        ) : null,
      )}

      {(p.materials.length > 0 || p.furniture.length > 0) && (
        <section aria-labelledby="spec-title" className="frame pb-24 md:pb-36">
          <h2 id="spec-title" data-r className="text-h3">
            Materials & Furniture
          </h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {[p.materials, p.furniture].map((list, i) =>
              list.length ? (
                <ul key={i}>
                  {list.map((m) => (
                    <li key={m} data-r className="border-t border-espresso/15 py-3">
                      {m}
                    </li>
                  ))}
                </ul>
              ) : null,
            )}
          </div>
        </section>
      )}

      {p.credits.length > 0 && (
        <section aria-labelledby="credits-title" className="frame pb-24">
          <h2 id="credits-title" className="label text-taupe">
            Credits
          </h2>
          <ul className="mt-4 space-y-1 text-small">
            {p.credits.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>
      )}

      {next && next.slug !== p.slug && (
        <nav aria-label="Next project" className="frame border-t border-espresso/15 py-20">
          <Link href={`/portfolio/${next.slug}`} className="group block">
            <p className="label text-taupe">Next project</p>
            <p className="serif mt-4 text-h2 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3">
              {next.name} →
            </p>
          </Link>
        </nav>
      )}

      <ClosingCta />
    </Reveals>
  );
}
