"use client";

import Image from "next/image";
import { useId, useState, useTransition } from "react";
import type { Crop } from "@/content/picture-slots";
import { driveUrl, readDriveLink } from "@/lib/drive";
import { checkPictureAction } from "@/app/owner/picture-actions";
import { Thumb } from "./Thumb";

export type EditedPicture = { src: string; width: number; height: number; driveId?: string; alt: string; focus: string };

const numbers = (focus: string) => {
  const [x, y] = focus.split(" ").map((v) => Number.parseFloat(v));
  return { x: Number.isFinite(x) ? x : 50, y: Number.isFinite(y) ? y : 50 };
};

/**
 * Chooses a picture by its Drive link, then what must stay in view and how it is described.
 * The parent holds the picture. Without `crops` it is shown whole, so there is nothing to keep in view.
 */
export function PictureEditor({
  value: pic,
  onChange: setPic,
  crops,
  minWidth,
  altRequired,
}: {
  value: EditedPicture | null;
  onChange: (p: EditedPicture) => void;
  crops: Crop[];
  minWidth: number;
  altRequired?: boolean;
}) {
  const id = useId();
  const [link, setLink] = useState("");
  const [problem, setProblem] = useState("");
  const [checking, start] = useTransition();
  const focus = numbers(pic?.focus ?? "50% 50%");
  const setFocus = (x: number, y: number) => pic && setPic({ ...pic, focus: `${Math.round(x)}% ${Math.round(y)}%` });

  const check = (value: string) => {
    const r = readDriveLink(value);
    if ("problem" in r) return setProblem(r.problem);
    setProblem("");
    start(async () => {
      const c = await checkPictureAction(r.id);
      if (!c.ok) return setProblem(c.problem);
      // a new picture: the old description and framing were about the previous one
      if (pic?.driveId !== c.id) setPic({ src: driveUrl(c.id), width: c.width, height: c.height, driveId: c.id, alt: "", focus: "50% 50%" });
      setLink("");
    });
  };

  return (
    <div className="grid gap-8">
      <div>
        <label htmlFor={`${id}-link`} className="text-small font-medium">
          {pic ? "Use another picture" : "Choose a picture"}
        </label>
        <p className="text-small text-taupe">In Google Drive: right-click the picture → Share → “Anyone with the link” → Copy link. Then paste it here.</p>
        <div className="mt-2 flex flex-wrap gap-2 sm:flex-nowrap">
          <input
            id={`${id}-link`}
            data-picture-link
            value={link}
            onChange={(e) => setLink(e.target.value)}
            onPaste={(e) => {
              const text = e.clipboardData.getData("text");
              if (text) {
                e.preventDefault();
                setLink(text);
                check(text);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault(); // the form is for saving
                check(link);
              }
            }}
            placeholder="https://drive.google.com/file/d/…"
            aria-describedby={`${id}-problem`}
            aria-invalid={!!problem}
            className="owner-field"
            autoComplete="off"
          />
          <button type="button" onClick={() => check(link)} disabled={checking} className="owner-btn owner-btn-line shrink-0 disabled:opacity-60">
            {checking ? "Checking…" : "Show it"}
          </button>
        </div>
        <p id={`${id}-problem`} data-picture-problem role="alert" className="mt-2 text-small text-[#8a3324]">
          {problem}
        </p>
      </div>

      {pic && (
        <>
          {pic.width < minWidth && (
            <p className="border-l-2 border-[#8a5a24] bg-[#8a5a24]/5 px-4 py-3 text-small">
              This picture is {pic.width} pixels wide and may look soft here. At least {minWidth} is better.
            </p>
          )}

          {crops.length > 0 && (
            <div className="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
              <div>
                <p className="text-small font-medium">What must stay in view</p>
                <p className="text-small text-taupe">Click the most important point. The site keeps it visible when it crops the picture.</p>
                <div
                  className="relative mx-auto mt-3 max-h-[60vh] cursor-crosshair overflow-hidden bg-stone/40"
                  style={{ aspectRatio: `${pic.width} / ${pic.height}` }}
                  onClick={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    setFocus(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
                  }}
                >
                  <Image key={pic.src} src={pic.src} alt="" fill unoptimized={pic.src.startsWith("http")} sizes="640px" className="object-cover" draggable={false} />
                  <span
                    className="pointer-events-none absolute size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-espresso/40 shadow-[0_0_0_1.5px_rgb(58_47_38/0.8)]"
                    style={{ left: `${focus.x}%`, top: `${focus.y}%` }}
                    aria-hidden
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-4 text-small text-taupe">
                  <label>
                    Left to right
                    <input type="range" min={0} max={100} value={focus.x} onChange={(e) => setFocus(+e.target.value, focus.y)} className="mt-1 block w-full accent-[var(--espresso)]" />
                  </label>
                  <label>
                    Top to bottom
                    <input type="range" min={0} max={100} value={focus.y} onChange={(e) => setFocus(focus.x, +e.target.value)} className="mt-1 block w-full accent-[var(--espresso)]" />
                  </label>
                </div>
              </div>
              <div>
                <p className="text-small font-medium">How it will look</p>
                <div className="mt-3 flex flex-wrap items-end gap-4">
                  {crops.map((c) => {
                    const [w, h] = c.ratio.split("/").map(Number);
                    return (
                      <figure key={c.label} style={{ width: w > h ? "100%" : w === h ? "46%" : "42%" }}>
                        <Thumb src={pic.src} focus={pic.focus} ratio={c.ratio} shape={c.shape} />
                        <figcaption className="mt-1.5 text-[0.8rem] text-taupe">{c.label}</figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <label className="grid gap-1 text-small font-medium">
            Describe the picture
            <span className="font-normal text-taupe">One sentence saying what is in it, for visitors who can&rsquo;t see it and for Google. For example: “A sunlit living room with a cream sofa.”</span>
            <input name="alt" value={pic.alt} onChange={(e) => setPic({ ...pic, alt: e.target.value })} required={altRequired} maxLength={250} className="owner-field" />
          </label>
        </>
      )}
    </div>
  );
}
