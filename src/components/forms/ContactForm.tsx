"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { contactSchema } from "@/lib/enquiry-schema";
import { cn } from "@/lib/cn";
import { ScrollTrigger } from "@/lib/gsap";
import { requestMails } from "@/lib/notify";
import { Field, Honeypot, inputClass } from "./fields";

type Errors = Partial<Record<"name" | "email" | "message" | "consent", string>>;

export function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [consent, setConsent] = useState(false);
  const [honey, setHoney] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "done" | "error"; message?: string }>({ kind: "idle" });
  const idRef = useRef<string | null>(null);
  /** Set at once, where the disabled button waits for the next render: a fast double click sends once. */
  const busy = useRef(false);
  /** Made on first send and reused on retries, so the server can drop duplicates. */
  const submissionKey = () => (idRef.current ??= crypto.randomUUID());

  const thanksRef = useRef<HTMLDivElement>(null);
  const done = status.kind === "done";

  /**
   * The thank-you note is much shorter than the form, so on a phone the page below slides up past it.
   * Before that is painted, bring the note into view, and let the entrances further down learn their
   * new positions: with the old ones they stayed hidden.
   */
  useLayoutEffect(() => {
    const el = thanksRef.current;
    if (!done || !el) return;
    const { top, bottom } = el.getBoundingClientRect();
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    if (top < margin || bottom > window.innerHeight) window.scrollTo({ top: top + window.scrollY - margin, behavior: "instant" });
    el.focus({ preventScroll: true }); // the button that had the focus is gone
    ScrollTrigger.refresh();
  }, [done]);

  const set = (k: keyof typeof v, val: string) => {
    setV((s) => ({ ...s, [k]: val }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy.current) return;
    const payload = { ...v, consent, submissionId: submissionKey(), website: honey };
    const r = contactSchema.safeParse(payload);
    if (!r.success) {
      const next: Errors = {};
      for (const i of r.error.issues) {
        const k = i.path[0] as keyof Errors;
        if (k && !next[k]) next[k] = i.message;
      }
      setErrors(next);
      return;
    }
    busy.current = true;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (res.ok) requestMails(json.enquiryId);
      setStatus(res.ok ? { kind: "done" } : { kind: "error", message: json.message ?? "Something went wrong. Please try again." });
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the studio. Please check your connection and try again." });
    } finally {
      busy.current = false;
    }
  };

  /** A fresh message from the same person: a new id, or the server would take it for a repeat of the last one. */
  const again = () => {
    idRef.current = null;
    setV((s) => ({ ...s, message: "" }));
    setConsent(false);
    setErrors({});
    setStatus({ kind: "idle" });
    requestAnimationFrame(() => document.getElementById("c-message")?.focus());
  };

  if (done) {
    return (
      <div ref={thanksRef} tabIndex={-1} className="scroll-mt-64 py-6 outline-none">
        <div role="status">
          <p className="serif text-[2rem] leading-tight">Thank you, {v.name.split(" ")[0]}.</p>
          <p className="mt-4 max-w-[48ch]">Your message has reached the atelier. We will reply by email.</p>
        </div>
        <button type="button" onClick={again} className="btn btn-line mt-8">
          <span>Send another message</span>
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative grid gap-8">
      <Honeypot value={honey} onChange={setHoney} />
      <Field id="c-name" label="Your name" error={errors.name}>
        <input id="c-name" autoComplete="name" className={inputClass} value={v.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} />
      </Field>
      <Field id="c-email" label="Email address" error={errors.email}>
        <input id="c-email" type="email" autoComplete="email" className={inputClass} value={v.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} />
      </Field>
      <Field id="c-message" label="Your message" error={errors.message}>
        <textarea id="c-message" rows={5} className={cn(inputClass, "resize-y")} value={v.message} onChange={(e) => set("message", e.target.value)} aria-invalid={!!errors.message} />
      </Field>
      <div>
        <label className="flex cursor-pointer items-start gap-4">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              setErrors((er) => ({ ...er, consent: undefined }));
            }}
            className="mt-1 size-5 shrink-0 accent-[var(--espresso)]"
            aria-invalid={!!errors.consent}
          />
          <span className="text-small">
            I agree that S.V. MITHI ATELIER may use these details to reply to me, as described in the{" "}
            <Link href="/privacy" className="text-link">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className="mt-2 text-small text-[#8a3324]">
            {errors.consent}
          </p>
        )}
      </div>
      {status.kind === "error" && (
        <p role="alert" className="border-l-2 border-[#8a3324] bg-white/70 p-4 text-small">
          {status.message}
        </p>
      )}
      <div>
        <button type="submit" className="btn btn-solid" disabled={status.kind === "sending"} aria-busy={status.kind === "sending"}>
          <span>{status.kind === "sending" ? "Sending…" : "Send Message"}</span>
        </button>
      </div>
    </form>
  );
}
