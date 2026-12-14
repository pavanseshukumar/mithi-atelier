"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { projectSchema, type ProjectInput, type ProjectStatus } from "@/lib/project-form";
import { requireOwner } from "@/lib/server/auth";
import { deleteProject, getOwnerProject, moveProject, PROJECTS_TAG, saveProject } from "@/lib/server/projects";

export type SaveResult = { ok: true; slug: string } | { ok: false; message: string };

const GONE = "This project no longer exists. It may have been deleted in another window.";

/** `permission`: the owner's word that the project may be shown, asked for each time one is published. */
export async function saveProjectAction(slug: string | null, status: ProjectStatus, input: ProjectInput, permission: boolean): Promise<SaveResult> {
  await requireOwner();
  const r = projectSchema.safeParse(input);
  if (!r.success) return { ok: false, message: r.error.issues[0].message };
  const p = r.data;
  const before = slug ? await getOwnerProject(String(slug)) : null;
  if (slug && !before) return { ok: false, message: GONE };
  if (status !== "private" && status !== "placeholder" && status !== "published") return { ok: false, message: "Please try again." };
  // stand-in pictures belong to the first two projects only
  if (status === "placeholder" && !before?.seed) return { ok: false, message: "A new project is either private or published." };
  if (status === "published") {
    if (!p.cover) return { ok: false, message: "Please choose a cover picture first." };
    if (before?.status !== "published" && !permission) return { ok: false, message: "Please confirm that this project may be shown." };
  }
  const saved = await saveProject(before?.slug ?? null, status, p);
  if (!saved) return { ok: false, message: GONE };
  updateTag(PROJECTS_TAG);
  return { ok: true, slug: saved };
}

export async function moveProjectAction(slug: string, by: -1 | 1) {
  await requireOwner();
  await moveProject(String(slug), by === 1 ? 1 : -1);
  updateTag(PROJECTS_TAG);
  redirect("/owner/projects");
}

/** Only private projects: one on the website is taken off first. */
export async function deleteProjectAction(slug: string) {
  await requireOwner();
  const p = await getOwnerProject(String(slug));
  if (p?.status !== "private" || p.seed) redirect("/owner/projects");
  await deleteProject(p.slug);
  updateTag(PROJECTS_TAG);
  redirect("/owner/projects?deleted=1");
}
