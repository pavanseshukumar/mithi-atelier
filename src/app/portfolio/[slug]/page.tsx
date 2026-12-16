import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectView } from "@/components/project/ProjectView";
import { getProjects } from "@/lib/server/projects";

// A project published after the build: its first visitor waits for the finished page. Without this they were
// served the shell made at build time, which did not know the project and said "page not found".
export const ensureStatic = "navigation";
// That wait is intended: the whole page depends on which project it is, so there is nothing to show before it.
export const instant = false;

const find = async (slug: string) => (await getProjects()).find((p) => p.slug === slug) ?? null;

export async function generateStaticParams() {
  const list = await getProjects();
  // the build needs at least one address; "-" is never a project, so it only builds the "not found" page
  return list.length ? list.map((p) => ({ slug: p.slug })) : [{ slug: "-" }];
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const p = await find((await params).slug);
  if (!p) return { robots: { index: false } };
  return {
    title: p.name,
    description: p.summary ?? `${p.name} — ${p.category} by S.V. MITHI ATELIER.`,
    alternates: { canonical: `/portfolio/${p.slug}` },
    // the project's own cover when it is a real photograph, so a shared link shows the room
    ...(p.cover && !p.cover.placeholder
      ? { openGraph: { type: "article", url: `/portfolio/${p.slug}`, images: [{ url: p.cover.src, alt: p.cover.alt }] } }
      : {}),
    robots: p.status === "published" ? undefined : { index: false, follow: false },
  };
}

export default async function ProjectPage({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const list = await getProjects();
  const i = list.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  return <ProjectView project={list[i]} next={list.length > 1 ? list[(i + 1) % list.length] : null} />;
}
