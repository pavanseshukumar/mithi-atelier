import type { Metadata } from "next";
import Link from "next/link";
import { leadRef } from "@/content/leads";
import { requireOwner } from "@/lib/server/auth";
import { listLeads } from "@/lib/server/leads";
import { followUpDue, followUpPending, formatDay, formatIST, istDay } from "@/lib/server/lead-filters";
import { OwnerFrame, StatusPill } from "./OwnerFrame";

export const metadata: Metadata = { title: "Overview" };

export default async function OwnerOverview() {
  const owner = await requireOwner();
  const leads = await listLeads();
  const active = leads.filter((l) => !l.archived);
  const today = istDay();
  const count = (s: string) => active.filter((l) => l.status === s).length;
  const followUps = active.filter(followUpPending);
  const due = active.filter((l) => followUpDue(l, today)).sort((a, b) => a.followUpDate.localeCompare(b.followUpDate));

  const metrics = [
    { label: "Total enquiries", value: active.length, href: "/owner/enquiries" },
    { label: "New enquiries", value: count("New Enquiry"), href: "/owner/enquiries?status=New+Enquiry" },
    { label: "Follow-ups pending", value: followUps.length, href: "/owner/enquiries?followUp=pending", note: due.length ? `${due.length} due today or overdue` : undefined },
    { label: "Consultations scheduled", value: count("Consultation Scheduled"), href: "/owner/enquiries?status=Consultation+Scheduled" },
    { label: "Converted clients", value: count("Converted"), href: "/owner/enquiries?status=Converted" },
  ];

  return (
    <OwnerFrame active="/owner" email={owner.email}>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="serif text-[2.4rem] leading-none">Overview</h1>
        <p className="text-small text-taupe">Today in India: {formatDay(today)} (IST)</p>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {metrics.map((m) => (
          <li key={m.label}>
            <Link href={m.href} className="block h-full border border-espresso/15 bg-white/60 p-5 transition-colors hover:border-espresso/40">
              <span className="block text-small text-taupe">{m.label}</span>
              <span className="serif mt-2 block text-[2.6rem] leading-none">{m.value}</span>
              {m.note && <span className="mt-2 block text-[0.8rem] font-medium text-[#8a5a24]">{m.note}</span>}
            </Link>
          </li>
        ))}
      </ul>

      {due.length > 0 && (
        <section className="mt-12" aria-labelledby="due-title">
          <h2 id="due-title" className="text-small font-semibold uppercase tracking-[0.12em] text-taupe">
            Follow-ups due
          </h2>
          <ul className="mt-3 divide-y divide-espresso/10 border-y border-espresso/10">
            {due.slice(0, 8).map((l) => (
              <li key={l.id}>
                <Link href={`/owner/enquiries/${l.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3 hover:bg-white/50">
                  <span className={`text-small font-medium ${l.followUpDate < today ? "text-[#8a3324]" : ""}`}>{formatDay(l.followUpDate)}</span>
                  <span className="font-medium">{l.name}</span>
                  <StatusPill status={l.status} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12" aria-labelledby="recent-title">
        <div className="flex items-baseline justify-between">
          <h2 id="recent-title" className="text-small font-semibold uppercase tracking-[0.12em] text-taupe">
            Recent enquiries
          </h2>
          <Link href="/owner/enquiries" className="text-small underline underline-offset-4">
            See all
          </Link>
        </div>
        {active.length === 0 ? (
          <p className="mt-4 text-taupe">No enquiries yet. They appear here as soon as someone submits the website forms.</p>
        ) : (
          <ul className="mt-3 divide-y divide-espresso/10 border-y border-espresso/10">
            {active.slice(0, 8).map((l) => (
              <li key={l.id}>
                <Link href={`/owner/enquiries/${l.id}`} className="grid gap-1 py-3 hover:bg-white/50 sm:grid-cols-[10rem_1fr_auto] sm:items-center sm:gap-4">
                  <span className="text-small text-taupe">{formatIST(l.createdAt)}</span>
                  <span>
                    <span className="font-medium">{l.name}</span>
                    <span className="text-small text-taupe">
                      {" "}
                      · {[l.city, l.budget, l.source].filter(Boolean).join(" · ")} · {leadRef(l.id)}
                    </span>
                  </span>
                  <StatusPill status={l.status} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </OwnerFrame>
  );
}
