import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { seedProjects, withPlaceholders, type Project } from "@/content/projects";
import { fromSeed, toProject, type ProjectInput, type ProjectStatus } from "@/lib/project-form";
import { SHELL_STALE } from "./cache";
import { store } from "./store";

const KEY = "content/projects";
export const PROJECTS_TAG = "projects";

type Stored = { status: ProjectStatus; input: ProjectInput; updatedAt: string };
/** Projects by their address, and the order they appear in. */
type Doc = { projects: Record<string, Stored>; order: string[] };

const read = async (): Promise<Doc> => (await (await store()).getJSON<Doc>(KEY)) ?? { projects: {}, order: [] };
const write = async (d: Doc) => (await store()).setJSON(KEY, d);

/** `seed`: it is also in the code, so it can be hidden but not deleted. */
export type OwnerProject = { slug: string; status: ProjectStatus; input: ProjectInput; seed: boolean; updatedAt?: string };

/** The projects in the code until the owner edits them, then the owner's version; with those the owner added. In order. */
function merge(d: Doc): OwnerProject[] {
  const all = new Map<string, OwnerProject>(seedProjects.map((p) => [p.slug, { slug: p.slug, status: p.status, input: fromSeed(p), seed: true }]));
  for (const [slug, s] of Object.entries(d.projects)) all.set(slug, { slug, ...s, seed: all.has(slug) });
  const at = (slug: string) => (d.order.includes(slug) ? d.order.indexOf(slug) : Infinity);
  // Array.sort keeps the rest as they are: those without a place yet come last
  return Array.from(all.values()).sort((a, b) => (at(a.slug) === at(b.slug) ? 0 : at(a.slug) - at(b.slug)));
}

export const listOwnerProjects = async () => merge(await read());
export const getOwnerProject = async (slug: string) => (await listOwnerProjects()).find((p) => p.slug === slug) ?? null;

const shown = (p: OwnerProject, i: number): Project => withPlaceholders(toProject(p.slug, p.status, i, p.input));
/** As its page will look, whatever its status. */
export const asProject = (p: OwnerProject) => shown(p, 0);

/** The projects visitors see, in order. Pages are built with them and renewed when the owner saves. */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag(PROJECTS_TAG);
  let doc: Doc = { projects: {}, order: [] };
  try {
    doc = await read();
    cacheLife({ stale: SHELL_STALE, revalidate: 900, expire: 30 * 24 * 3600 });
  } catch (e) {
    // out of reach, as it may be while the site is being built on the host: look again when a page is asked for
    console.warn("[projects] could not be read, using those in the code:", e instanceof Error ? e.name : e);
    cacheLife({ stale: SHELL_STALE, revalidate: 1, expire: 30 * 24 * 3600 });
  }
  return merge(doc)
    .filter((p) => p.status !== "private")
    .map(shown);
}

const RESERVED = new Set(["new"]);

function freeSlug(name: string, taken: Set<string>): string {
  const base =
    name
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "project";
  for (let n = 1; ; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    if (!taken.has(slug) && !RESERVED.has(slug)) return slug;
  }
}

/** Saves a project; without a slug it is new, gets its address from its name and goes first. The address never changes after that. */
export async function saveProject(slug: string | null, status: ProjectStatus, input: ProjectInput): Promise<string | null> {
  const d = await read();
  const known = merge(d).map((p) => p.slug);
  if (slug && !known.includes(slug)) return null;
  const id = slug ?? freeSlug(input.name, new Set(known));
  d.projects[id] = { status, input, updatedAt: new Date().toISOString() };
  if (!slug) d.order = [id, ...known];
  await write(d);
  return id;
}

export async function moveProject(slug: string, by: -1 | 1): Promise<void> {
  const d = await read();
  const order = merge(d).map((p) => p.slug);
  const i = order.indexOf(slug);
  const j = i + by;
  if (i < 0 || j < 0 || j >= order.length) return;
  [order[i], order[j]] = [order[j], order[i]];
  await write({ ...d, order });
}

export async function deleteProject(slug: string): Promise<void> {
  const d = await read();
  if (seedProjects.some((p) => p.slug === slug)) return;
  delete d.projects[slug];
  d.order = d.order.filter((s) => s !== slug);
  await write(d);
}
