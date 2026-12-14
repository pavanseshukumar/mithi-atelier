"use client";

import Image from "next/image";
import { useState } from "react";
import { RowButtons, moved } from "@/components/owner/GalleryEditor";
import { PictureEditor } from "@/components/owner/PictureEditor";
import { driveUrl } from "@/lib/drive";
import type { ProjectInput } from "@/lib/project-form";
import { edited, stored } from "./picture";

type Value = ProjectInput["details"];
const MAX = 12;

/** A photograph with numbered notes: click it to add one, or choose a note and click its new place. */
export function DetailsEditor({ value, onChange }: { value: Value; onChange: (update: (v: Value) => Value) => void }) {
  const [moving, setMoving] = useState<number | null>(null);
  const { picture, notes } = value;
  const setNote = (i: number, patch: Partial<Value["notes"][number]>) =>
    onChange((v) => ({ ...v, notes: v.notes.map((n, k) => (k === i ? { ...n, ...patch } : n)) }));

  return (
    <div className="grid gap-6">
      <PictureEditor value={edited(picture)} onChange={(p) => onChange((v) => ({ ...v, picture: stored(p) }))} crops={[]} minWidth={1600} />
      {picture && (
        <div>
          <p className="text-small font-medium">Notes</p>
          <p className="text-small text-taupe" role="status">
            {moving !== null
              ? `Now click the new place for note ${moving + 1}.`
              : notes.length < MAX
                ? "Click the photograph where a note belongs."
                : "That is the most notes one photograph can hold."}
          </p>
          <div
            data-notes-photo
            className="relative mt-3 w-full max-w-[760px] cursor-crosshair overflow-hidden bg-stone/40"
            style={{ aspectRatio: `${picture.width} / ${picture.height}` }}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const at = { x: Math.round(((e.clientX - r.left) / r.width) * 1000) / 10, y: Math.round(((e.clientY - r.top) / r.height) * 1000) / 10 };
              if (moving !== null) {
                setNote(moving, at);
                setMoving(null);
              } else if (notes.length < MAX) {
                onChange((v) => ({ ...v, notes: [...v.notes, { ...at, title: "", text: "" }] }));
              }
            }}
          >
            <Image src={driveUrl(picture.driveId)} alt="" fill unoptimized sizes="760px" className="object-cover" draggable={false} />
            {notes.map((n, i) => (
              <span
                key={i}
                className={`pointer-events-none absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[0.8rem] font-semibold ring-1 ring-ivory ${moving === i ? "bg-ivory text-espresso" : "bg-espresso-deep/80 text-ivory"}`}
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
              >
                {i + 1}
              </span>
            ))}
          </div>
          <ol className="mt-4 grid gap-3">
            {notes.map((n, i) => (
              <li key={i} className="grid gap-2 border border-espresso/15 bg-white/60 p-3 sm:grid-cols-[2rem_1fr_auto] sm:items-start">
                <span className="text-small font-semibold">{i + 1}</span>
                <span className="grid gap-2">
                  <input
                    value={n.title}
                    onChange={(e) => setNote(i, { title: e.target.value })}
                    maxLength={100}
                    placeholder="Title, e.g. Globe pendants"
                    aria-label={`Title of note ${i + 1}`}
                    className="owner-field"
                  />
                  <input value={n.text} onChange={(e) => setNote(i, { text: e.target.value })} maxLength={400} placeholder="A sentence about it" aria-label={`Text of note ${i + 1}`} className="owner-field" />
                  <button type="button" onClick={() => setMoving(moving === i ? null : i)} className="justify-self-start text-small underline underline-offset-4">
                    {moving === i ? "Leave it where it is" : "Move its number on the photograph"}
                  </button>
                </span>
                <RowButtons
                  what={`note ${i + 1}`}
                  index={i}
                  count={notes.length}
                  onMove={(to) => {
                    setMoving(null);
                    onChange((v) => ({ ...v, notes: moved(v.notes, i, to) }));
                  }}
                  onRemove={() => {
                    setMoving(null);
                    onChange((v) => ({ ...v, notes: v.notes.filter((_, k) => k !== i) }));
                  }}
                />
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
