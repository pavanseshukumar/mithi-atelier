import { enquiryOptions as o } from "@/content/enquiry";
import { enquirySchema, missingState } from "@/lib/enquiry-schema";
import { isForeignBudget } from "@/lib/global";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import { getBudgetOptions } from "@/lib/server/options";
import { createLead, saveLeadFiles, updateLead } from "@/lib/server/leads";

/** Start Your Project submissions: validated, then stored as a lead for the owner dashboard. */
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

  const e = parsed.data;
  const noState = missingState(e.country, e.state);
  if (noState) {
    return Response.json({ message: "Some answers need another look.", issues: [{ path: "state", message: noState }] }, { status: 422 });
  }
  if (!isForeignBudget(e.budget) && !(await getBudgetOptions()).includes(e.budget)) {
    return Response.json(
      { message: "Some answers need another look.", issues: [{ path: "budget", message: "Please choose your budget again: the ranges have been updated." }] },
      { status: 422 },
    );
  }

  const label = Object.fromEntries(o.requirements.map((r) => [r.value, r.label]));
  try {
    const { created, id } = await createLead(
      {
        source: "Start Your Project form",
        name: e.name,
        email: e.email,
        phone: e.phone,
        whatsapp: e.whatsapp ?? "",
        contactMethod: e.contactMethod,
        timeZone: e.timeZone ?? "",
        country: e.country,
        city: e.city,
        state: e.state ?? "",
        propertyType: e.propertyType,
        propertyStatus: e.propertyStatus,
        area: typeof e.size === "number" ? Math.round(e.size) : null,
        areaUnit: e.sizeUnit ?? "sq ft",
        bedrooms: e.bedrooms ?? "",
        services: e.requirements.map((r) => label[r] ?? r),
        rooms: e.rooms ?? [],
        styles: e.styles ?? [],
        budget: e.budget,
        startDate: e.startDate ?? "",
        timeline: e.timeline ?? "",
        scope: e.scope ?? "",
        notes: e.notes ?? "",
      },
      e.submissionId,
    );
    // a retry of a submission that already arrived is answered the same way, and stores nothing new
    if (created && files.length) await updateLead(id, { files: await saveLeadFiles(id, files) });
    return Response.json({ ok: true, enquiryId: id }, { status: created ? 201 : 200 });
  } catch (err) {
    console.error("[enquiries] could not store the enquiry", err);
    return Response.json(
      {
        message:
          "Your answers are complete, but the atelier's inbox could not be reached just now, so nothing was sent. Your answers are saved on this device; please try again in a few minutes.",
      },
      { status: 503 },
    );
  }
}
