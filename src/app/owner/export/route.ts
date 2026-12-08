import { currentOwner } from "@/lib/server/auth";
import { listLeads } from "@/lib/server/leads";
import { applyFilters, istDay, leadsToCsv, readFilters } from "@/lib/server/lead-filters";

/** CSV of the enquiries, with the same filters as the list. Owner only. */
export async function GET(req: Request) {
  if (!(await currentOwner())) return new Response("Sign in required", { status: 401 });
  const url = new URL(req.url);
  const filters = readFilters(Object.fromEntries(url.searchParams));
  const leads = applyFilters(await listLeads(), filters);
  return new Response(leadsToCsv(leads), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="mithi-enquiries-${istDay()}.csv"`,
      "cache-control": "private, no-store",
    },
  });
}
