import type { Metadata } from "next";
import Link from "next/link";
import { enquirySources, leadRef, leadStatuses } from "@/content/leads";
import { requireOwner } from "@/lib/server/auth";
import { listLeads } from "@/lib/server/leads";
import { getBudgetOptions } from "@/lib/server/options";
import { applyFilters, filtersToQuery, formatDay, formatIST, readFilters } from "@/lib/server/lead-filters";
import { Notice, OwnerFrame, StatusPill } from "../OwnerFrame";

export const metadata: Metadata = { title: "Enquiries" };

export default async function EnquiriesPage({ searchParams }: PageProps<"/owner/enquiries">) {
  const owner = await requireOwner();
  const sp = await searchParams;
  const f = readFilters(sp);
  const [leads, budgets] = await Promise.all([listLeads(), getBudgetOptions()]);
  const shown = applyFilters(leads, f);
  // budgets on older leads stay filterable after the options change
  const budgetChoices = Array.from(new Set([...budgets, ...leads.map((l) => l.budget).filter(Boolean)]));
  const filtered = Object.values(f).some(Boolean);
  const q = filtersToQuery(f);

  return (
    <OwnerFrame active="/owner/enquiries" email={owner.email}>
      {sp.archivedOne && <Notice>The enquiry was archived. Choose “Archived” below to see it again.</Notice>}
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="serif text-[2.4rem] leading-none">Enquiries</h1>
        <div className="flex flex-wrap gap-2">
          {filtered && (
            <a href={`/owner/export${q}`} className="owner-btn owner-btn-line" download>
              Export filtered (CSV)
            </a>
          )}
          <a href="/owner/export?archived=all" className="owner-btn owner-btn-line" download>
            Export all (CSV)
          </a>
        </div>
      </div>

      <form method="get" className="mt-8 grid gap-3 border border-espresso/15 bg-white/50 p-4 sm:grid-cols-2 lg:grid-cols-4" role="search">
        <label className="grid gap-1 text-small font-medium sm:col-span-2 lg:col-span-4">
          Search
          <input name="q" defaultValue={f.q} placeholder="Name, email, phone, city, notes…" className="owner-field" />
        </label>
        <Select name="status" label="Status" value={f.status} options={leadStatuses} />
        <Select name="source" label="Source" value={f.source} options={enquirySources} />
        <Select name="budget" label="Budget" value={f.budget} options={budgetChoices} />
        <Select
          name="archived"
          label="Show"
          value={f.archived}
          options={["only", "all"]}
          labels={{ only: "Archived only", all: "Active and archived" }}
          empty="Active enquiries"
        />
        <label className="grid gap-1 text-small font-medium">
          Received from (IST)
          <input type="date" name="from" defaultValue={f.from} className="owner-field" />
        </label>
        <label className="grid gap-1 text-small font-medium">
          Received until (IST)
          <input type="date" name="to" defaultValue={f.to} className="owner-field" />
        </label>
        <Select
          name="followUp"
          label="Follow-up"
          value={f.followUp}
          options={["pending", "due"]}
          labels={{ pending: "Follow-up pending", due: "Due today or overdue" }}
        />
        <div className="flex items-end gap-2">
          <button className="owner-btn owner-btn-solid">Apply</button>
          {filtered && (
            <Link href="/owner/enquiries" className="owner-btn owner-btn-line">
              Clear
            </Link>
          )}
        </div>
      </form>

      <p className="mt-6 text-small text-taupe" aria-live="polite">
        {shown.length} {shown.length === 1 ? "enquiry" : "enquiries"}
        {filtered ? " match" : ""}. Dates are Indian Standard Time.
      </p>

      {shown.length === 0 ? (
        <p className="mt-6 text-taupe">{leads.length ? "Nothing matches these filters." : "No enquiries yet."}</p>
      ) : (
        <div className="mt-3 overflow-x-auto border-y border-espresso/15">
          <table className="w-full min-w-[860px] text-left text-small">
            <thead className="text-taupe">
              <tr className="border-b border-espresso/15">
                <th className="py-3 pr-4 font-medium">Received</th>
                <th className="py-3 pr-4 font-medium">Name</th>
                <th className="py-3 pr-4 font-medium">Location</th>
                <th className="py-3 pr-4 font-medium">Budget</th>
                <th className="py-3 pr-4 font-medium">Source</th>
                <th className="py-3 pr-4 font-medium">Follow-up</th>
                <th className="py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-espresso/10">
              {shown.map((l) => (
                <tr key={l.id} className="align-top hover:bg-white/50">
                  <td className="py-3 pr-4 whitespace-nowrap text-taupe">{formatIST(l.createdAt)}</td>
                  <td className="py-3 pr-4">
                    <Link href={`/owner/enquiries/${l.id}`} className="font-medium underline-offset-4 hover:underline">
                      {l.name}
                    </Link>
                    <span className="block text-[0.8rem] text-taupe">
                      {leadRef(l.id)}
                      {l.archived ? " · Archived" : ""}
                    </span>
                  </td>
                  <td className="py-3 pr-4">{[l.city, l.state].filter(Boolean).join(", ") || "—"}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{l.budget || "—"}</td>
                  <td className="py-3 pr-4">{l.source}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{l.followUpDate ? formatDay(l.followUpDate) : "—"}</td>
                  <td className="py-3">
                    <StatusPill status={l.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </OwnerFrame>
  );
}

function Select({
  name,
  label,
  value,
  options,
  labels,
  empty = "All",
}: {
  name: string;
  label: string;
  value?: string;
  options: readonly string[];
  labels?: Record<string, string>;
  empty?: string;
}) {
  return (
    <label className="grid gap-1 text-small font-medium">
      {label}
      <select name={name} defaultValue={value ?? ""} className="owner-field">
        <option value="">{empty}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {labels?.[o] ?? o}
          </option>
        ))}
      </select>
    </label>
  );
}
