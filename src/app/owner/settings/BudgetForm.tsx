"use client";

import { useActionState } from "react";
import { saveBudgetsAction, type BudgetState } from "../actions";

export function BudgetForm({ initial, defaults }: { initial: string; defaults: string }) {
  const [state, action, pending] = useActionState<BudgetState, FormData>(saveBudgetsAction, {});
  return (
    <>
      <form action={action} className="mt-5 grid gap-4">
        <label className="grid gap-1 text-small font-medium">
          Options
          <textarea key={initial} name="options" defaultValue={initial} rows={11} className="owner-field font-sans" spellCheck={false} />
        </label>
        {state.message && (
          <p role={state.ok ? "status" : "alert"} className={`text-small ${state.ok ? "" : "text-[#8a3324]"}`}>
            {state.message}
          </p>
        )}
        <div>
          <button disabled={pending} className="owner-btn owner-btn-solid disabled:opacity-60">
            {pending ? "Saving…" : "Save budget options"}
          </button>
        </div>
      </form>
      {initial !== defaults && (
        <form action={action} className="mt-6">
          <input type="hidden" name="reset" value="1" />
          <button disabled={pending} className="text-small underline underline-offset-4">
            Restore the approved ranges
          </button>
        </form>
      )}
    </>
  );
}
