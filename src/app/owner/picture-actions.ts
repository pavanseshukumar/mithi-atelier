"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { findSlot } from "@/content/picture-slots";
import { requireOwner } from "@/lib/server/auth";
import { checkDrivePicture, type DriveCheck } from "@/lib/server/drive-check";
import { PICTURES_TAG, readPictureChanges, savePictureChange } from "@/lib/server/pictures";

/** Is this Drive file a picture that everyone can see? */
export async function checkPictureAction(id: string): Promise<DriveCheck> {
  await requireOwner();
  return checkDrivePicture(String(id));
}

export type PictureFormState = { message?: string };

export async function savePictureAction(slotId: string, _: PictureFormState, form: FormData): Promise<PictureFormState> {
  await requireOwner();
  const slot = findSlot(slotId);
  if (!slot) redirect("/owner/images");
  const alt = String(form.get("alt") ?? "").trim().replace(/\s+/g, " ").slice(0, 250);
  const focusRaw = String(form.get("focus") ?? "");
  const focus = /^(100|\d{1,2})% (100|\d{1,2})%$/.test(focusRaw) ? focusRaw : "50% 50%";
  const driveId = String(form.get("driveId") ?? "");
  if (!driveId && !slot.original) return { message: "Please choose a picture first." };
  if (!alt) return { message: "Please describe the picture in a few words." };

  let drive;
  if (driveId) {
    // checked again here: what the browser sends is not taken on trust
    const known = (await readPictureChanges())[slotId]?.drive;
    const c = known?.id === driveId ? { ok: true as const, ...known } : await checkDrivePicture(driveId);
    if (!c.ok) return { message: c.problem };
    drive = { id: c.id, width: c.width, height: c.height };
  }
  await savePictureChange(slotId, { drive, alt, focus });
  updateTag(PICTURES_TAG);
  redirect(`/owner/images?saved=${slotId}#${slotId}`);
}

export async function restorePictureAction(slotId: string) {
  await requireOwner();
  if (!findSlot(slotId)) redirect("/owner/images");
  await savePictureChange(slotId, null);
  updateTag(PICTURES_TAG);
  redirect(`/owner/images?restored=${slotId}#${slotId}`);
}
