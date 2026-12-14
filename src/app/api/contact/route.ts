import { contactSchema } from "@/lib/enquiry-schema";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import { sendEnquiryMails } from "@/lib/server/enquiry-mail";
import { createLead } from "@/lib/server/leads";

/** Short contact form. Each note becomes a lead in the owner dashboard. */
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

  const c = parsed.data;
  try {
    const { id } = await createLead(
      {
        source: "Contact form",
        name: c.name,
        email: c.email,
        notes: c.message,
        phone: "",
        whatsapp: "",
        contactMethod: "Email",
        city: "",
        state: "",
        propertyType: "",
        propertyStatus: "",
        area: null,
        bedrooms: "",
        services: [],
        rooms: [],
        styles: [],
        budget: "",
        startDate: "",
        timeline: "",
        scope: "",
        files: [],
      },
      c.submissionId,
    );
    await sendEnquiryMails(id);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] could not store the message", err);
    return Response.json(
      { message: "The atelier's inbox could not be reached just now, so your message was not sent. Please try again in a few minutes." },
      { status: 503 },
    );
  }
}
