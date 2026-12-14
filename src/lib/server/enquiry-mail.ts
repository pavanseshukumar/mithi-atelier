import "server-only";
import { enquiryOptions as o } from "@/content/enquiry";
import { leadRef } from "@/content/leads";
import { brand } from "@/content/site";
import { showPhone } from "@/lib/global";
import { monthName } from "@/lib/month";
import { leadCountry } from "./lead-filters";
import { getLead, type Lead, type MailOutcome, type MailState } from "./leads";
import { countAutoReply, mailStatus, mayAutoReply, publicUrl, sendAlert, sendMail } from "./mail";
import { store } from "./store";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

/** Mail programs ignore stylesheets and much of modern CSS, so this is a plain table with inline styles. */
function layout(body: string, footer: string): string {
  const url = publicUrl();
  const logo = url.startsWith("https://") ? `<img src="${url}/logo-mark.png" width="53" height="72" alt="" style="display:block;margin:0 auto 14px;border:0">` : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#F1EDE5;color:#493b30;font-family:Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F1EDE5"><tr><td align="center" style="padding:36px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
<tr><td align="center" style="padding-bottom:26px">${logo}<span style="font-family:Georgia,'Times New Roman',serif;font-size:21px;letter-spacing:1.5px">${esc(brand.name)}</span></td></tr>
<tr><td style="background:#ffffff;border:1px solid #ded6c9;padding:32px 28px">${body}</td></tr>
<tr><td align="center" style="padding:22px 12px;font-size:13px;color:#7d6c5d">${footer}</td></tr>
</table></td></tr></table></body></html>`;
}

const heading = (s: string) => `<h1 style="margin:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:27px;line-height:1.2">${esc(s)}</h1>`;
const para = (s: string) => `<p style="margin:0 0 16px">${esc(s)}</p>`;

/** A first name fit for a greeting. Anything that could be a link or a message is left out: this goes to whatever address was typed. */
function firstName(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? "";
  return /^[\p{L}\p{M}'’-]{1,30}$/u.test(first) ? first : "";
}

/** To the customer. Nothing they typed is repeated beyond a first name, so the form cannot be used to send messages to others. */
function confirmation(l: Lead) {
  const ref = leadRef(l.id);
  const name = firstName(l.name);
  const hello = name ? `Thank you, ${name}.` : "Thank you.";
  const project = l.source === "Start Your Project form";
  const lines = [
    project ? o.thankYou : `Thank you for writing to ${brand.name}. Your message has reached us, and we will reply to this address.`,
    `Your reference is ${ref}. If you would like to add anything, simply reply to this email and keep the reference in the subject.`,
  ];
  const footer = `You are receiving this because this address was entered in a form on our website. If that was not you, please ignore this email.`;
  return {
    subject: `${project ? "We have received your enquiry" : "We have received your message"} [${ref}]`,
    text: `${hello}\n\n${lines.join("\n\n")}\n\n${brand.name}\n${brand.tagline}\n${publicUrl()}\n\n--\n${footer}\n`,
    html: layout(heading(hello) + lines.map(para).join("") + `<p style="margin:24px 0 0;font-family:Georgia,serif;font-style:italic">${esc(brand.tagline)}</p>`, esc(footer)),
  };
}

/** To the owner: the enquiry at a glance, and the way into the dashboard. */
function alert(l: Lead) {
  const ref = leadRef(l.id);
  const place = [l.city, l.state, leadCountry(l)].filter(Boolean).join(", ");
  const rows = (
    [
      ["Email", l.email],
      ["Phone", showPhone(l.phone)],
      ["WhatsApp", showPhone(l.whatsapp)],
      ["Prefers", l.source === "Contact form" ? "" : l.contactMethod],
      ["Home", [l.propertyType, place].filter(Boolean).join(" · ")],
      ["Looking for", l.services.join(", ")],
      ["Budget", l.budget],
      ["Start", monthName(l.startDate)],
      ["Timeline", l.timeline],
      ["Support", l.scope],
      ["Files", l.files.map((f) => f.name).join(", ")],
      [l.source === "Contact form" ? "Message" : "Notes", l.notes],
    ] as [string, string][]
  ).filter(([, v]) => v);
  const link = `${publicUrl()}/owner/enquiries/${l.id}`;
  const title = l.source === "Contact form" ? "New message" : "New project enquiry";
  const footer = "Replying to this email writes straight to the customer.";
  return {
    subject: oneLine(`${title}: ${l.name}${place ? `, ${place}` : ""} [${ref}]`).slice(0, 180),
    // a comma or quote in the name is encoded by the mail library
    replyTo: { name: oneLine(l.name), address: l.email },
    text: `${title} from ${l.name}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nOpen it in the dashboard:\n${link}\n\n${footer}\n`,
    html: layout(
      heading(`${title} from ${l.name}`) +
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px">${rows
          .map(
            ([k, v]) =>
              `<tr><td valign="top" style="padding:8px 14px 8px 0;border-top:1px solid #ece6db;color:#7d6c5d;width:92px">${esc(k)}</td><td valign="top" style="padding:8px 0;border-top:1px solid #ece6db">${esc(v).replace(/\r?\n/g, "<br>")}</td></tr>`,
          )
          .join("")}</table>` +
        `<p style="margin:26px 0 0"><a href="${esc(link)}" style="display:inline-block;background:#493b30;color:#F1EDE5;text-decoration:none;padding:13px 24px;border-radius:999px;font-size:14px">Open in the dashboard</a></p>`,
      esc(footer),
    ),
  };
}

export type MailKind = "alert" | "confirmation";
const mailKey = (id: string, kind: MailKind) => `enquiry-mail/${id}/${kind}`;

/** What was emailed about a lead. Kept beside the lead, not in it, so that it never overwrites an edit by the owner. */
export async function getMailState(lead: Lead): Promise<MailState> {
  const s = await store();
  const [alert, confirmation] = await Promise.all([
    s.getJSON<MailOutcome>(mailKey(lead.id, "alert")),
    s.getJSON<MailOutcome>(mailKey(lead.id, "confirmation")),
  ]);
  return { alert: alert ?? lead.mail?.alert, confirmation: confirmation ?? lead.mail?.confirmation };
}

async function deliver(l: Lead, kind: MailKind, byOwner: boolean): Promise<MailOutcome> {
  const at = new Date().toISOString();
  // the limit is against strangers misusing the form; the owner may always send
  if (kind === "confirmation" && !byOwner && !(await mayAutoReply(l.email))) return { ok: false, at, reason: "held" };
  const r = kind === "alert" ? await sendAlert(alert(l)) : await sendMail({ to: l.email, ...confirmation(l), auto: "auto-replied" });
  if (r.ok && kind === "confirmation") await countAutoReply(l.email).catch((e) => console.error("[mail] could not count", e));
  if (r.ok) console.log(`[mail] ${kind} accepted by the mail provider`);
  return r.ok ? { ok: true, at, messageId: r.messageId } : { ok: false, at, reason: r.reason };
}

/**
 * Sends one email about a lead and notes the outcome. It is first noted as interrupted, so if the
 * server is stopped midway the dashboard says so. Unless `again`, a second request does nothing. Never throws.
 */
export async function sendEnquiryMail(l: Lead, kind: MailKind, again = false): Promise<void> {
  try {
    if (!mailStatus().configured || (kind === "confirmation" && !l.email)) return;
    const s = await store();
    const key = mailKey(l.id, kind);
    const started: MailOutcome = { ok: false, at: new Date().toISOString(), reason: "interrupted" };
    if (!(await s.setJSON(key, started, { onlyIfNew: !again }))) return;
    await s.setJSON(key, await deliver(l, kind, again));
  } catch (e) {
    console.error(`[mail] ${kind} failed`, e);
  }
}

/** For the owner: tries again whatever did not go out, and never repeats what did. True if all is sent now. */
export async function retryEnquiryMails(id: string): Promise<boolean> {
  const l = await getLead(id);
  if (!l) return false;
  const before = await getMailState(l);
  await Promise.all((["alert", "confirmation"] as const).filter((k) => !before[k]?.ok).map((k) => sendEnquiryMail(l, k, true)));
  const now = await getMailState(l);
  return Boolean(now.alert?.ok && (now.confirmation?.ok || !l.email));
}

/** From the settings page, to see that everything is in order. */
export async function sendTestMail() {
  const line = "If you can read this, the website can send email. New enquiries will arrive here.";
  return sendAlert({ subject: `${brand.name}: test email`, text: `${line}\n`, html: layout(heading("Email is working") + para(line), esc(publicUrl())) });
}
