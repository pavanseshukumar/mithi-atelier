"use client";

import { useId, useState } from "react";
import { checkPictureAction } from "@/app/owner/picture-actions";
import { driveUrl, readDriveLink } from "@/lib/drive";
import type { GalleryPicture } from "@/lib/project-form";
import { Thumb } from "./Thumb";

/** Moves an item of a list to another place in it. */
export function moved<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}

export function RowButtons({ what, index, count, onMove, onRemove }: { what: string; index: number; count: number; onMove: (to: number) => void; onRemove: () => void }) {
  const cls = "grid size-9 place-items-center border border-espresso/25 text-small hover:bg-espresso/5 disabled:opacity-30";
  return (
    <span className="flex shrink-0 gap-1">
      <button type="button" className={cls} disabled={index === 0} onClick={() => onMove(index - 1)} aria-label={`Move ${what} up`}>
        ↑
      </button>
      <button type="button" className={cls} disabled={index === count - 1} onClick={() => onMove(index + 1)} aria-label={`Move ${what} down`}>
        ↓
      </button>
      <button type="button" className={cls} onClick={onRemove} aria-label={`Remove ${what}`}>
        ✕
      </button>
    </span>
  );
}

type Props = { value: GalleryPicture[]; onChange: (update: (list: GalleryPicture[]) => GalleryPicture[]) => void; what: string };

/** A list of pictures: many Drive links pasted at once, then put in order (by dragging or with the arrows) and captioned. */
export function GalleryEditor({ value, onChange, what }: Props) {
  const id = useId();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState("");
  const [problems, setProblems] = useState<string[]>([]);
  const [drag, setDrag] = useState<number | null>(null);

  const add = async () => {
    const links = text.split(/[\s,]+/).filter(Boolean);
    const problem: string[] = [];
    const left: string[] = [];
    const have = new Set(value.map((p) => p.driveId));
    for (const [i, link] of links.entries()) {
      setBusy(`Checking ${i + 1} of ${links.length}…`);
      const r = readDriveLink(link);
      const c =
        "problem" in r
          ? { ok: false as const, problem: r.problem }
          : await checkPictureAction(r.id).catch(() => ({ ok: false as const, problem: "The check did not go through. Please try again." }));
      if (!c.ok) {
        left.push(link);
        problem.push(`Link ${left.length}: ${c.problem}`);
      } else if (!have.has(c.id)) {
        have.add(c.id);
        onChange((list) => [...list, { driveId: c.id, width: c.width, height: c.height, alt: "", focus: "50% 50%", caption: "" }]);
      }
    }
    setBusy("");
    setProblems(problem);
    setText(left.join("\n")); // only what still needs attention stays
  };

  const set = (i: number, patch: Partial<GalleryPicture>) => onChange((list) => list.map((p, k) => (k === i ? { ...p, ...patch } : p)));

  return (
    <div>
      <label htmlFor={id} className="text-small font-medium">
        Add pictures
      </label>
      <p className="text-small text-taupe">Paste one or more Google Drive links. In Drive you can select several pictures at once, then Share → Copy links.</p>
      <div className="mt-2 flex flex-wrap items-start gap-2 sm:flex-nowrap">
        <textarea
          id={id}
          value={text}
          onChange={(e) => setText(e.target.value)}
          readOnly={!!busy}
          rows={2}
          className="owner-field"
          placeholder="https://drive.google.com/file/d/…"
          spellCheck={false}
        />
        <button type="button" onClick={add} disabled={!!busy || !text.trim()} className="owner-btn owner-btn-line shrink-0 disabled:opacity-60">
          {busy || "Add"}
        </button>
      </div>
      {problems.length > 0 && (
        <ul role="alert" className="mt-2 text-small text-[#8a3324]">
          {problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {value.length > 0 && (
        <ol className="mt-5 grid gap-3">
          {value.map((p, i) => (
            <li
              key={p.driveId}
              onDragOver={(e) => drag !== null && e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (drag !== null) onChange((list) => moved(list, drag, i));
                setDrag(null);
              }}
              className={`flex flex-wrap items-start gap-3 border bg-white/60 p-3 sm:flex-nowrap ${drag === i ? "border-espresso opacity-50" : "border-espresso/15"}`}
            >
              <span draggable onDragStart={() => setDrag(i)} onDragEnd={() => setDrag(null)} className="block w-28 shrink-0 cursor-grab" title="Drag to change the order">
                <Thumb src={driveUrl(p.driveId, 600)} focus={p.focus} ratio="4 / 3" />
              </span>
              <span className="order-last grid w-full gap-2 sm:order-none sm:flex-1">
                <input
                  value={p.caption}
                  onChange={(e) => set(i, { caption: e.target.value })}
                  maxLength={200}
                  placeholder="Caption under the picture (optional)"
                  aria-label={`Caption of ${what} ${i + 1}`}
                  className="owner-field"
                />
                <input
                  value={p.alt}
                  onChange={(e) => set(i, { alt: e.target.value })}
                  maxLength={250}
                  placeholder="What is in the picture, for Google and for those who can’t see it"
                  aria-label={`Description of ${what} ${i + 1}`}
                  className="owner-field"
                />
              </span>
              <span className="ml-auto">
                <RowButtons
                  what={`${what} ${i + 1}`}
                  index={i}
                  count={value.length}
                  onMove={(to) => onChange((list) => moved(list, i, to))}
                  onRemove={() => onChange((list) => list.filter((_, k) => k !== i))}
                />
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
