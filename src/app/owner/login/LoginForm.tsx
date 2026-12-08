"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(loginAction, {});
  return (
    <form action={action} className="mt-10 grid gap-5">
      <label className="grid gap-2 text-small font-medium">
        Email
        <input name="email" type="email" autoComplete="username" required className="owner-field" />
      </label>
      <label className="grid gap-2 text-small font-medium">
        Password
        <input name="password" type="password" autoComplete="current-password" required className="owner-field" />
      </label>
      {state.message && (
        <p role="alert" className="text-small text-[#8a3324]">
          {state.message}
        </p>
      )}
      <button disabled={pending} className="owner-btn owner-btn-solid justify-center disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
