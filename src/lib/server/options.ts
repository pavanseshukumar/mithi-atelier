import { defaultBudgets } from "@/content/enquiry";
import { store } from "./store";

const BUDGETS_KEY = "settings/budgets";

/**
 * The budget ranges offered to customers: the owner's list from the dashboard, or the
 * approved defaults. Use this everywhere a budget is chosen (the enquiry form, the
 * Mithi Design Assistant, the dashboard) so they never drift apart.
 */
export async function getBudgetOptions(): Promise<string[]> {
  try {
    const saved = await (await store()).getJSON<{ options: string[] }>(BUDGETS_KEY);
    if (saved?.options?.length) return saved.options;
  } catch (e) {
    console.error("[options] budgets could not be read; using defaults", e);
  }
  return defaultBudgets;
}

export async function saveBudgetOptions(options: string[]): Promise<void> {
  await (await store()).setJSON(BUDGETS_KEY, { options, updatedAt: new Date().toISOString() });
}
