import { contactSchema } from "@/lib/enquiry-schema";
import { clientKey, rateLimited } from "@/lib/rate-limit";

/** Short contact form. Phase 1: validates, then 503 until storage exists (Phase 2). */
export async function POST(req: Request) {
  if (rateLimited(clientKey(req))) {
    return Response.json({ message: "Too many attempts. Please wait a few minutes and try again." }, { status: 429 });
  }
  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { message: "Some answers need another look.", issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })) },
      { status: 422 },
    );
  }
  if (parsed.data.website) return Response.json({ ok: true });
  return Response.json(
    {
      code: "storage_not_configured",
      message: "Thank you — the atelier's inbox is still being set up, so your message was not sent yet. Please try again soon.",
    },
    { status: 503 },
  );
}
