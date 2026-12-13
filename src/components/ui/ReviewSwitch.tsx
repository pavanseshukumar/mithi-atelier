"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { scrollToY } from "@/components/motion/SmoothScroll";
import { ScrollTrigger } from "@/lib/gsap";
import { exitReview, rememberChoice, rememberedChoice, reviewMode } from "@/lib/review";

type Option = { id: string; label: string };
/** `group` is the name used in the address and the markup, `label` what the bar calls it. */
export type ReviewGroup = { group: string; label: string; options: readonly Option[]; initial: string };

/**
 * Review bar for choosing between design options, one row of buttons per section. Shown only in
 * review mode (see lib/review), so visitors see the default options and never the bar. Each option
 * is an element marked data-review-group="<group>" data-review-option="<id>"; ?<group>=<id> opens
 * on that option, and the last choice is remembered while moving between pages. Choosing an option
 * brings its section to the top of the screen. The bar's height is kept in --review-bar, so fixed things can stand on it.
 */
export function ReviewSwitch({ groups }: { groups: readonly ReviewGroup[] }) {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<Record<string, string>>(() => Object.fromEntries(groups.map((g) => [g.group, g.initial])));

  useEffect(() => {
    const on = reviewMode();
    const params = new URLSearchParams(window.location.search);
    const asked: Record<string, string> = {};
    for (const { group, options } of groups) {
      const valid = (id: string | null) => options.find((o) => o.id === id)?.id;
      const id = valid(params.get(group)) ?? (on ? valid(rememberedChoice(group)) : undefined);
      if (id) asked[group] = id;
    }
    // reading the address after hydration keeps the page static
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(on);
    setCurrent((c) => ({ ...c, ...asked }));
  }, [groups]);

  useEffect(() => {
    for (const { group } of groups) {
      document.querySelectorAll<HTMLElement>(`[data-review-group="${group}"]`).forEach((el) => {
        el.hidden = el.dataset.reviewOption !== current[group];
      });
    }
    ScrollTrigger.refresh();
  }, [current, groups]);

  useEffect(() => {
    const el = bar.current;
    if (!open || !el) return;
    const root = document.documentElement;
    const ro = new ResizeObserver(() => root.style.setProperty("--review-bar", `${el.offsetHeight}px`));
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--review-bar");
    };
  }, [open]);

  const choose = (group: string, id: string) => {
    setCurrent((c) => ({ ...c, [group]: id }));
    rememberChoice(group, id);
    const url = new URL(window.location.href);
    url.searchParams.set(group, id);
    window.history.replaceState(window.history.state, "", url);
    // two frames on, the options have swapped and the section has its new height
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = document.querySelector<HTMLElement>(`[data-review-group="${group}"]:not([hidden])`);
        if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY);
      }),
    );
  };

  if (!open) return null;

  // on <body>, since <main> is its own layer and would leave the bar under the back-to-top button
  return createPortal(
    <div ref={bar} role="region" aria-label="Design review" className="fixed inset-x-0 bottom-0 z-[70] border-t border-ivory/10 bg-espresso-deep/95 text-ivory backdrop-blur">
      <div className="frame flex flex-wrap items-center gap-x-8 gap-y-2 py-3 text-small">
        {groups.map(({ group, label, options }) => (
          <div key={group} className="flex max-w-full items-center gap-3">
            <span className="label shrink-0 text-ivory/60 max-sm:tracking-[0.08em]">{label}</span>
            {/* phones: one line per section, swiped sideways */}
            <div role="group" aria-label={label} className="flex min-w-0 gap-2 overflow-x-auto p-px [scrollbar-width:none]">
              {options.map(({ id, label: l }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={current[group] === id}
                  onClick={() => choose(group, id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 whitespace-nowrap transition-colors ${current[group] === id ? "bg-ivory text-espresso-deep" : "text-ivory/75 ring-1 ring-ivory/25 ring-inset hover:text-ivory"}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        ))}
        <button type="button" onClick={exitReview} className="u-link ml-auto text-ivory/60 hover:text-ivory">
          Exit review
        </button>
      </div>
    </div>,
    document.body,
  );
}
