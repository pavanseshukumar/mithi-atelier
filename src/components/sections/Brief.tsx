"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { brief, studio } from "@/content/site";
import { cn } from "@/lib/cn";

const MAX = 5;
/** Uneven tile layouts on a 4×3 board, one per count, each filling all 12 cells: [columns, rows]. */
const layouts: Record<number, [number, number][]> = {
  1: [[4, 3]],
  2: [[3, 3], [1, 3]],
  3: [[2, 3], [2, 2], [2, 1]],
  4: [[2, 3], [2, 1], [1, 2], [1, 2]],
  5: [[2, 2], [2, 1], [2, 1], [1, 1], [3, 1]],
};

/**
 * The live thing: pick a room and up to five materials; they arrange
 * themselves as a sample board at uneven sizes, and the board can be sent
 * to the studio as the start of a brief (a prefilled email).
 */
export function Brief() {
  const reduce = useReducedMotion();
  const [room, setRoom] = useState<string>(brief.rooms[0]);
  const [picked, setPicked] = useState<string[]>(["lime", "oak", "brass"]);

  const chosen = useMemo(
    () => picked.map((id) => brief.materials.find((m) => m.id === id)!).filter(Boolean),
    [picked],
  );

  const toggle = (id: string) =>
    setPicked((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= MAX ? [...cur.slice(1), id] : [...cur, id],
    );

  const mailto = useMemo(() => {
    const subject = `A brief: ${room}`;
    const body = [
      `Hello ${studio.name},`,
      "",
      `I'd like to talk about a ${room.toLowerCase()}.`,
      chosen.length ? `Materials I'm drawn to: ${chosen.map((m) => m.name).join(", ")}.` : "",
      "",
      "Where it is:",
      "Rough size:",
      "When I'd like to start:",
    ]
      .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
      .join("\n");
    return `mailto:${studio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [room, chosen]);

  const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 260, damping: 32, mass: 0.9 };

  return (
    <section id="brief" aria-labelledby="brief-title" className="scroll-mt-16 bg-surface py-24 lg:py-32">
      <div className="frame grid-12 gap-y-12">
        {/* Controls */}
        <div className="col-span-12 lg:col-span-5">
          <h2 id="brief-title" data-r className="text-head">
            {brief.heading}
          </h2>
          <p data-r className="mt-6 max-w-[42ch] text-body">
            {brief.sentence}
          </p>

          <fieldset data-r className="mt-10">
            <legend className="text-small text-muted">The room</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {brief.rooms.map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={room === r}
                  onClick={() => setRoom(r)}
                  className={cn(
                    "min-h-11 px-4 py-2 text-small font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.97]",
                    room === r ? "bg-ink text-field-1-ink" : "bg-bg/60 text-ink hover:bg-bg",
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset data-r className="mt-8">
            <legend className="text-small text-muted">
              Materials you are drawn to <span className="text-ink">({picked.length} of {MAX})</span>
            </legend>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {brief.materials.map((m) => {
                const on = picked.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(m.id)}
                    className={cn(
                      "group flex min-h-11 items-center gap-3 px-2.5 py-2 text-left text-small font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.97]",
                      on ? "bg-ink text-field-1-ink" : "bg-bg/60 hover:bg-bg",
                    )}
                  >
                    <span
                      aria-hidden
                      className="size-6 shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{ background: m.color }}
                    />
                    {m.name}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* The board */}
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-display text-lead" aria-live="polite">
              {room}
            </p>
            <p className="text-small text-muted">Sample board</p>
          </div>

          <motion.ul
            layout={!reduce}
            className="relative mt-4 grid aspect-[4/3] grid-cols-4 grid-rows-3 gap-2 bg-bg p-2"
            aria-label={`Sample board for a ${room.toLowerCase()}`}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {chosen.map((m, i) => {
                const [c, r] = layouts[chosen.length]?.[i] ?? [1, 1];
                return (
                  <motion.li
                    key={m.id}
                    layout={!reduce}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={spring}
                    className="relative flex items-end p-3"
                    style={{ gridColumn: `span ${c}`, gridRow: `span ${r}`, background: m.color, color: m.ink }}
                  >
                    <span className="text-small font-semibold">{m.name}</span>
                  </motion.li>
                );
              })}
            </AnimatePresence>
            {chosen.length === 0 && (
              <li className="col-span-4 row-span-3 flex items-center justify-center p-6 text-center text-muted">
                Choose a few materials and they will be laid out here.
              </li>
            )}
          </motion.ul>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={mailto} className="btn">
              Send this brief <span className="arrow" aria-hidden>→</span>
            </a>
            <p className="text-small text-muted">Opens your email with the board written out.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
