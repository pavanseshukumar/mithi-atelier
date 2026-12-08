"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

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

export const inputClass =
  "w-full border-0 border-b border-espresso/30 bg-transparent px-0 py-3 text-[1.0625rem] outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-taupe focus:border-espresso focus:shadow-[0_1px_0_var(--espresso)] focus-visible:outline-none aria-[invalid=true]:border-[#8a3324] aria-[invalid=true]:focus:shadow-[0_1px_0_#8a3324]";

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

/** Hidden from people; bots tend to fill it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
      <label htmlFor="website">Website</label>
      <input id="website" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
