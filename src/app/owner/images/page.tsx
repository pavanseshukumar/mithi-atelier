import type { Metadata } from "next";
import Link from "next/link";
import { Thumb } from "@/components/owner/Thumb";
import { findSlot, pictureSlots } from "@/content/picture-slots";
import { requireOwner } from "@/lib/server/auth";
import { applyChange, readPictureChanges } from "@/lib/server/pictures";
import { Notice, OwnerFrame } from "../OwnerFrame";

export const metadata: Metadata = { title: "Images" };

export default async function ImagesPage({ searchParams }: PageProps<"/owner/images">) {
  const owner = await requireOwner();
  const [sp, changes] = await Promise.all([searchParams, readPictureChanges()]);
  const pages = Array.from(new Set(pictureSlots.map((s) => s.page)));
  const named = (v: string | string[] | undefined) => (typeof v === "string" ? findSlot(v)?.label : undefined);
  const saved = named(sp.saved);
  const restored = named(sp.restored);

  return (
    <OwnerFrame active="/owner/images" email={owner.email}>
      {saved && <Notice>“{saved}” is saved. The website shows it from now on; refresh the page there to see it.</Notice>}
      {restored && <Notice>“{restored}” is back to the original.</Notice>}
      <h1 className="serif text-[2.4rem] leading-none">Images</h1>
      <p className="mt-4 max-w-[70ch] text-small text-taupe">
        Every picture on the website, by page. Choose one to replace it with a picture from Google Drive. Keep those files in one Drive folder, shared as
        “Anyone with the link”: if a file is deleted or made private, it disappears from the website too. Project pictures are not listed here.
      </p>
      {pages.map((page) => (
        <section key={page} className="mt-10" aria-label={page}>
          <h2 className="border-b border-espresso/15 pb-2 text-small font-semibold uppercase tracking-[0.12em] text-taupe">{page}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-5">
            {pictureSlots
              .filter((s) => s.page === page)
              .map((s) => {
                const pic = applyChange(s.original, changes[s.id]);
                return (
                  <li key={s.id} id={s.id} className="scroll-mt-28">
                    <Link href={`/owner/images/${s.id}`} className="group block">
                      <span className="block border border-espresso/10 bg-white/60 p-2 transition-colors group-hover:border-espresso/50">
                        {pic ? (
                          <Thumb src={pic.src.replace("=w2400", "=w600")} focus={pic.focus} ratio="4 / 5" />
                        ) : (
                          <span className="grid aspect-[4/5] place-items-center bg-stone/20 text-small text-taupe">No picture yet</span>
                        )}
                      </span>
                      <span className="mt-2.5 block text-small font-medium underline-offset-4 group-hover:underline">{s.label}</span>
                      <span className="mt-0.5 block text-[0.8rem] leading-snug text-taupe">{s.where}</span>
                      {changes[s.id] && <span className="mt-1.5 inline-block rounded-sm bg-espresso px-1.5 py-0.5 text-[0.7rem] font-medium text-ivory">Yours</span>}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </OwnerFrame>
  );
}
