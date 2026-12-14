import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findSlot } from "@/content/picture-slots";
import { requireOwner } from "@/lib/server/auth";
import { applyChange, readPictureChanges } from "@/lib/server/pictures";
import { restorePictureAction } from "../../picture-actions";
import { OwnerFrame } from "../../OwnerFrame";
import { PictureForm } from "./PictureForm";

export const metadata: Metadata = { title: "Change a picture" };

export default async function ImagePage({ params }: PageProps<"/owner/images/[slot]">) {
  const owner = await requireOwner();
  const slot = findSlot((await params).slot);
  if (!slot) notFound();
  const change = (await readPictureChanges())[slot.id];
  const pic = applyChange(slot.original, change);

  return (
    <OwnerFrame active="/owner/images" email={owner.email}>
      <Link href={`/owner/images#${slot.id}`} className="text-small underline underline-offset-4">
        ← All images
      </Link>
      <p className="mt-6 text-small text-taupe">{slot.page}</p>
      <h1 className="serif mt-1 text-[2.2rem] leading-tight">{slot.label}</h1>
      <p className="mt-2 text-small text-taupe">{slot.where}</p>
      <div className="mt-8 max-w-[1000px]">
        <PictureForm
          slotId={slot.id}
          crops={slot.crops}
          minWidth={slot.minWidth}
          initial={pic && { src: pic.src, width: pic.width, height: pic.height, driveId: change?.drive?.id, alt: pic.alt, focus: pic.focus ?? "50% 50%" }}
        />
        {change && (
          <form action={restorePictureAction.bind(null, slot.id)} className="mt-10 border-t border-espresso/15 pt-6">
            <button className="text-small underline underline-offset-4">{slot.original ? "Restore the original picture" : "Remove this picture"}</button>
          </form>
        )}
      </div>
    </OwnerFrame>
  );
}
