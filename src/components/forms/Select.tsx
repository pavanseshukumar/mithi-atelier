"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { inputClass } from "./styles";

export type Option = {
  value: string;
  label: string;
  /** Set small at the end of the row: a dialling code, a currency code. */
  note?: string;
  /** Other words people may search by. */
  keywords?: string;
};

const SEARCH_FROM = 12;
const PANEL_HEIGHT = 340;
const plain = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ+]/g, "")
    .toLowerCase()
    .trim();

/** Matches at the start of the name first, then anywhere in it or its other words. */
function search(options: Option[], query: string): Option[] {
  const q = plain(query);
  if (!q) return options;
  const first: Option[] = [];
  const rest: Option[] = [];
  for (const o of options) {
    if (plain(o.label).startsWith(q)) first.push(o);
    else if (plain(`${o.label} ${o.note ?? ""} ${o.keywords ?? ""}`).includes(q)) rest.push(o);
  }
  return [...first, ...rest];
}

/**
 * The form's own dropdown, in place of the browser's. Long lists get a search field. It keeps a native
 * list's habits: arrows, Home/End, Enter, Escape, typing the first letters, and closing on a press outside.
 * On touch screens the search waits to be tapped, so the keyboard does not cover the list.
 */
export function Select({
  id,
  value,
  onChange,
  options,
  placeholder = "Choose one",
  shown,
  label,
  invalid,
  disabled,
  compact,
}: {
  id?: string;
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  placeholder?: string;
  /** What the closed field shows, when that is shorter than the option's name. */
  shown?: string;
  /** Needed only where no <label> points at the field. */
  label?: string;
  invalid?: boolean;
  disabled?: boolean;
  /** As narrow as its value, beside another field. */
  compact?: boolean;
}) {
  const listId = useId();
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [place, setPlace] = useState({ up: false, left: 0, width: 0, height: PANEL_HEIGHT });

  const searchable = options.length > SEARCH_FROM;
  const results = search(options, query);
  const current = options.find((o) => o.value === value);
  // an empty choice ("Prefer not to say") only clears the field, which then asks again
  const text = shown ?? (value ? current?.label : undefined);

  const show = () => {
    if (disabled || open) return;
    const r = root.current!.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const width = Math.min(Math.max(r.width, compact ? 300 : 220), vw - 32);
    const below = window.innerHeight - r.bottom - 16;
    // the site header covers the top of the screen
    const above = r.top - 100;
    const up = below < 240 && above > below;
    setPlace({ up, width, left: Math.min(0, vw - 16 - width - r.left), height: Math.max(180, Math.min(PANEL_HEIGHT, up ? above : below)) });
    setQuery("");
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  const choose = (o: Option | undefined) => {
    if (!o) return;
    onChange(o.value);
    close();
  };

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    if (window.matchMedia("(pointer: fine)").matches) searchRef.current?.focus({ preventScroll: true });
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  // keep the active row in view, moving only the list and never the page
  useLayoutEffect(() => {
    const ul = list.current;
    const li = open ? (ul?.children[active] as HTMLElement | undefined) : undefined;
    if (!ul || !li) return;
    if (li.offsetTop < ul.scrollTop) ul.scrollTop = li.offsetTop - 4;
    else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight + 4;
  }, [open, active, query]);

  const onKeyDown = (e: KeyboardEvent) => {
    const inSearch = e.target === searchRef.current;
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        show();
      }
    } else {
      const last = results.length - 1;
      const moves: Record<string, number> = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), PageDown: Math.min(last, active + 6), PageUp: Math.max(0, active - 6) };
      if (!inSearch) Object.assign(moves, { Home: 0, End: last });
      if (e.key in moves) {
        e.preventDefault();
        setActive(moves[e.key]);
        return;
      }
      if (e.key === "Enter" || (e.key === " " && !inSearch)) {
        e.preventDefault();
        choose(results[active]);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close();
        return;
      }
      // leaves from the field itself, so Tab goes on to the next question
      if (e.key === "Tab") close();
    }
    // the first letters of a name, as a native list does
    if (!inSearch && e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const now = e.timeStamp;
      typed.current = { text: (now - typed.current.at < 700 ? typed.current.text : "") + e.key, at: now };
      const i = options.findIndex((o) => plain(o.label).startsWith(plain(typed.current.text)));
      show();
      if (i >= 0) {
        setQuery("");
        setActive(i);
      }
    }
  };

  const activeId = open && results[active] ? `${listId}-${active}` : undefined;

  return (
    <div ref={root} className={cn("relative", compact ? "shrink-0" : "w-full")} onKeyDown={onKeyDown}>
      <button
        ref={trigger}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={activeId}
        aria-label={label && `${label}: ${current?.label ?? placeholder}`}
        aria-invalid={!!invalid}
        disabled={disabled}
        onClick={() => (open ? close() : show())}
        className={cn(inputClass, "flex cursor-pointer items-center justify-between gap-2 text-left disabled:cursor-default", compact && "w-auto", open && "border-espresso")}
      >
        <span className={cn("truncate", !text && "text-taupe")}>{text ?? placeholder}</span>
        <svg width="10" height="7" viewBox="0 0 9 6" fill="none" aria-hidden className={cn("shrink-0 transition-transform duration-300", open && "rotate-180")}>
          <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : place.up ? 6 : -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          data-lenis-prevent
          className={cn(
            "absolute z-40 flex flex-col overflow-hidden border border-espresso/15 bg-white shadow-[0_24px_50px_-28px_rgb(58_47_38/0.55)]",
            place.up ? "bottom-full mb-2" : "top-full mt-2",
          )}
          style={{ left: place.left, width: place.width, maxHeight: place.height }}
        >
          {searchable && (
            <input
              ref={searchRef}
              type="text"
              role="combobox"
              aria-expanded
              aria-controls={listId}
              aria-activedescendant={activeId}
              aria-autocomplete="list"
              aria-label="Search the list"
              placeholder="Search"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              className="w-full shrink-0 border-b border-espresso/15 bg-transparent px-4 py-3 text-[1rem] outline-none placeholder:text-taupe focus-visible:outline-none"
            />
          )}
          <ul ref={list} id={listId} role="listbox" aria-label={label ?? "Options"} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain py-1">
            {results.map((o, i) => (
              <li
                key={o.value}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={o.value === value}
                onPointerMove={(e) => e.pointerType === "mouse" && i !== active && setActive(i)}
                // keep the focus where it is, so the keyboard carries on working
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(o)}
                className={cn("flex min-h-11 cursor-pointer items-center gap-3 px-4 py-2 text-[1rem] leading-snug", i === active && "bg-espresso/10", o.value === value && "font-medium")}
              >
                <span className="min-w-0 flex-1">{o.label}</span>
                {o.note && <span className="shrink-0 text-small font-normal text-taupe tabular-nums">{o.note}</span>}
                <svg width="12" height="9" viewBox="0 0 12 9" fill="none" aria-hidden className={cn("shrink-0", o.value !== value && "invisible")}>
                  <path d="M1 4.5l3.2 3.2L11 1" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </li>
            ))}
          </ul>
          {results.length === 0 && (
            <p role="status" className="px-4 pb-4 text-small text-taupe">
              Nothing matches “{query}”.
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
}
