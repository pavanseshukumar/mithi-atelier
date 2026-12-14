import { clientKey, rateLimited } from "@/lib/rate-limit";
import { getMailState, sendEnquiryMail } from "@/lib/server/enquiry-mail";
import { getLead } from "@/lib/server/leads";

const OPEN_FOR_MS = 2 * 60 * 60 * 1000;

/**
 * Sends one email about an enquiry that has just been stored: ?id=&kind=alert|confirmation.
 * The browser asks for each on its own, after the form has already said thank you, so a slow or
 * failing mail provider can neither hold up the form nor take the other email down with it.
 * Each is sent once; only the owner can repeat a failed one, from the dashboard.
 */
export async function POST(req: Request) {
  if (rateLimited(`notify:${clientKey(req)}`, 30)) return Response.json({ ok: false }, { status: 429 });
  const q = new URL(req.url).searchParams;
  const kind = q.get("kind");
  if (kind !== "alert" && kind !== "confirmation") return Response.json({ ok: false }, { status: 400 });
  const lead = await getLead(q.get("id") ?? "");
  if (!lead || Date.now() - Date.parse(lead.createdAt) > OPEN_FOR_MS) return Response.json({ ok: false }, { status: 404 });
  await sendEnquiryMail(lead, kind);
  // only a short code ("held", "sign-in"…), so a problem on the live site can be seen without the server's log
  const outcome = (await getMailState(lead))[kind];
  return Response.json({ ok: true, sent: outcome?.ok ?? false, reason: outcome ? outcome.reason : "not-configured" });
}
