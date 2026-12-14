import type { Metadata } from "next";
import Link from "next/link";
import { Thumb } from "@/components/owner/Thumb";
import { requireOwner } from "@/lib/server/auth";
import { asProject, listOwnerProjects } from "@/lib/server/projects";
import { moveProjectAction } from "../project-actions";
import { Notice, OwnerFrame } from "../OwnerFrame";
import { ProjectStatusPill } from "./ProjectStatusPill";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage({ searchParams }: PageProps<"/owner/projects">) {
  const owner = await requireOwner();
  const [sp, list] = await Promise.all([searchParams, listOwnerProjects()]);
  const mixed = list.some((p) => p.status === "published") && list.some((p) => p.status === "placeholder");

  return (
    <OwnerFrame active="/owner/projects" email={owner.email}>
      {sp.deleted && <Notice>The project was deleted.</Notice>}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="serif text-[2.4rem] leading-none">Projects</h1>
        <Link href="/owner/projects/new" className="owner-btn owner-btn-solid">
          Add a project
        </Link>
      </div>
      <p className="mt-4 max-w-[70ch] text-small text-taupe">In the order they appear on the Portfolio page. Private projects are only visible here.</p>
      {mixed && (
        <div className="mt-6">
          <Notice>You have real projects on the website now. To take one with placeholder pictures off, open it and choose “Make private”.</Notice>
        </div>
      )}
      <ol className="mt-8 divide-y divide-espresso/10 border-y border-espresso/15">
        {list.map((p, i) => {
          const cover = asProject(p).cover;
          return (
            <li key={p.slug} className="flex items-center gap-4 py-4 sm:gap-6">
              <span className="block w-24 shrink-0 sm:w-36">
                {cover ? (
                  <Thumb src={cover.src.replace("=w2400", "=w600")} focus={cover.focus} ratio="3 / 2" />
                ) : (
                  <span className="grid aspect-[3/2] place-items-center bg-stone/25 text-[0.75rem] text-taupe">No cover</span>
                )}
              </span>
              <span className="min-w-0 flex-1">
                <Link href={`/owner/projects/${p.slug}`} className="serif text-[1.35rem] leading-tight break-words underline-offset-4 hover:underline">
                  {p.input.name}
                </Link>
                <span className="mt-1 block text-small text-taupe">{[p.input.location, p.input.style].filter(Boolean).join(" · ")}</span>
                <span className="mt-2 block">
                  <ProjectStatusPill status={p.status} />
                </span>
              </span>
              <span className="flex shrink-0 flex-col gap-1.5 sm:flex-row">
                {([-1, 1] as const).map((by) => (
                  <form key={by} action={moveProjectAction.bind(null, p.slug, by)}>
                    <button
                      disabled={by === -1 ? i === 0 : i === list.length - 1}
                      aria-label={`Move ${p.input.name} ${by === -1 ? "up" : "down"}`}
                      className="grid size-10 place-items-center border border-espresso/25 hover:bg-espresso/5 disabled:opacity-30"
                    >
                      {by === -1 ? "↑" : "↓"}
                    </button>
                  </form>
                ))}
              </span>
            </li>
          );
        })}
      </ol>
    </OwnerFrame>
  );
}
