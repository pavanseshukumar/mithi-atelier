import { currentOwner } from "@/lib/server/auth";
import { getLead, openLeadFile } from "@/lib/server/leads";

/** A file the customer attached. Owner only, never cached. */
export async function GET(_req: Request, ctx: RouteContext<"/owner/enquiries/[id]/files/[index]">) {
  if (!(await currentOwner())) return new Response("Sign in required", { status: 401 });
  const { id, index } = await ctx.params;
  const n = Number(index);
  const lead = await getLead(id);
  const meta = lead?.files.find((f) => f.index === n);
  const file = lead && meta ? await openLeadFile(lead, meta) : null;
  if (!meta || !file) return new Response("Not found", { status: 404 });
  const safeName = meta.name.replace(/[^\w.\- ()]/g, "_");
  return new Response(file, {
    headers: {
      // only the types the form accepts; anything else downloads as plain bytes
      "content-type": ["application/pdf", "image/jpeg", "image/png"].includes(meta.type) ? meta.type : "application/octet-stream",
      "content-disposition": `inline; filename="${safeName}"`,
      "x-content-type-options": "nosniff",
      "cache-control": "private, no-store",
    },
  });
}
