"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { enquiryOptions as o, indianStates } from "@/content/enquiry";
import { stepSchemas } from "@/lib/enquiry-schema";
import { leadRef } from "@/content/leads";
import { validChoices, type StartChoices } from "@/lib/start-link";
import { cn } from "@/lib/cn";
import { Chips, Field, Honeypot, inputClass } from "./fields";

type Data = {
  name: string;
  email: string;
  phone: string;
  whatsapp: string;
  contactMethod: string;
  city: string;
  state: string;
  propertyType: string;
  size: string;
  bedrooms: string;
  propertyStatus: string;
  requirements: string[];
  rooms: string[];
  styles: string[];
  budget: string;
  startDate: string;
  timeline: string;
  scope: string;
  notes: string;
};

const empty: Data = {
  name: "",
  email: "",
  phone: "",
  whatsapp: "",
  contactMethod: "",
  city: "",
  state: "",
  propertyType: "",
  size: "",
  bedrooms: "",
  propertyStatus: "",
  requirements: [],
  rooms: [],
  styles: [],
  budget: "",
  startDate: "",
  timeline: "",
  scope: "",
  notes: "",
};

const steps = [
  { key: "about", title: "Tell Us About Yourself" },
  { key: "home", title: "Tell Us About Your Home" },
  { key: "requirements", title: "Your Design Requirements" },
  { key: "budget", title: "Budget and Timeline" },
  { key: "documents", title: "Supporting Documents" },
  { key: "review", title: "Review and Submit" },
] as const;

const STORAGE_KEY = "mithi-enquiry-draft";
type Errors = Partial<Record<keyof Data | "files" | "consent" | "form", string>>;
type Status = { kind: "idle" | "sending" | "done" | "error"; message?: string; id?: string };

/** `budgets` is the owner's current list (getBudgetOptions); without it, the approved defaults. */
export function EnquiryForm({
  preselect,
  style,
  room,
  home,
  budgets = o.budgets,
}: { preselect?: string | null; budgets?: string[] } & StartChoices) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(empty);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [consent, setConsent] = useState(false);
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const idRef = useRef<string | null>(null);
  /** Made on first send and reused on retries, so the server can drop duplicates. */
  const submissionKey = () => (idRef.current ??= crypto.randomUUID());
  const topRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  // Restore a saved draft, then apply a service, style, room or home chosen on another page.
  useEffect(() => {
    let next = empty;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) next = { ...empty, ...JSON.parse(saved) };
    } catch {}
    // a draft saved before the budget ranges changed: ask again rather than send a range we no longer offer
    if (next.budget && !budgets.includes(next.budget)) next = { ...next, budget: "" };
    const pre = preselect ? o.serviceToRequirements[preselect] : undefined;
    if (pre) next = { ...next, requirements: Array.from(new Set([...next.requirements, ...pre])) };
    const chosen = validChoices({ style, room, home });
    if (chosen.style && !next.styles.includes(chosen.style)) next = { ...next, styles: [...next.styles, chosen.style] };
    if (chosen.room && !next.rooms.includes(chosen.room)) next = { ...next, rooms: [...next.rooms, chosen.room] };
    if (chosen.home) next = { ...next, propertyType: chosen.home };
    // localStorage only exists after hydration; reading it during render would mismatch the server HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setData(next);
    loaded.current = true;
  }, [preselect, style, room, home, budgets]);

  useEffect(() => {
    if (!loaded.current || status.kind === "done") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {}
  }, [data, status.kind]);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });

  const validate = (index: number): boolean => {
    const key = steps[index].key;
    if (key === "documents") {
      const err = fileError(files);
      setErrors((e) => ({ ...e, files: err }));
      return !err;
    }
    if (key === "review") return true;
    const schema = stepSchemas[key];
    const r = schema.safeParse(data);
    if (r.success) {
      setErrors({});
      return true;
    }
    const next: Errors = {};
    for (const issue of r.error.issues) {
      const f = issue.path[0] as keyof Data;
      if (!next[f]) next[f] = issue.message;
    }
    setErrors(next);
    requestAnimationFrame(() => {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true'], [role='alert']");
      first?.focus?.();
      first?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    });
    return false;
  };

  const go = (to: number) => {
    if (to > step && !validate(step)) return;
    setStep(to);
    scrollTop();
  };

  const submit = async () => {
    if (!consent) {
      setErrors((e) => ({ ...e, consent: "Please agree so that we can contact you about your enquiry" }));
      return;
    }
    for (let i = 0; i < 4; i++) {
      if (!validate(i)) {
        setStep(i);
        scrollTop();
        return;
      }
    }
    setStatus({ kind: "sending" });
    const body = new FormData();
    body.set("data", JSON.stringify({ ...data, consent: true, submissionId: submissionKey(), website: honey }));
    files.forEach((f) => body.append("files", f));
    try {
      const res = await fetch("/api/enquiries", { method: "POST", body });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        localStorage.removeItem(STORAGE_KEY);
        setStatus({ kind: "done", id: json.enquiryId });
        scrollTop();
      } else {
        setStatus({ kind: "error", message: json.message ?? "Something went wrong. Please try again in a moment." });
      }
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the studio. Please check your connection and try again." });
    }
  };

  const requirementLabel = useMemo(() => Object.fromEntries(o.requirements.map((r) => [r.value, r.label])), []);

  const arrived = validChoices({ style, room, home });
  const carried = [arrived.style, arrived.room, arrived.home].filter(Boolean).join(" · ");

  if (status.kind === "done") {
    return (
      <div ref={topRef} className="scroll-mt-32 py-10" role="status">
        <p className="label text-taupe">Enquiry received{status.id ? ` · Reference ${leadRef(status.id)}` : ""}</p>
        <p className="serif mt-6 max-w-[30ch] text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-[1.1]">
          Thank you, {data.name.split(" ")[0]}.
        </p>
        <p className="mt-6 max-w-[56ch] text-[1.125rem]">{o.thankYou}</p>
        <Link href="/" className="btn btn-line mt-10">
          <span>Back to the atelier</span>
        </Link>
      </div>
    );
  }

  return (
    <div ref={topRef} className="relative scroll-mt-32">
      {/* progress */}
      <div className="mb-12">
        <p className="label text-taupe" aria-live="polite">
          Step {step + 1} of {steps.length} — {steps[step].title}
        </p>
        <ol className="mt-4 grid grid-cols-6 gap-1.5" aria-label="Form steps">
          {steps.map((s, i) => (
            <li key={s.key}>
              <button
                type="button"
                onClick={() => i < step && go(i)}
                disabled={i >= step}
                aria-label={`${s.title}${i < step ? " (completed, edit)" : i === step ? " (current)" : ""}`}
                className="block w-full py-2"
              >
                <span className={cn("block h-[2px] transition-colors duration-500", i <= step ? "bg-espresso" : "bg-espresso/15")} />
              </button>
            </li>
          ))}
        </ol>
      </div>

      <Honeypot value={honey} onChange={setHoney} />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: reduce ? 0 : 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: reduce ? 0 : -24 }}
          transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-[clamp(2rem,1.5rem+1.8vw,3.25rem)] leading-[1.05]">{steps[step].title}</h2>
          {step === 0 && carried && (
            <p className="mt-5 text-small text-taupe">
              Already noted for you: <span className="font-medium text-espresso">{carried}</span>. You can change this in the next steps.
            </p>
          )}

          {step === 0 && (
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <Field id="name" label="Full name" error={errors.name} className="sm:col-span-2">
                <input id="name" autoComplete="name" className={inputClass} value={data.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} />
              </Field>
              <Field id="email" label="Email address" error={errors.email}>
                <input id="email" type="email" autoComplete="email" className={inputClass} value={data.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} />
              </Field>
              <Field id="phone" label="Indian mobile number" error={errors.phone}>
                <div className="flex items-end gap-3">
                  <span className="pb-3 text-taupe">+91</span>
                  <input id="phone" type="tel" inputMode="tel" autoComplete="tel-national" className={inputClass} value={data.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} placeholder="98xxx xxxxx" />
                </div>
              </Field>
              <Field id="whatsapp" label="WhatsApp number, if different" optional error={errors.whatsapp}>
                <div className="flex items-end gap-3">
                  <span className="pb-3 text-taupe">+91</span>
                  <input id="whatsapp" type="tel" inputMode="tel" className={inputClass} value={data.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} aria-invalid={!!errors.whatsapp} />
                </div>
              </Field>
              <div className="sm:col-span-2">
                <Chips name="contactMethod" legend="Preferred contact method" options={o.contactMethods} value={data.contactMethod} onChange={(v) => set("contactMethod", v as string)} error={errors.contactMethod} />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <Field id="city" label="City" error={errors.city}>
                <input id="city" autoComplete="address-level2" className={inputClass} value={data.city} onChange={(e) => set("city", e.target.value)} aria-invalid={!!errors.city} />
              </Field>
              <Field id="state" label="State" error={errors.state}>
                <select id="state" className={cn(inputClass, "appearance-none")} value={data.state} onChange={(e) => set("state", e.target.value)} aria-invalid={!!errors.state}>
                  <option value="">Choose a state</option>
                  {indianStates.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Chips name="propertyType" legend="Property type" options={o.propertyTypes} value={data.propertyType} onChange={(v) => set("propertyType", v as string)} error={errors.propertyType} />
              </div>
              <Field id="size" label="Approximate size (sq ft)" optional error={errors.size}>
                <input id="size" type="number" inputMode="numeric" min={50} className={inputClass} value={data.size} onChange={(e) => set("size", e.target.value)} aria-invalid={!!errors.size} placeholder="e.g. 1450" />
              </Field>
              <Field id="bedrooms" label="Number of bedrooms" optional error={errors.bedrooms}>
                <select id="bedrooms" className={cn(inputClass, "appearance-none")} value={data.bedrooms} onChange={(e) => set("bedrooms", e.target.value)}>
                  <option value="">Not applicable</option>
                  {["1", "2", "3", "4", "5", "6+"].map((n) => (
                    <option key={n} value={n}>
                      {n} BHK
                    </option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Chips name="propertyStatus" legend="Property status" options={o.propertyStatuses} value={data.propertyStatus} onChange={(v) => set("propertyStatus", v as string)} error={errors.propertyStatus} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="mt-10 space-y-10">
              <Chips name="requirements" legend="What would you like help with?" multi options={o.requirements} value={data.requirements} onChange={(v) => set("requirements", v as string[])} error={errors.requirements} />
              <Chips name="rooms" legend="Rooms and areas" multi optional options={o.rooms} value={data.rooms} onChange={(v) => set("rooms", v as string[])} />
              <Chips name="styles" legend="Design preferences" multi optional options={o.styles} value={data.styles} onChange={(v) => set("styles", v as string[])} />
            </div>
          )}

          {step === 3 && (
            <div className="mt-10 space-y-10">
              <Chips
                name="budget"
                legend="Approximate interior project budget"
                hint="This is the overall budget for your interiors (furniture, materials, execution) — not the design fee, which we quote separately."
                options={budgets}
                value={data.budget}
                onChange={(v) => set("budget", v as string)}
                error={errors.budget}
              />
              <div className="grid gap-8 sm:grid-cols-2">
                <Field id="startDate" label="Expected start" optional>
                  <input id="startDate" type="month" className={inputClass} value={data.startDate} onChange={(e) => set("startDate", e.target.value)} />
                </Field>
                <Field id="timeline" label="Preferred completion timeline" optional>
                  <select id="timeline" className={cn(inputClass, "appearance-none")} value={data.timeline} onChange={(e) => set("timeline", e.target.value)}>
                    <option value="">Choose one</option>
                    {o.timelines.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <Chips name="scope" legend="What are you looking for?" optional options={o.scope} value={data.scope} onChange={(v) => set("scope", v as string)} />
              <Field id="notes" label="Anything else we should know?" optional>
                <textarea id="notes" rows={4} className={cn(inputClass, "resize-y")} value={data.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Your family, your rituals, what you love about your current home…" />
              </Field>
            </div>
          )}

          {step === 4 && (
            <div className="mt-10">
              <p className="max-w-[60ch] text-espresso/85">
                Optional — floor plans, photographs of your space, reference images or inspiration boards. PDF, JPG or PNG, up to {o.files.maxFiles} files of{" "}
                {o.files.maxBytes / 1024 / 1024} MB each. Files are stored privately and seen only by the atelier.
              </p>
              <label
                htmlFor="files"
                className="paper-grid mt-8 flex min-h-48 cursor-pointer flex-col items-center justify-center gap-3 border border-dashed border-espresso/40 bg-white/70 p-8 text-center transition-colors hover:border-espresso"
              >
                <span className="serif text-[1.6rem]">Add files</span>
                <span className="text-small text-taupe">Click to choose, or drop files here</span>
                <input
                  id="files"
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  className="sr-only"
                  onChange={(e) => {
                    const added = Array.from(e.target.files ?? []);
                    const next = [...files, ...added].slice(0, o.files.maxFiles);
                    setFiles(next);
                    setErrors((er) => ({ ...er, files: fileError(next) }));
                    e.target.value = "";
                  }}
                />
              </label>
              {errors.files && (
                <p role="alert" className="mt-3 text-small text-[#8a3324]">
                  {errors.files}
                </p>
              )}
              {files.length > 0 && (
                <ul className="mt-6">
                  {files.map((f, i) => (
                    <li key={f.name + i} className="flex items-center justify-between gap-4 border-t border-espresso/15 py-3 text-small last:border-b">
                      <span className="truncate">{f.name}</span>
                      <span className="flex shrink-0 items-center gap-4 text-taupe">
                        {(f.size / 1024 / 1024).toFixed(1)} MB
                        <button type="button" className="u-link text-espresso" onClick={() => setFiles(files.filter((_, j) => j !== i))}>
                          Remove
                        </button>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {step === 5 && (
            <div className="mt-10">
              <dl className="divide-y divide-espresso/15 border-y border-espresso/15">
                {[
                  { at: 0, title: "You", rows: [data.name, data.email, `+91 ${national(data.phone)}`, data.whatsapp && `WhatsApp +91 ${national(data.whatsapp)}`, `Prefers ${data.contactMethod.toLowerCase()}`] },
                  { at: 1, title: "Your home", rows: [`${data.city}, ${data.state}`, data.propertyType, data.size && `${data.size} sq ft`, data.bedrooms && `${data.bedrooms} BHK`, data.propertyStatus] },
                  {
                    at: 2,
                    title: "Requirements",
                    rows: [
                      data.requirements.map((r) => requirementLabel[r] ?? r).join(", "),
                      data.rooms.length ? `Rooms: ${data.rooms.join(", ")}` : "",
                      data.styles.length ? `Style: ${data.styles.join(", ")}` : "",
                    ],
                  },
                  { at: 3, title: "Budget & timeline", rows: [data.budget, data.startDate && `Start ${data.startDate}`, data.timeline, data.scope, data.notes] },
                  { at: 4, title: "Documents", rows: [files.length ? `${files.length} file${files.length > 1 ? "s" : ""} attached` : "None"] },
                ].map((s) => (
                  <div key={s.title} className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr_auto] sm:gap-6">
                    <dt className="label pt-1 text-taupe">{s.title}</dt>
                    <dd className="space-y-0.5">
                      {s.rows.filter(Boolean).map((r, i) => (
                        <p key={i}>{r}</p>
                      ))}
                    </dd>
                    <div>
                      <button type="button" className="u-link text-small" onClick={() => go(s.at)}>
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </dl>

              <label className="mt-10 flex cursor-pointer items-start gap-4">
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
                  I agree that S.V. MITHI ATELIER may store the information above and contact me about this enquiry, as described in the{" "}
                  <Link href="/privacy" className="text-link" target="_blank">
                    Privacy Policy
                  </Link>
                  . This does not subscribe me to marketing.
                </span>
              </label>
              {errors.consent && (
                <p role="alert" className="mt-2 text-small text-[#8a3324]">
                  {errors.consent}
                </p>
              )}
              {status.kind === "error" && (
                <p role="alert" className="mt-6 border-l-2 border-[#8a3324] bg-white/70 p-4 text-small">
                  {status.message}
                </p>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
        {step > 0 ? (
          <button type="button" className="btn btn-line" onClick={() => go(step - 1)}>
            <span>Back</span>
          </button>
        ) : (
          <span />
        )}
        {step < steps.length - 1 ? (
          <button type="button" className="btn btn-solid" onClick={() => go(step + 1)}>
            <span>{step === 4 ? "Review" : "Continue"}</span>
            <svg className="btn-arrow" width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
              <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        ) : (
          <button type="button" className="btn btn-solid" onClick={submit} disabled={status.kind === "sending"}>
            <span>{status.kind === "sending" ? "Sending…" : "Send My Enquiry"}</span>
          </button>
        )}
      </div>
      <p className="mt-6 text-small text-taupe">Your answers are saved on this device as you go.</p>
    </div>
  );
}

function fileError(files: File[]): string | undefined {
  if (files.length > o.files.maxFiles) return `Please attach no more than ${o.files.maxFiles} files.`;
  const bad = files.find((f) => !o.files.accept.includes(f.type));
  if (bad) return `"${bad.name}" isn't a PDF, JPG or PNG.`;
  const big = files.find((f) => f.size > o.files.maxBytes);
  if (big) return `"${big.name}" is larger than ${o.files.maxBytes / 1024 / 1024} MB.`;
  return undefined;
}

/** Shows a number without whatever prefix the person typed (+91, 0091, 0). */
function national(v: string) {
  return v.replace(/[\s-]/g, "").replace(/^(\+91|0091|91(?=\d{10}$)|0)/, "");
}
