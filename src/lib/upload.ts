/** Files are sent in pieces: the host takes about 4.5 MB of binary data per request. */
export const PART_BYTES = 3 * 1024 * 1024;
export const partsOf = (size: number) => Math.max(1, Math.ceil(size / PART_BYTES));
export const partSize = (size: number, part: number) => Math.min(PART_BYTES, size - part * PART_BYTES);

/** Sends one file to an enquiry, trying each piece up to three times. False if it did not all arrive. */
export async function uploadFile(id: string, index: number, file: File): Promise<boolean> {
  for (let part = 0; part < partsOf(file.size); part++) {
    const body = file.slice(part * PART_BYTES, (part + 1) * PART_BYTES);
    let ok = false;
    for (let attempt = 0; attempt < 3 && !ok; attempt++) {
      if (attempt) await new Promise((r) => setTimeout(r, 800 * attempt));
      try {
        const res = await fetch(`/api/enquiries/files?id=${id}&index=${index}&part=${part}`, { method: "POST", body, headers: { "content-type": "application/octet-stream" } });
        ok = res.ok;
        if (!ok && res.status < 500) break; // refused: asking again will not help
      } catch {}
    }
    if (!ok) return false;
  }
  return true;
}
