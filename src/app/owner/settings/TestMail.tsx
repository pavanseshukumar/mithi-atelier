"use client";

import { useActionState } from "react";
import { testMailAction, type MailTestState } from "../actions";

export function TestMail() {
  const [state, action, pending] = useActionState<MailTestState, FormData>(testMailAction, {});
  return (
    <form action={action} className="mt-5 grid gap-4">
      {state.message && (
        <p role={state.ok ? "status" : "alert"} className={`text-small ${state.ok ? "" : "text-[#8a3324]"}`}>
          {state.message}
        </p>
      )}
      <div>
        <button disabled={pending} className="owner-btn owner-btn-solid disabled:opacity-60">
          {pending ? "Sending…" : "Send a test email"}
        </button>
      </div>
    </form>
  );
}
