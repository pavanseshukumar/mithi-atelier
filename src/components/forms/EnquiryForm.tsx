"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { enquiryOptions as o, indianStates } from "@/content/enquiry";
import { areaUnits, countryByCode, currencies, usualUnit, type AreaUnit } from "@/content/countries";
import { browserTimeZone, foreignBudget, guessCountry, toInternational, UNDECIDED } from "@/lib/global";
import { missingState, stepSchemas } from "@/lib/enquiry-schema";
import { leadRef } from "@/content/leads";
import { validChoices, type StartChoices } from "@/lib/start-link";
import { settings } from "@/content/site";
import { cn } from "@/lib/cn";
import { requestMails } from "@/lib/notify";
import { uploadFile } from "@/lib/upload";
import { monthName } from "@/lib/month";
import { AmountInput, Chips, countryOptions, Field, Honeypot, inputClass, PhoneInput, RadioCards } from "./fields";
import { MonthPicker } from "./MonthPicker";
import { Select, type Option } from "./Select";

type Data = {
  name: string;
  email: string;
  /** ISO code of the country whose dialling code is used; the number is as typed. */
  phoneCountry: string;
  phone: string;
  whatsappCountry: string;
  whatsapp: string;
  /** Ticked: WhatsApp is on the phone number above, and the WhatsApp field only mirrors it. */
  whatsappSame: boolean;
  contactMethod: string;
  timeZone: string;
  /** Where the home is (ISO code). It may well not be where the customer lives. */
  country: string;
  city: string;
  state: string;
  propertyType: string;
  size: string;
  sizeUnit: AreaUnit;
  bedrooms: string;
  propertyStatus: string;
  requirements: string[];
  rooms: string[];
  styles: string[];
  /** INR offers the atelier's ranges (budget); any other currency asks for the customer's own range. */
  currency: string;
  budget: string;
  amountFrom: string;
  amountTo: string;
  undecided: boolean;
  startDate: string;
  timeline: string;
  scope: string;
  notes: string;
};

const empty: Data = {
  name: "",
  email: "",
  phoneCountry: "IN",
  phone: "",
  whatsappCountry: "IN",
  whatsapp: "",
  whatsappSame: false,
  contactMethod: "",
  timeZone: "",
  country: "",
  city: "",
  state: "",
  propertyType: "",
  size: "",
  sizeUnit: "sq ft",
  bedrooms: "",
  propertyStatus: "",
  requirements: [],
  rooms: [],
  styles: [],
  currency: "INR",
  budget: "",
  amountFrom: "",
  amountTo: "",
  undecided: false,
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

/** The answers as the atelier receives them: whole phone numbers, a country name, one budget line. */
function toPayload(d: Data) {
  const { phoneCountry, whatsappCountry, whatsappSame, currency, amountFrom, amountTo, undecided, ...rest } = d;
  const phone = toInternational(phoneCountry, d.phone);
  return {
    ...rest,
    phone,
    timeZone: d.timeZone === NO_ZONE ? "" : d.timeZone,
    whatsapp: whatsappSame ? phone : toInternational(whatsappCountry, d.whatsapp),
    country: countryByCode.get(d.country)?.name ?? "",
    budget: currency === "INR" ? d.budget : undecided ? UNDECIDED : foreignBudget(currency, amountFrom, amountTo).value,
  };
}

const STORAGE_KEY = "mithi-enquiry-draft";
const BUDGET_HINT = "This is the overall budget for your interiors (furniture, materials, execution) — not the design fee, which we quote separately.";
const stateOptions = indianStates.map((s) => ({ value: s, label: s }));
/** Real answers, not blanks: the field shows them, so it is clear the question was answered. */
const NO_ZONE = "Prefer not to say";
const NO_BEDROOMS = "Not applicable";
const timelineOptions = ["No preference", ...o.timelines].map((t) => ({ value: t, label: t }));
type Errors = Partial<Record<keyof Data | "files" | "consent" | "form", string>>;
type Status = { kind: "idle" | "sending" | "done" | "error"; message?: string; id?: string; /** files that did not arrive */ missed?: string[] };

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
  const [timeZones, setTimeZones] = useState<Option[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [consent, setConsent] = useState(false);
  const [honey, setHoney] = useState("");
  /** After "Start another project" the choices brought from another page no longer apply. */
  const [restarted, setRestarted] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const idRef = useRef<string | null>(null);
  /** Set at once, where the disabled button waits for the next render: a fast double click sends once. */
  const busy = useRef(false);
  /** Made on first send and reused on retries, so the server can drop duplicates. */
  const submissionKey = () => (idRef.current ??= crypto.randomUUID());
  const topRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  // Restore a saved draft, then apply a service, style, room or home chosen on another page.
  useEffect(() => {
    // a first guess at the dialling code and time zone; the customer can change both
    const guess = guessCountry();
    let next: Data = { ...empty, phoneCountry: guess, whatsappCountry: guess, timeZone: browserTimeZone(), country: guess === "IN" ? "IN" : "" };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Partial<Data> | null;
      // a draft from before the form went global can only be Indian
      if (saved && !saved.phoneCountry && (saved.phone || saved.state)) next = { ...next, phoneCountry: "IN", whatsappCountry: "IN", country: "IN" };
      if (saved) next = { ...next, ...saved };
    } catch {}
    // a draft saved before the budget ranges changed: ask again rather than send a range we no longer offer
    if (next.budget && !budgets.includes(next.budget)) next = { ...next, budget: "" };
    if (next.scope && !o.scope.some((s) => s.value === next.scope)) next = { ...next, scope: "" };
    const pre = preselect ? o.serviceToRequirements[preselect] : undefined;
    if (pre) next = { ...next, requirements: Array.from(new Set([...next.requirements, ...pre])) };
    const chosen = validChoices({ style, room, home });
    if (chosen.style && !next.styles.includes(chosen.style)) next = { ...next, styles: [...next.styles, chosen.style] };
    if (chosen.room && !next.rooms.includes(chosen.room)) next = { ...next, rooms: [...next.rooms, chosen.room] };
    if (chosen.home) next = { ...next, propertyType: chosen.home };
    // localStorage only exists after hydration; reading it during render would mismatch the server HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setData(next);
    // the browser's own list, so it is filled in here too
    const zones = typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone").map((z) => (z === "Asia/Calcutta" ? "Asia/Kolkata" : z)) : [];
    setTimeZones([
      { value: NO_ZONE, label: NO_ZONE },
      ...Array.from(new Set([...zones, next.timeZone].filter((z) => z && z !== NO_ZONE)))
        .sort()
        .map((z) => ({ value: z, label: z.replace(/_/g, " "), keywords: z === "Asia/Kolkata" ? "India IST Calcutta" : undefined })),
    ]);
    loaded.current = true;
  }, [preselect, style, room, home, budgets]);

  useEffect(() => {
    // the untouched starting values are never saved: they would come back as a draft and hide the first guesses
    if (!loaded.current || data === empty || status.kind === "done") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {}
  }, [data, status.kind]);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  /** Units and currency follow the home's country; a budget given in another currency is asked again. */
  const setCountry = (country: string) => {
    if (country === data.country) return;
    setData((d) => {
      const currency = countryByCode.get(country)?.currency ?? d.currency;
      return {
        ...d,
        country,
        state: "",
        sizeUnit: d.size ? d.sizeUnit : usualUnit(country),
        currency,
        ...(currency === d.currency ? {} : { budget: "", amountFrom: "", amountTo: "", undecided: false }),
      };
    });
    setErrors((e) => ({ ...e, country: undefined, state: undefined }));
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
    const payload = toPayload(data);
    const r = stepSchemas[key].safeParse(payload);
    const noState = key === "home" ? missingState(payload.country, data.state) : undefined;
    if (r.success && !noState) {
      setErrors({});
      return true;
    }
    const next: Errors = noState ? { state: noState } : {};
    if (key === "budget" && data.currency !== "INR") next.budget = foreignBudget(data.currency, data.amountFrom, data.amountTo).problem;
    for (const issue of r.error?.issues ?? []) {
      const f = issue.path[0] as keyof Data;
      if (f === "whatsapp" && data.whatsappSame) continue; // it is the phone number, which has its own message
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
    if (busy.current) return; // the answers are on their way
    if (to > step && !validate(step)) return;
    setStep(to);
    scrollTop();
  };

  const addFiles = (added: FileList | null) => {
    const next = [...files, ...Array.from(added ?? [])].slice(0, o.files.maxFiles);
    setFiles(next);
    setErrors((e) => ({ ...e, files: fileError(next) }));
  };

  const submit = async () => {
    if (busy.current) return;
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
    busy.current = true;
    setStatus({ kind: "sending" });
    const body = JSON.stringify({ ...toPayload(data), files: files.map((f) => ({ name: f.name, type: f.type, size: f.size })), consent: true, submissionId: submissionKey(), website: honey });
    try {
      const res = await fetch("/api/enquiries", { method: "POST", headers: { "content-type": "application/json" }, body });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        // the enquiry is safe from here on; a file that fails is named on the thank-you screen
        localStorage.removeItem(STORAGE_KEY);
        requestMails(json.enquiryId);
        const missed: string[] = [];
        for (const [i, f] of (json.enquiryId ? files : []).entries()) {
          setStatus({ kind: "sending", message: `Sending ${i + 1} of ${files.length}…` });
          if (!(await uploadFile(json.enquiryId, i, f))) missed.push(f.name);
        }
        setStatus({ kind: "done", id: json.enquiryId, missed });
        scrollTop();
      } else {
        setStatus({ kind: "error", message: json.message ?? "Something went wrong. Please try again in a moment." });
      }
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the studio. Please check your connection and try again." });
    } finally {
      busy.current = false;
    }
  };

  /** Another home for the same person: their contact details stay, everything about the project starts empty. */
  const again = () => {
    // a new id, or the server would take it for a repeat of the last one
    idRef.current = null;
    const { name, email, phoneCountry, phone, whatsappCountry, whatsapp, whatsappSame, contactMethod, timeZone, country, currency } = data;
    setData({ ...empty, name, email, phoneCountry, phone, whatsappCountry, whatsapp, whatsappSame, contactMethod, timeZone, country, currency, sizeUnit: usualUnit(country) });
    setFiles([]);
    setConsent(false);
    setErrors({});
    setRestarted(true);
    setStep(0);
    setStatus({ kind: "idle" });
    scrollTop();
  };

  const requirementLabel = useMemo(() => Object.fromEntries(o.requirements.map((r) => [r.value, r.label])), []);

  const payload = toPayload(data);
  const inIndia = data.country === "IN";
  const bedroomsLabel = (n: string) => (inIndia ? `${n} BHK` : `${n} bedroom${n === "1" ? "" : "s"}`);
  const currencyName = useMemo(() => {
    const names = new Intl.DisplayNames("en", { type: "currency" });
    return (c: string) => {
      try {
        return names.of(c) ?? c;
      } catch {
        return c;
      }
    };
  }, []);

  // the rupee first, then by name
  const currencyOptions = useMemo(
    () => currencies.map((c) => ({ value: c, label: currencyName(c), note: c })).sort((a, b) => Number(b.value === "INR") - Number(a.value === "INR") || a.label.localeCompare(b.label, "en")),
    [currencyName],
  );

  const arrived = validChoices({ style, room, home });
  const carried = restarted ? "" : [arrived.style, arrived.room, arrived.home].filter(Boolean).join(" · ");

  if (status.kind === "done") {
    return (
      <div ref={topRef} className="scroll-mt-32 py-10" role="status">
        <p className="label text-taupe">Enquiry received{status.id ? ` · Reference ${leadRef(status.id)}` : ""}</p>
        <p className="serif mt-6 max-w-[30ch] text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-[1.1]">
          Thank you, {data.name.split(" ")[0]}.
        </p>
        <p className="mt-6 max-w-[56ch] text-[1.125rem]">{o.thankYou}</p>
        {!!status.missed?.length && (
          <p className="mt-6 max-w-[56ch] border-l-2 border-[#8a3324] bg-white/70 p-4 text-small">
            Your enquiry has arrived, but {status.missed.length === 1 ? "this file" : "these files"} could not be sent: {status.missed.join(", ")}.
            {settings.email && (
              <>
                {" "}
                Please email {status.missed.length === 1 ? "it" : "them"} to{" "}
                <a href={`mailto:${settings.email}?subject=${encodeURIComponent(`Files for ${status.id ? leadRef(status.id) : "my enquiry"}`)}`} className="text-link break-words">
                  {settings.email}
                </a>
                .
              </>
            )}
          </p>
        )}
        <div className="mt-10 flex flex-wrap gap-4">
          <button type="button" onClick={again} className="btn btn-solid">
            <span>Start another project</span>
          </button>
          <Link href="/" className="btn btn-line">
            <span>Back to the atelier</span>
          </Link>
        </div>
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
              <Field id="name" label="Full name" error={errors.name}>
                <input id="name" autoComplete="name" className={inputClass} value={data.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} />
              </Field>
              <Field id="email" label="Email address" error={errors.email}>
                <input id="email" type="email" autoComplete="email" className={inputClass} value={data.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} />
              </Field>
              <Field id="phone" label="Phone number" error={errors.phone}>
                <PhoneInput
                  id="phone"
                  label="Country code for your phone number"
                  country={data.phoneCountry}
                  number={data.phone}
                  autoComplete="tel-national"
                  invalid={!!errors.phone}
                  onChange={({ country, number }) => {
                    // the WhatsApp code follows until a WhatsApp number is given
                    setData((d) => ({ ...d, phoneCountry: country, phone: number, whatsappCountry: d.whatsapp ? d.whatsappCountry : country }));
                    setErrors((e) => ({ ...e, phone: undefined }));
                  }}
                />
                <label className="mt-2 flex min-h-11 w-fit cursor-pointer items-center gap-3 text-small">
                  <input
                    type="checkbox"
                    checked={data.whatsappSame}
                    onChange={(e) => {
                      set("whatsappSame", e.target.checked);
                      setErrors((er) => ({ ...er, whatsapp: undefined }));
                    }}
                    className="size-5 shrink-0 accent-[var(--espresso)]"
                  />
                  WhatsApp is on this number too
                </label>
              </Field>
              <Field id="whatsapp" label="WhatsApp number" optional={!data.whatsappSame} error={errors.whatsapp}>
                <PhoneInput
                  id="whatsapp"
                  label="Country code for your WhatsApp number"
                  country={data.whatsappSame ? data.phoneCountry : data.whatsappCountry}
                  number={data.whatsappSame ? data.phone : data.whatsapp}
                  disabled={data.whatsappSame}
                  invalid={!!errors.whatsapp}
                  onChange={({ country, number }) => {
                    setData((d) => ({ ...d, whatsappCountry: country, whatsapp: number }));
                    setErrors((e) => ({ ...e, whatsapp: undefined }));
                  }}
                />
              </Field>
              <Field id="timeZone" label="Your time zone" optional error={errors.timeZone}>
                <Select id="timeZone" value={data.timeZone} onChange={(v) => set("timeZone", v)} options={timeZones} placeholder="Choose one" invalid={!!errors.timeZone} />
              </Field>
              <div>
                <Chips name="contactMethod" legend="Preferred contact method" options={o.contactMethods} value={data.contactMethod} onChange={(v) => set("contactMethod", v as string)} error={errors.contactMethod} />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <Field id="country" label="Country your home is in" error={errors.country} className="sm:col-span-2">
                <Select id="country" value={data.country} onChange={setCountry} options={countryOptions} placeholder="Choose a country" invalid={!!errors.country} />
              </Field>
              <Field id="city" label="City or town" error={errors.city}>
                <input id="city" className={inputClass} value={data.city} onChange={(e) => set("city", e.target.value)} aria-invalid={!!errors.city} />
              </Field>
              <Field id="state" label={inIndia ? "State" : "State, province or region"} optional={!inIndia} error={errors.state}>
                {inIndia ? (
                  <Select id="state" value={data.state} onChange={(v) => set("state", v)} options={stateOptions} placeholder="Choose a state" invalid={!!errors.state} />
                ) : (
                  <input id="state" className={inputClass} value={data.state} onChange={(e) => set("state", e.target.value)} />
                )}
              </Field>
              <div className="sm:col-span-2">
                <Chips name="propertyType" legend="Property type" options={o.propertyTypes} value={data.propertyType} onChange={(v) => set("propertyType", v as string)} error={errors.propertyType} />
              </div>
              <Field id="size" label="Approximate size" optional error={errors.size}>
                <div className="flex items-end gap-3">
                  <input id="size" type="number" inputMode="decimal" min={5} step="any" className={inputClass} value={data.size} onChange={(e) => set("size", e.target.value)} aria-invalid={!!errors.size} placeholder={data.sizeUnit === "sq m" ? "e.g. 135" : "e.g. 1450"} />
                  <div className="flex shrink-0 gap-1 pb-1" role="radiogroup" aria-label="Unit">
                    {areaUnits.map((u) => (
                      <button
                        key={u}
                        type="button"
                        role="radio"
                        aria-checked={data.sizeUnit === u}
                        onClick={() => set("sizeUnit", u)}
                        className={cn("min-h-11 rounded-full border px-3.5 text-small whitespace-nowrap transition-colors duration-300", data.sizeUnit === u ? "border-espresso bg-espresso text-ivory" : "border-espresso/25 hover:border-espresso")}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>
              </Field>
              <Field id="bedrooms" label="Number of bedrooms" optional error={errors.bedrooms}>
                <Select
                  id="bedrooms"
                  value={data.bedrooms}
                  onChange={(v) => set("bedrooms", v)}
                  options={[{ value: NO_BEDROOMS, label: NO_BEDROOMS }, ...["1", "2", "3", "4", "5", "6+"].map((n) => ({ value: n, label: bedroomsLabel(n) }))]}
                />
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
              <Field id="currency" label="Currency" hint="Choose the one you plan your budget in." className="sm:max-w-sm">
                <Select
                  id="currency"
                  value={data.currency}
                  shown={`${data.currency} · ${currencyName(data.currency)}`}
                  options={currencyOptions}
                  onChange={(v) => {
                    setData((d) => (d.currency === v ? d : { ...d, currency: v, budget: "" }));
                    setErrors((er) => ({ ...er, budget: undefined }));
                  }}
                />
              </Field>
              {data.currency === "INR" ? (
                <Chips name="budget" legend="Approximate interior project budget" hint={BUDGET_HINT} options={budgets} value={data.budget} onChange={(v) => set("budget", v as string)} error={errors.budget} />
              ) : (
                <fieldset aria-describedby={errors.budget ? "budget-error" : undefined}>
                  <legend className="text-small font-medium">Approximate interior project budget</legend>
                  <p className="mt-1 text-small text-taupe">{BUDGET_HINT}</p>
                  <div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                    {(["amountFrom", "amountTo"] as const).map((k) => (
                      <Field key={k} id={k} label={k === "amountFrom" ? "From" : "To"}>
                        <div className="flex items-end gap-3">
                          <span className="pb-3 text-taupe">{data.currency}</span>
                          <AmountInput
                            id={k}
                            value={data[k]}
                            placeholder={k === "amountFrom" ? "e.g. 30,000" : "e.g. 40,000"}
                            invalid={!!errors.budget}
                            onChange={(v) => {
                              setData((d) => ({ ...d, [k]: v, undecided: false }));
                              setErrors((er) => ({ ...er, budget: undefined }));
                            }}
                          />
                        </div>
                      </Field>
                    ))}
                  </div>
                  {errors.budget && (
                    <p id="budget-error" role="alert" className="mt-2 text-small text-[#8a3324]">
                      {errors.budget}
                    </p>
                  )}
                  <button
                    type="button"
                    aria-pressed={data.undecided}
                    onClick={() => {
                      setData((d) => ({ ...d, undecided: !d.undecided, amountFrom: "", amountTo: "" }));
                      setErrors((er) => ({ ...er, budget: undefined }));
                    }}
                    className={cn("mt-5 min-h-11 rounded-full border px-4 py-2 text-small transition-colors duration-300", data.undecided ? "border-espresso bg-espresso text-ivory" : "border-espresso/25 hover:border-espresso")}
                  >
                    {UNDECIDED}
                  </button>
                </fieldset>
              )}
              <div className="grid gap-8 sm:grid-cols-2">
                <Field id="startDate" label="Expected start" optional>
                  <MonthPicker id="startDate" label="Expected start" value={data.startDate} onChange={(v) => set("startDate", v)} />
                </Field>
                <Field id="timeline" label="Preferred completion timeline" optional>
                  <Select id="timeline" value={data.timeline} onChange={(v) => set("timeline", v)} options={timelineOptions} />
                </Field>
              </div>
              <RadioCards name="scope" legend="Type of support preferred" optional options={o.scope} value={data.scope} onChange={(v) => set("scope", v)} />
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
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  addFiles(e.dataTransfer.files);
                }}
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
                    addFiles(e.target.files);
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
                  { at: 0, title: "You", rows: [data.name, data.email, data.whatsappSame ? `${payload.phone} (also WhatsApp)` : payload.phone, !data.whatsappSame && payload.whatsapp && `WhatsApp ${payload.whatsapp}`, `Prefers ${data.contactMethod === "WhatsApp" ? "WhatsApp" : data.contactMethod.toLowerCase()}`, payload.timeZone && `Time zone: ${payload.timeZone.replace(/_/g, " ")}`] },
                  { at: 1, title: "Your home", rows: [[data.city, data.state, payload.country].filter(Boolean).join(", "), data.propertyType, data.size && `${data.size} ${data.sizeUnit}`, data.bedrooms && (data.bedrooms === NO_BEDROOMS ? "Bedrooms: not applicable" : bedroomsLabel(data.bedrooms)), data.propertyStatus] },
                  {
                    at: 2,
                    title: "Requirements",
                    rows: [
                      data.requirements.map((r) => requirementLabel[r] ?? r).join(", "),
                      data.rooms.length ? `Rooms: ${data.rooms.join(", ")}` : "",
                      data.styles.length ? `Style: ${data.styles.join(", ")}` : "",
                    ],
                  },
                  { at: 3, title: "Budget & timeline", rows: [payload.budget, data.startDate && `Start: ${monthName(data.startDate)}`, data.timeline && `Completion: ${data.timeline}`, data.scope, data.notes] },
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

      {/* one row on phones too: the buttons give up some padding and letter spacing there */}
      <div className="mt-14 flex items-center justify-between gap-3 max-sm:[&_.btn]:gap-2.5 max-sm:[&_.btn]:whitespace-nowrap max-sm:[&_.btn]:px-5 max-sm:[&_.btn]:tracking-[0.08em] max-[359px]:[&_.btn]:px-3.5! max-[359px]:[&_.btn]:tracking-[0.02em]! sm:gap-4">
        {step > 0 ? (
          <button type="button" className="btn btn-line" onClick={() => go(step - 1)} disabled={status.kind === "sending"}>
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
          <button type="button" className="btn btn-solid" onClick={submit} disabled={status.kind === "sending"} aria-busy={status.kind === "sending"}>
            <span>{status.kind === "sending" ? (status.message ?? "Sending…") : "Send My Enquiry"}</span>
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
  const blank = files.find((f) => f.size === 0);
  if (blank) return `"${blank.name}" is empty.`;
  const big = files.find((f) => f.size > o.files.maxBytes);
  if (big) return `"${big.name}" is larger than ${o.files.maxBytes / 1024 / 1024} MB.`;
  return undefined;
}
