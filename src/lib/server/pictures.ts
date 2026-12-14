import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { pictureSlots } from "@/content/picture-slots";
import type { Picture } from "@/content/site";
import { driveUrl } from "@/lib/drive";
import { SHELL_STALE } from "./cache";
import { store } from "./store";

const KEY = "content/pictures";
export const PICTURES_TAG = "site-pictures";

/** What the owner changed about one place. Without `drive` it is still the original picture, framed or described anew. */
export type PictureChange = { drive?: { id: string; width: number; height: number }; alt: string; focus: string; updatedAt: string };
type Changes = Record<string, PictureChange>;

export async function readPictureChanges(): Promise<Changes> {
  return (await (await store()).getJSON<Changes>(KEY)) ?? {};
}

export async function savePictureChange(slot: string, change: Omit<PictureChange, "updatedAt"> | null): Promise<void> {
  const all = await readPictureChanges();
  if (change) all[slot] = { ...change, updatedAt: new Date().toISOString() };
  else delete all[slot];
  await (await store()).setJSON(KEY, all);
}

export function applyChange(original: Picture | null, change?: PictureChange): Picture | null {
  if (!change) return original;
  const base = change.drive ? { src: driveUrl(change.drive.id), width: change.drive.width, height: change.drive.height } : original;
  return base && { src: base.src, width: base.width, height: base.height, alt: change.alt || original?.alt || "", focus: change.focus };
}

/** The pictures as the site should show them now, by the id of their place. Pages are built with it and renewed when the owner saves. */
export async function getSitePictures(): Promise<Record<string, Picture | null>> {
  "use cache";
  cacheTag(PICTURES_TAG);
  let changes: Changes = {};
  try {
    changes = await readPictureChanges();
    cacheLife({ stale: SHELL_STALE, revalidate: 900, expire: 30 * 24 * 3600 });
  } catch (e) {
    // the owner's pictures are out of reach, as they may be while the site is being built on the host:
    // show the originals, and look again as soon as the page is asked for
    console.warn("[pictures] could not be read, using the originals:", e instanceof Error ? e.name : e);
    cacheLife({ stale: SHELL_STALE, revalidate: 1, expire: 30 * 24 * 3600 });
  }
  return Object.fromEntries(pictureSlots.map((s) => [s.id, applyChange(s.original, changes[s.id])]));
}

/** One picture that always exists: places with an original never come back empty. */
export async function sitePicture(id: string): Promise<Picture> {
  const p = (await getSitePictures())[id];
  if (!p) throw new Error(`No picture for "${id}"`);
  return p;
}
