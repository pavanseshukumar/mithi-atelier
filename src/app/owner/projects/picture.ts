import type { EditedPicture } from "@/components/owner/PictureEditor";
import { driveUrl } from "@/lib/drive";
import type { StoredPicture } from "@/lib/project-form";

/** Between a project's stored picture and the one the picture editor works on. Project pictures are always from Drive. */
export const edited = (p: StoredPicture | null): EditedPicture | null => p && { ...p, src: driveUrl(p.driveId) };
export const stored = (p: EditedPicture): StoredPicture => ({ driveId: p.driveId ?? "", width: p.width, height: p.height, alt: p.alt, focus: p.focus });
