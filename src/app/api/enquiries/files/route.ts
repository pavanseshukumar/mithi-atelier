import { partSize, partsOf } from "@/lib/upload";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import { getLead, saveLeadFilePart } from "@/lib/server/leads";

const OPEN_FOR_MS = 2 * 60 * 60 * 1000;
const no = (message: string, status: number) => Response.json({ message }, { status });

/**
 * One piece of a file attached to an enquiry that has just been sent: ?id=&index=&part=, the bytes as the body.
 * The host accepts only a few MB per request, so files travel in pieces. Only what the enquiry itself
 * announced is taken: the long random id is known only to the sender, for a short time, and each piece
 * must have exactly the announced size.
 */
export async function POST(req: Request) {
  if (rateLimited(`files:${clientKey(req)}`, 120)) return no("Too many attempts. Please wait a few minutes.", 429);
  const q = new URL(req.url).searchParams;
  const index = Number(q.get("index") ?? NaN);
  const part = Number(q.get("part") ?? NaN);
  const lead = await getLead(q.get("id") ?? "");
  const file = lead?.files.find((f) => f.index === index);
  if (!lead || !file?.parts || !Number.isInteger(part) || part < 0 || part >= partsOf(file.size)) return no("Not found", 404);
  if (Date.now() - Date.parse(lead.createdAt) > OPEN_FOR_MS) return no("This enquiry no longer accepts files.", 410);

  const expected = partSize(file.size, part);
  if (Number(req.headers.get("content-length") ?? expected) > expected) return no("Unexpected size", 413);
  const data = await req.arrayBuffer();
  if (data.byteLength !== expected) return no("Unexpected size", 422);
  try {
    await saveLeadFilePart(lead.id, index, part, data);
    return Response.json({ ok: true });
  } catch (e) {
    console.error("[enquiries] could not store a file", e);
    return no("The file could not be stored.", 503);
  }
}
