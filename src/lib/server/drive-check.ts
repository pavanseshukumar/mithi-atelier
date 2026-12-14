import "server-only";
import { driveUrl, isDriveId } from "@/lib/drive";

export type DriveCheck = { ok: true; id: string; width: number; height: number } | { ok: false; problem: string };

/**
 * Asks Google for the picture as a stranger would, so "works for me" because the owner is signed in
 * to Drive never passes. Reads its size from the file itself.
 */
export async function checkDrivePicture(id: string): Promise<DriveCheck> {
  if (!isDriveId(id)) return { ok: false, problem: "No picture was found in that link." };
  try {
    // only ever this one host: the id is checked above and redirects are not followed
    const res = await fetch(driveUrl(id), { redirect: "manual", cache: "no-store", signal: AbortSignal.timeout(15_000) });
    const type = res.headers.get("content-type") ?? "";
    if (res.status === 429) return { ok: false, problem: "Google is busy with too many requests. Please try again in a few minutes." };
    if (res.status !== 200 || !type.startsWith("image/")) {
      return { ok: false, problem: "The picture can't be opened. In Drive: right-click it → Share → General access → “Anyone with the link”. Please also check that it is a picture." };
    }
    const size = imageSize(Buffer.from(await res.arrayBuffer()));
    if (!size) return { ok: false, problem: "This kind of picture can't be read. Please use a JPG, PNG or WebP." };
    return { ok: true, id, ...size };
  } catch {
    return { ok: false, problem: "Google Drive did not answer. Please try again in a moment." };
  }
}

/** Width and height from the header of a PNG, JPEG or WebP. */
export function imageSize(b: Buffer): { width: number; height: number } | null {
  try {
    if (b.toString("latin1", 1, 4) === "PNG") return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") {
      const kind = b.toString("latin1", 12, 16);
      if (kind === "VP8X") return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
      if (kind === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
      if (kind === "VP8L") {
        const n = b.readUInt32LE(21);
        return { width: (n & 0x3fff) + 1, height: ((n >> 14) & 0x3fff) + 1 };
      }
      return null;
    }
    if (b.readUInt16BE(0) === 0xffd8) {
      let i = 2;
      while (i < b.length) {
        const marker = b.readUInt16BE(i);
        if (marker >> 8 !== 0xff) return null;
        const m = marker & 0xff;
        // the frame headers; C4, C8 and CC in the same range are something else
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
  } catch {}
  return null;
}
