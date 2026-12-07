import { enquiryOptions as o } from "@/content/enquiry";
import { enquirySchema } from "@/lib/enquiry-schema";
import { clientKey, rateLimited } from "@/lib/rate-limit";

/**
 * Start Your Project submissions.
 * Phase 1: validates everything, then answers 503 because storage is not
 * configured yet. Phase 2 stores the enquiry and its files and returns its id.
 */
export async function POST(req: Request) {
  if (rateLimited(clientKey(req))) {
    return Response.json({ message: "Too many attempts. Please wait a few minutes and try again." }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ message: "The form could not be read." }, { status: 400 });
  }

  let raw: unknown;
  try {
    raw = JSON.parse(String(form.get("data") ?? ""));
  } catch {
    return Response.json({ message: "The form could not be read." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return Response.json(
      { message: "Some answers need another look.", issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })) },
      { status: 422 },
    );
  }
  // Honeypot filled: pretend success so the bot moves on, store nothing.
  if (parsed.data.website) return Response.json({ ok: true }, { status: 200 });

  const files = form.getAll("files").filter((f): f is File => f instanceof File);
  if (files.length > o.files.maxFiles) {
    return Response.json({ message: `Please attach no more than ${o.files.maxFiles} files.` }, { status: 422 });
  }
  for (const f of files) {
    if (!o.files.accept.includes(f.type) || f.size > o.files.maxBytes) {
      return Response.json({ message: `"${f.name}" must be a PDF, JPG or PNG under ${o.files.maxBytes / 1024 / 1024} MB.` }, { status: 422 });
    }
  }

  return Response.json(
    {
      code: "storage_not_configured",
      message:
        "Thank you — your answers are complete, but the atelier's enquiry inbox is still being set up, so nothing was sent. Your answers are saved on this device; please try again soon.",
    },
    { status: 503 },
  );
}
