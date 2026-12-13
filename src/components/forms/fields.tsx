"use client";

import type { ReactNode } from "react";
import { countries, countryByCode } from "@/content/countries";
import { cn } from "@/lib/cn";
import { groupAmount, groupTyped, parseAmount, phoneChars, splitTyped } from "@/lib/global";
import { Select } from "./Select";
import { inputClass } from "./styles";

export { inputClass };

/** Other names people type for a country. */
const ALSO: Record<string, string> = {
  AE: "UAE Emirates Dubai Abu Dhabi",
  GB: "UK Great Britain England Scotland Wales",
  US: "USA America",
  NL: "Holland",
  TR: "Turkey",
  CZ: "Czech Republic",
  CI: "Ivory Coast",
  CD: "DRC",
  KR: "Korea",
  IN: "Bharat",
};
export const countryOptions = countries.map((c) => ({ value: c.code, label: c.name, keywords: ALSO[c.code] }));
const dialOptions = countries.map((c) => ({ value: c.code, label: c.name, note: `+${c.dial}`, keywords: `${c.code} ${ALSO[c.code] ?? ""}` }));

export function Field({
  id,
  label,
  hint,
  error,
  optional,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <label htmlFor={id} className="text-small font-medium">
        {label}
        {optional && <span className="ml-2 font-normal text-taupe">Optional</span>}
      </label>
      {hint && <p className="mt-1 text-small text-taupe">{hint}</p>}
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-small text-[#8a3324]">
          {error}
        </p>
      )}
    </div>
  );
}

export function Chips({
  name,
  options,
  value,
  onChange,
  multi = false,
  error,
  legend,
  optional,
  hint,
}: {
  name: string;
  options: { value: string; label: string }[] | string[];
  value: string | string[] | undefined;
  onChange: (v: string | string[]) => void;
  multi?: boolean;
  error?: string;
  legend: string;
  optional?: boolean;
  hint?: string;
}) {
  const opts = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  const selected = (v: string) => (multi ? ((value as string[]) ?? []).includes(v) : value === v);
  const toggle = (v: string) => {
    if (!multi) return onChange(v);
    const cur = (value as string[]) ?? [];
    onChange(cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]);
  };
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="text-small font-medium">
        {legend}
        {optional && <span className="ml-2 font-normal text-taupe">Optional</span>}
        {multi && <span className="ml-2 font-normal text-taupe">Choose any</span>}
      </legend>
      {hint && <p className="mt-1 text-small text-taupe">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-2" role={multi ? "group" : "radiogroup"}>
        {opts.map((o) => {
          const on = selected(o.value);
          return (
            <button
              key={o.value}
              type="button"
              role={multi ? "checkbox" : "radio"}
              aria-checked={on}
              onClick={() => toggle(o.value)}
              className={cn(
                "min-h-11 rounded-full border px-4 py-2 text-small transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97]",
                on ? "border-espresso bg-espresso text-ivory" : "border-espresso/25 hover:border-espresso",
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-2 text-small text-[#8a3324]">
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** A whole amount of money, its thousands grouped as it is typed. The caret stays beside the digit just typed or deleted. */
export function AmountInput({
  id,
  value,
  onChange,
  placeholder,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  invalid?: boolean;
}) {
  return (
    <input
      id={id}
      inputMode="numeric"
      dir="ltr"
      autoComplete="off"
      className={inputClass}
      value={value}
      placeholder={placeholder}
      onChange={(e) => {
        const el = e.currentTarget;
        const how = (e.nativeEvent as InputEvent).inputType;
        const pasted = how === "insertFromPaste";
        // a pasted "40,000.50" loses its cents; typed, every digit counts
        const amount = pasted ? parseAmount(el.value) : null;
        const next = amount ? groupAmount(amount) : groupTyped(el.value);
        const after = pasted ? 0 : el.value.slice(el.selectionStart ?? el.value.length).replace(/\D/g, "").length;
        // count the digits to the right of the caret, and put it back before the same ones
        let at = next.length;
        for (let left = after; left > 0 && at > 0; at--) if (/\d/.test(next[at - 1])) left--;
        // step over a comma, so Backspace and Delete always reach the next digit
        if (next[at - 1] === "," && how !== "deleteContentForward") at--;
        el.value = next;
        el.setSelectionRange(at, at);
        onChange(next);
      }}
      aria-invalid={!!invalid}
    />
  );
}

/** One choice from a few that need a line of explanation each. */
export function RadioCards({
  name,
  legend,
  options,
  value,
  onChange,
  optional,
}: {
  name: string;
  legend: string;
  options: { value: string; note: string }[];
  value: string;
  onChange: (v: string) => void;
  optional?: boolean;
}) {
  return (
    <fieldset>
      <legend className="text-small font-medium">
        {legend}
        {optional && <span className="ml-2 font-normal text-taupe">Optional</span>}
      </legend>
      <div className="mt-3 grid gap-3">
        {options.map((o) => {
          const on = value === o.value;
          return (
            <label
              key={o.value}
              className={cn(
                "flex cursor-pointer items-start gap-4 border p-5 transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-espresso",
                on ? "border-espresso bg-white" : "border-espresso/25 hover:border-espresso",
              )}
            >
              <input type="radio" name={name} value={o.value} checked={on} onChange={() => onChange(o.value)} className="sr-only" />
              <span className={cn("mt-1 grid size-[18px] shrink-0 place-items-center rounded-full border transition-colors duration-300", on ? "border-espresso" : "border-espresso/40")} aria-hidden>
                <span className={cn("size-2.5 rounded-full bg-espresso transition-transform duration-300", on ? "scale-100" : "scale-0")} />
              </span>
              <span>
                <span className="block text-[1.0625rem] leading-snug">{o.value}</span>
                <span className="mt-1 block text-small text-taupe">{o.note}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** A phone number with its country code. The whole list of countries sits behind the short "+49". */
export function PhoneInput({
  id,
  label,
  country,
  number,
  onChange,
  invalid,
  disabled,
  autoComplete,
}: {
  id: string;
  /** Names the country list for screen readers. */
  label: string;
  country: string;
  number: string;
  onChange: (v: { country: string; number: string }) => void;
  invalid?: boolean;
  disabled?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className={cn("flex items-end gap-3 transition-opacity duration-300", disabled && "opacity-55")}>
      <Select
        compact
        label={label}
        value={country}
        shown={`${country} +${countryByCode.get(country)?.dial}`}
        options={dialOptions}
        disabled={disabled}
        onChange={(c) => onChange({ country: c, number })}
      />
      <input
        id={id}
        type="tel"
        inputMode="tel"
        dir="ltr"
        autoComplete={autoComplete}
        className={inputClass}
        value={number}
        disabled={disabled}
        onChange={(e) => onChange({ country, number: phoneChars(e.target.value) })}
        // typed or pasted with its own country code: move that into the list
        onBlur={() => {
          const split = splitTyped(country, number);
          if (split) onChange(split);
        }}
        aria-invalid={!!invalid}
      />
    </div>
  );
}

/** Hidden from people; bots tend to fill it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
      <label htmlFor="website">Website</label>
      <input id="website" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
