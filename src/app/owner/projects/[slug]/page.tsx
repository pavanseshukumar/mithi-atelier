import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireOwner } from "@/lib/server/auth";
import { getOwnerProject } from "@/lib/server/projects";
import { deleteProjectAction } from "../../project-actions";
import { OwnerFrame } from "../../OwnerFrame";
import { ProjectEditor } from "../ProjectEditor";

export const metadata: Metadata = { title: "Edit a project" };

export default async function EditProjectPage({ params, searchParams }: PageProps<"/owner/projects/[slug]">) {
  const owner = await requireOwner();
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const p = await getOwnerProject(slug);
  if (!p) notFound();
  return (
    <OwnerFrame active="/owner/projects" email={owner.email}>
      <ProjectEditor key={p.slug} slug={p.slug} status={p.status} seed={p.seed} initial={p.input} justSaved={sp.saved === "1"} />
      {!p.seed && p.status === "private" && (
        <details className="-mt-16 mb-28 max-w-[1000px] border-t border-espresso/15 pt-6 text-small">
          <summary className="cursor-pointer underline underline-offset-4">Delete this project</summary>
          <form action={deleteProjectAction.bind(null, p.slug)} className="mt-4">
            <p>This removes everything written here for good. The pictures stay in your Google Drive.</p>
            <button className="owner-btn owner-btn-line mt-3">Delete “{p.input.name}” for good</button>
          </form>
        </details>
      )}
    </OwnerFrame>
  );
}
