import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectView } from "@/components/project/ProjectView";
import { requireOwner } from "@/lib/server/auth";
import { asProject, getOwnerProject } from "@/lib/server/projects";

export const metadata: Metadata = { title: "Project preview", robots: { index: false, follow: false } };

/** A project as visitors would see it, published or not. Signed-in owner only. */
export default function PreviewPage({ params }: PageProps<"/preview/[slug]">) {
  return (
    <Suspense fallback={<p className="frame pt-[180px] pb-40 text-small text-taupe">Loading the preview…</p>}>
      <Preview params={params} />
    </Suspense>
  );
}

async function Preview({ params }: { params: Promise<{ slug: string }> }) {
  await requireOwner();
  const p = await getOwnerProject((await params).slug);
  if (!p) notFound();
  return (
    <>
      <ProjectView project={asProject(p)} next={null} />
      <p className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-full bg-espresso-deep px-5 py-2.5 text-small whitespace-nowrap text-ivory shadow-lg">
        Preview, only you can see this
        <Link href={`/owner/projects/${p.slug}`} className="underline underline-offset-4">
          Back to editing
        </Link>
      </p>
    </>
  );
}
