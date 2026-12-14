import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { areaUnits, countries } from "@/content/countries";
import { enquiryOptions as o, indianStates } from "@/content/enquiry";
import { leadRef, leadStatuses } from "@/content/leads";
import { requireOwner } from "@/lib/server/auth";
import { getMailState } from "@/lib/server/enquiry-mail";
import { arrivedFiles, getLead, type MailOutcome, type MailState } from "@/lib/server/leads";
import { mailStatus } from "@/lib/server/mail";
import { getBudgetOptions } from "@/lib/server/options";
import { phoneDigits, showPhone } from "@/lib/global";
import { monthName } from "@/lib/month";
import { formatIST, leadCountry } from "@/lib/server/lead-filters";
import { retryMailAction, setArchivedAction, updateDetailsAction, updateFollowUpAction } from "../../actions";
import { Notice, OwnerFrame, StatusPill } from "../../OwnerFrame";

export const metadata: Metadata = { title: "Enquiry" };

const savedNote: Record<string, string> = {
  "follow-up": "Status, follow-up date and notes saved.",
  details: "Enquiry details saved.",
  restored: "The enquiry is back in the active list.",
  mail: "The emails for this enquiry have been sent.",
  "mail-failed": "Not everything could be sent. Settings has a test that shows what is wrong.",
};

/** The stored value stays selectable even when it is no longer one of the current options. */
const withCurrent = (options: readonly string[], current: string) => (current && !options.includes(current) ? [current, ...options] : [...options]);

export default async function EnquiryPage({ params, searchParams }: PageProps<"/owner/enquiries/[id]">) {
  const owner = await requireOwner();
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const [lead, budgets] = await Promise.all([getLead(id), getBudgetOptions()]);
  if (!lead) notFound();
  const [arrived, mail] = await Promise.all([arrivedFiles(lead), getMailState(lead)]);
  const mailOn = mailStatus().configured;
  const saved = typeof sp.saved === "string" ? savedNote[sp.saved] : undefined;
  const serviceOptions = Array.from(new Set([...o.requirements.map((r) => r.label), ...lead.services]));

  return (
    <OwnerFrame active="/owner/enquiries" email={owner.email}>
      <Link href="/owner/enquiries" className="text-small underline underline-offset-4">
        ← All enquiries
      </Link>
      {saved && (
        <div className="mt-6">
          <Notice tone={sp.saved === "mail-failed" ? "warn" : "ok"}>{saved}</Notice>
        </div>
      )}
      {lead.archived && (
        <div className="mt-6">
          <Notice tone="warn">This enquiry is archived. It is hidden from the overview and the active list.</Notice>
        </div>
      )}

      <header className="mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-espresso/15 pb-6">
        <div>
          <p className="text-small text-taupe">
            {leadRef(lead.id)} · {lead.source} · Received {formatIST(lead.createdAt)}
          </p>
          <h1 className="serif mt-2 text-[2.6rem] leading-none">{lead.name}</h1>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-small">
            {lead.email && (
              <a className="underline underline-offset-4" href={`mailto:${lead.email}`}>
                {lead.email}
              </a>
            )}
            {lead.phone && (
              <a className="underline underline-offset-4" href={`tel:+${phoneDigits(lead.phone)}`}>
                {showPhone(lead.phone)}
              </a>
            )}
            {(lead.whatsapp || lead.phone) && (
              <a className="underline underline-offset-4" href={`https://wa.me/${phoneDigits(lead.whatsapp || lead.phone)}`} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            )}
          </div>
        </div>
        <StatusPill status={lead.status} />
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        {/* Follow-up: the part used most, first */}
        <section aria-labelledby="fu-title">
          <h2 id="fu-title" className="text-small font-semibold uppercase tracking-[0.12em] text-taupe">
            Follow-up · private
          </h2>
          <form action={updateFollowUpAction.bind(null, lead.id)} className="mt-4 grid gap-4 border border-espresso/15 bg-white/50 p-5">
            <Label text="Lead status">
              <select name="status" defaultValue={lead.status} className="owner-field">
                {leadStatuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Label>
            <Label text="Follow-up date (IST)">
              <input type="date" name="followUpDate" defaultValue={lead.followUpDate} className="owner-field" />
            </Label>
            <Label text="Private notes" hint="Only you see these. Never shown to the customer.">
              <textarea name="ownerNotes" defaultValue={lead.ownerNotes} rows={8} className="owner-field" />
            </Label>
            <div>
              <button className="owner-btn owner-btn-solid">Save follow-up</button>
            </div>
          </form>

          <h2 className="mt-10 text-small font-semibold uppercase tracking-[0.12em] text-taupe">Also from the enquiry</h2>
          <dl className="mt-3 divide-y divide-espresso/10 border-y border-espresso/10 text-small">
            <Row label="Preferred contact">{lead.contactMethod}</Row>
            <Row label="Their time zone">{lead.timeZone && `${lead.timeZone.replace(/_/g, " ")}, now ${clockIn(lead.timeZone)}`}</Row>
            <Row label="Property status">{lead.propertyStatus}</Row>
            <Row label="Bedrooms">{lead.bedrooms}</Row>
            <Row label="Rooms">{lead.rooms.join(", ")}</Row>
            <Row label="Styles">{lead.styles.join(", ")}</Row>
            <Row label="Preferred start">{monthName(lead.startDate)}</Row>
            <Row label="Type of support">{lead.scope}</Row>
            <Row label="Attachments">
              {lead.files.length > 0 && (
                <ul className="grid gap-1">
                  {lead.files.map((f) => (
                    <li key={f.index}>
                      {arrived.has(f.index) ? (
                        <a className="break-words underline underline-offset-4" href={`/owner/enquiries/${lead.id}/files/${f.index}`} target="_blank" rel="noreferrer">
                          {f.name}
                        </a>
                      ) : (
                        <span className="break-words">{f.name}</span>
                      )}{" "}
                      <span className="text-taupe">{arrived.has(f.index) ? `(${fileSize(f.size)})` : "(did not arrive completely; please ask for it)"}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Row>
            <Row label="Emails">
              <MailNote mail={mail} on={mailOn} />
              {mailOn && (!mail.alert?.ok || (lead.email && !mail.confirmation?.ok)) && (
                <form action={retryMailAction.bind(null, lead.id)} className="mt-1">
                  <button className="underline underline-offset-4">{mail.alert || mail.confirmation ? "Try again" : "Send them now"}</button>
                </form>
              )}
            </Row>
            <Row label="Last updated">{formatIST(lead.updatedAt)}</Row>
          </dl>

          <form action={setArchivedAction.bind(null, lead.id, !lead.archived)} className="mt-8">
            <button className="owner-btn owner-btn-line">{lead.archived ? "Restore to active list" : "Archive this enquiry"}</button>
            {!lead.archived && <p className="mt-2 text-[0.8rem] text-taupe">Archiving hides it from the lists and counts. Nothing is deleted.</p>}
          </form>
        </section>

        {/* The customer's details, editable */}
        <section aria-labelledby="details-title">
          <h2 id="details-title" className="text-small font-semibold uppercase tracking-[0.12em] text-taupe">
            Enquiry details
          </h2>
          <form action={updateDetailsAction.bind(null, lead.id)} className="mt-4 grid gap-4 border border-espresso/15 bg-white/50 p-5 sm:grid-cols-2">
            <Label text="Customer name">
              <input name="name" defaultValue={lead.name} required className="owner-field" />
            </Label>
            <Label text="Email address">
              <input name="email" type="email" defaultValue={lead.email} className="owner-field" />
            </Label>
            <Label text="Phone number" hint="With country code, e.g. +91">
              <input name="phone" inputMode="tel" defaultValue={showPhone(lead.phone)} className="owner-field" />
            </Label>
            <Label text="WhatsApp" hint="With country code, e.g. +91">
              <input name="whatsapp" inputMode="tel" defaultValue={showPhone(lead.whatsapp)} className="owner-field" />
            </Label>
            <Label text="Project country">
              <select name="country" defaultValue={leadCountry(lead)} className="owner-field">
                <option value="">—</option>
                {countries.map((c) => (
                  <option key={c.code}>{c.name}</option>
                ))}
              </select>
            </Label>
            <Label text="Project city">
              <input name="city" defaultValue={lead.city} className="owner-field" />
            </Label>
            <Label text="State / region">
              <input name="state" list="states" defaultValue={lead.state} className="owner-field" />
              <datalist id="states">
                {indianStates.map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
            </Label>
            <Label text="Property type">
              <select name="propertyType" defaultValue={lead.propertyType} className="owner-field">
                <option value="">—</option>
                {withCurrent(o.propertyTypes, lead.propertyType).map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Label>
            <div className="grid grid-cols-[1fr_6rem] items-end gap-2">
              <Label text="Approximate area">
                <input name="area" inputMode="numeric" defaultValue={lead.area ?? ""} className="owner-field" />
              </Label>
              <select name="areaUnit" aria-label="Area unit" defaultValue={lead.areaUnit ?? "sq ft"} className="owner-field">
                {areaUnits.map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </select>
            </div>
            <Label text="Estimated budget">
              <select name="budget" defaultValue={lead.budget} className="owner-field">
                <option value="">—</option>
                {withCurrent(budgets, lead.budget).map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Label>
            <Label text="Expected timeline">
              <select name="timeline" defaultValue={lead.timeline} className="owner-field">
                <option value="">—</option>
                {withCurrent(o.timelines, lead.timeline).map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Label>
            <fieldset className="sm:col-span-2">
              <legend className="text-small font-medium">Required services</legend>
              <div className="mt-2 grid gap-x-4 gap-y-1 sm:grid-cols-2">
                {serviceOptions.map((s) => (
                  <label key={s} className="flex items-center gap-2 text-small">
                    <input type="checkbox" name="services" value={s} defaultChecked={lead.services.includes(s)} />
                    {s}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="sm:col-span-2">
              <Label text={lead.source === "Contact form" ? "Message / additional requirements" : "Additional requirements"}>
                <textarea name="notes" defaultValue={lead.notes} rows={6} className="owner-field" />
              </Label>
            </div>
            <div className="sm:col-span-2">
              <button className="owner-btn owner-btn-solid">Save details</button>
            </div>
          </form>
        </section>
      </div>
    </OwnerFrame>
  );
}

/** "3:40 pm" where the customer is. */
function clockIn(timeZone: string) {
  return new Intl.DateTimeFormat("en-IN", { timeZone, hour: "numeric", minute: "2-digit", hour12: true, weekday: "short" }).format(new Date());
}

const fileSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

const mailProblem: Record<NonNullable<MailOutcome["reason"]>, string> = {
  "not-configured": "not sent, email is not set up",
  "sign-in": "not sent, Gmail refused the sign-in",
  refused: "not sent, the address was refused",
  network: "not sent, the mail provider did not answer in time",
  held: "held back, several already went to this address today",
  interrupted: "still sending, or stopped before it was finished",
};

function MailNote({ mail, on }: { mail: MailState; on: boolean }) {
  if (!mail.alert && !mail.confirmation) return on ? "None sent for this enquiry" : "Not set up";
  const say = (m?: MailOutcome) => (!m ? "not sent" : m.ok ? "sent" : m.reason ? mailProblem[m.reason] : "not sent");
  return (
    <>
      <span className="block">Alert to you: {say(mail.alert)}</span>
      <span className="block">Confirmation to customer: {say(mail.confirmation)}</span>
    </>
  );
}

function Label({ text, hint, children }: { text: string; hint?: string; children: ReactNode }) {
  return (
    <label className="grid gap-1 text-small font-medium">
      {text}
      {hint && <span className="font-normal text-taupe">{hint}</span>}
      {children}
    </label>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[9rem_1fr] gap-4 py-2.5">
      <dt className="text-taupe">{label}</dt>
      <dd>{children || "—"}</dd>
    </div>
  );
}
