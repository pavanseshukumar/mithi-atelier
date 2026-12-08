import type { Metadata } from "next";
import { defaultBudgets } from "@/content/enquiry";
import { requireOwner } from "@/lib/server/auth";
import { getBudgetOptions } from "@/lib/server/options";
import { OwnerFrame } from "../OwnerFrame";
import { BudgetForm } from "./BudgetForm";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const owner = await requireOwner();
  const budgets = await getBudgetOptions();
  return (
    <OwnerFrame active="/owner/settings" email={owner.email}>
      <h1 className="serif text-[2.4rem] leading-none">Settings</h1>
      <section className="mt-8 max-w-[640px]" aria-labelledby="budget-title">
        <h2 id="budget-title" className="text-small font-semibold uppercase tracking-[0.12em] text-taupe">
          Budget options
        </h2>
        <p className="mt-3 text-small">
          The interior budget ranges customers choose from on the Start Your Project form. The same list is used in the dashboard filters and lead
          records, and will be used by the Mithi Design Assistant. One option per line, in the order they should appear.
        </p>
        <p className="mt-2 text-small text-taupe">Changing the list never changes earlier enquiries: each keeps the range the customer chose.</p>
        <BudgetForm initial={budgets.join("\n")} defaults={defaultBudgets.join("\n")} />
      </section>
    </OwnerFrame>
  );
}
