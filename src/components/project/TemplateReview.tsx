"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { exitReview, reviewMode } from "@/lib/review";

const templates = [
  { id: "rooms", label: "Room by Room" },
  { id: "details", label: "In the Details" },
] as const;

type Id = (typeof templates)[number]["id"];

/**
 * Review bar for choosing case-study templates. Shown only in review mode (see lib/review),
 * so visitors never see it. Each template can be jumped to or switched off, to
 * compare the page with and without it.
 */
export function TemplateReview() {
  const [open, setOpen] = useState(false);
  const [off, setOff] = useState<Set<Id>>(new Set());

  useEffect(() => {
    // reading the address after hydration keeps the page static
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(reviewMode());
  }, []);

  useEffect(() => {
    if (!open) return;
    templates.forEach(({ id }) => {
      const el = document.querySelector<HTMLElement>(`[data-template="${id}"]`);
      if (el) el.hidden = off.has(id);
    });
    ScrollTrigger.refresh();
  }, [off, open]);

  if (!open) return null;

  const toggle = (id: Id) =>
    setOff((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <div role="region" aria-label="Template review" className="fixed inset-x-0 bottom-0 z-[70] border-t border-ivory/10 bg-espresso-deep/95 text-ivory backdrop-blur">
      <div className="frame flex flex-wrap items-center gap-x-6 gap-y-3 py-3 text-small">
        <span className="label text-ivory/60">Template review</span>
        {templates.map(({ id, label }) => {
          const on = !off.has(id);
          return (
            <span key={id} className="flex items-center gap-2">
              <button
                type="button"
                role="switch"
                aria-checked={on}
                onClick={() => toggle(id)}
                className={`relative h-5 w-9 rounded-full transition-colors ${on ? "bg-ivory" : "bg-ivory/20"}`}
              >
                <span className={`absolute top-0.5 size-4 rounded-full bg-espresso-deep transition-[left] ${on ? "left-[18px]" : "left-0.5"}`} />
                <span className="sr-only">Show {label}</span>
              </button>
              <a href={`#${id}`} className={`u-link ${on ? "" : "pointer-events-none text-ivory/40"}`}>
                {label}
              </a>
            </span>
          );
        })}
      <button type="button" onClick={exitReview} className="u-link ml-auto text-ivory/60 hover:text-ivory">
        Exit review
      </button>
      </div>
    </div>
  );
}
