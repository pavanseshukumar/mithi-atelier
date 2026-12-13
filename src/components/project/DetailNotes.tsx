"use client";

import Image from "next/image";
import { useState } from "react";
import type { DetailNote, ProjectPicture } from "@/content/projects";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { cn } from "@/lib/cn";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Template · Annotated details. One photograph with numbered pins on the things that make the
 * room; the notes sit beside it. Pointing at (or focusing) a pin or a note lights up its pair.
 */
export function DetailNotes({ picture, notes, name }: { picture: ProjectPicture; notes: DetailNote[]; name: string }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="details" data-template="details" aria-labelledby="details-title" className="frame scroll-mt-24 pb-24 md:pb-36">
      <div className="grid-12 items-end gap-y-6">
        <h2 id="details-title" data-r className="text-h2 col-span-12 lg:col-span-7">
          In the <em className="italic">Details</em>
        </h2>
        <p data-r className="col-span-12 max-w-[40ch] text-espresso/85 lg:col-span-4 lg:col-start-9">
          The choices that make the room, one by one.
        </p>
      </div>

      <div className="grid-12 mt-12 gap-y-10 md:mt-16">
        <div className="col-span-12 lg:col-span-8">
          <div
            className="photo-grade relative overflow-hidden bg-stone/40"
            style={{ aspectRatio: `${picture.width} / ${picture.height}` }}
            data-r-img
          >
            {picture.placeholder && <PlaceholderTag />}
            <Image src={picture.src} alt={picture.alt} fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
            {notes.map((n, i) => (
              <button
                key={n.title}
                type="button"
                aria-label={`${num(i)}: ${n.title}`}
                aria-describedby={`note-${i}`}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => setActive((a) => (a === i ? null : i))}
                className={cn(
                  "absolute z-10 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[0.75rem] font-semibold tabular-nums",
                  "ring-1 ring-ivory/70 transition-[transform,background-color,color] duration-500 ease-[var(--ease-expo)]",
                  active === i ? "scale-125 bg-ivory text-espresso" : "bg-espresso-deep/70 text-ivory backdrop-blur-sm",
                )}
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
              >
                {num(i)}
                {/* a slow ring that breathes until the visitor points at it */}
                <span aria-hidden className="absolute inset-0 animate-ping rounded-full ring-1 ring-ivory/50 motion-reduce:hidden [animation-duration:2.4s]" />
              </button>
            ))}
          </div>
        </div>

        <ol className="col-span-12 lg:col-span-4" aria-label={`${name}: details`}>
          {notes.map((n, i) => (
            <li
              key={n.title}
              id={`note-${i}`}
              data-r
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className={cn(
                "grid grid-cols-[2.5rem_1fr] border-t border-espresso/15 py-5 transition-opacity duration-500 last:border-b",
                active !== null && active !== i && "opacity-40",
              )}
            >
              <span className="label pt-1.5 text-taupe tabular-nums">{num(i)}</span>
              <div>
                <h3 className="serif text-[1.375rem] leading-snug">{n.title}</h3>
                <p className="mt-1.5 text-small text-espresso/80">{n.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {picture.placeholder && <p className="mt-6 text-small text-taupe">Placeholder notes on a stand-in photograph, to be replaced with the project&apos;s own.</p>}
    </section>
  );
}
