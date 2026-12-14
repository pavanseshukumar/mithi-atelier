import type { Metadata } from "next";
import { emptyProject } from "@/lib/project-form";
import { requireOwner } from "@/lib/server/auth";
import { OwnerFrame } from "../../OwnerFrame";
import { ProjectEditor } from "../ProjectEditor";

export const metadata: Metadata = { title: "Add a project" };

export default async function NewProjectPage() {
  const owner = await requireOwner();
  return (
    <OwnerFrame active="/owner/projects" email={owner.email}>
      <ProjectEditor slug={null} status="private" seed={false} initial={emptyProject} />
    </OwnerFrame>
  );
}
