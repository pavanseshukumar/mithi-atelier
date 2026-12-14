"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { MONTHS, monthName } from "@/lib/month";
import { inputClass } from "./styles";

/** Months counted from year 0, so moving across a year end is plain addition. */
const toIndex = (v: string) => (/^\d{4}-\d{2}$/.test(v) ? Number(v.slice(0, 4)) * 12 + Number(v.slice(5)) - 1 : null);
const toValue = (i: number) => `${Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, "0")}`;
const NOT_SURE = "Not sure yet";
const YEARS_AHEAD = 10;
const PANEL = { width: 320, height: 350 };

/**
 * A future month (stored as "2027-03") or "Not sure yet", picked from a year of twelve; the browser's own month field looks different everywhere
 * and is missing from some. Arrows move by month and row, Page Up/Down by year, Escape closes.
 */
export function MonthPicker({ id, label, value, onChange, placeholder = "Choose a month" }: { id: string; label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  /** The arrows bring the focus along; the year buttons keep it to themselves. */
  const follow = useRef(true);
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(0);
  const [active, setActive] = useState(0);
  const [place, setPlace] = useState({ up: false, left: 0, width: PANEL.width });

  const last = (Math.floor(now / 12) + YEARS_AHEAD) * 12 + 11;
  const year = Math.floor(active / 12);
  const clamp = (i: number) => Math.min(last, Math.max(now, i));

  const show = () => {
    const d = new Date();
    const today = d.getFullYear() * 12 + d.getMonth();
    const r = root.current!.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const width = Math.min(PANEL.width, vw - 32);
    const below = window.innerHeight - r.bottom - 16;
    // the site header covers the top of the screen
    const above = r.top - 100;
    setPlace({ up: below < PANEL.height && above > below, width, left: Math.min(0, vw - 16 - width - r.left) });
    setNow(today);
    setActive(Math.max(today, toIndex(value) ?? today));
    follow.current = true;
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  const pick = (v: string) => {
    onChange(v);
    close();
  };

  const move = (to: number, focus: boolean) => {
    follow.current = focus;
    setActive(clamp(to));
  };

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    panel.current?.scrollIntoView({ block: "nearest" });
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  useEffect(() => {
    if (open && follow.current) panel.current?.querySelector<HTMLButtonElement>("[data-active]")?.focus({ preventScroll: true });
  }, [open, active]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        show();
      }
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
      return;
    }
    const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3, PageUp: -12, PageDown: 12 };
    if (e.key in steps) {
      e.preventDefault();
      move(active + steps[e.key], true);
    }
  };

  const yearButton = (dir: 1 | -1) => {
    const off = dir === 1 ? year >= Math.floor(last / 12) : year <= Math.floor(now / 12);
    return (
      <button
        type="button"
        aria-label={dir === 1 ? "Next year" : "Previous year"}
        aria-disabled={off}
        onClick={() => !off && move(active + dir * 12, false)}
        className={cn("grid size-11 place-items-center rounded-full transition-colors duration-300", off ? "cursor-default opacity-30" : "hover:bg-espresso/10")}
      >
        <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden className={dir === -1 ? "rotate-180" : undefined}>
          <path d="M1 1l5 5-5 5" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </button>
    );
  };

  return (
    <div ref={root} className="relative w-full" onKeyDown={onKeyDown}>
      <button
        ref={trigger}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`${label}: ${value ? monthName(value) : placeholder}`}
        onClick={() => (open ? close() : show())}
        className={cn(inputClass, "flex cursor-pointer items-center justify-between gap-2 text-left", open && "border-espresso")}
      >
        <span className={cn("truncate", !value && "text-taupe")}>{value ? monthName(value) : placeholder}</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden className="shrink-0">
          <path d="M1.5 3.5h13v11h-13zM1.5 6.8h13M5 1.2v3.6M11 1.2v3.6" />
        </svg>
      </button>

      {open && (
        <motion.div
          ref={panel}
          role="dialog"
          aria-label={label}
          initial={{ opacity: 0, y: reduce ? 0 : place.up ? 6 : -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "absolute z-40 scroll-my-4 border border-espresso/15 bg-white p-3 shadow-[0_24px_50px_-28px_rgb(58_47_38/0.55)]",
            place.up ? "bottom-full mb-2" : "top-full mt-2",
          )}
          style={{ left: place.left, width: place.width }}
        >
          <div className="flex items-center justify-between">
            {yearButton(-1)}
            <p className="serif text-[1.375rem] tabular-nums" aria-live="polite">
              {year}
            </p>
            {yearButton(1)}
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {MONTHS.map((m, i) => {
              const at = year * 12 + i;
              const on = toValue(at) === value;
              return (
                <button
                  key={m}
                  type="button"
                  disabled={at < now}
                  aria-label={`${m} ${year}`}
                  aria-pressed={on}
                  aria-current={at === now ? "date" : undefined}
                  data-active={at === active ? "" : undefined}
                  tabIndex={at === active ? 0 : -1}
                  onClick={() => pick(toValue(at))}
                  className={cn(
                    "min-h-12 rounded-full text-[1rem] transition-colors duration-200 disabled:text-espresso/30",
                    on ? "bg-espresso text-ivory" : "enabled:hover:bg-espresso/10",
                    at === now && !on && "border border-espresso/30",
                  )}
                >
                  {m.slice(0, 3)}
                </button>
              );
            })}
          </div>
          <div className="mt-2 flex justify-end border-t border-espresso/15 pt-2">
            <button
              type="button"
              aria-pressed={value === NOT_SURE}
              onClick={() => pick(NOT_SURE)}
              className={cn("min-h-11 rounded-full px-4 text-small transition-colors duration-200", value === NOT_SURE ? "bg-espresso text-ivory" : "hover:bg-espresso/10")}
            >
              {NOT_SURE}
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
