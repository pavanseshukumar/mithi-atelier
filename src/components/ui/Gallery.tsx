"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { Lightbox, type GalleryItem } from "@/components/ui/Lightbox";
import { cn } from "@/lib/cn";

/** An uneven editorial gallery; any picture opens full screen (arrows, swipe-free keys, Esc). */
export function Gallery({ items, label }: { items: GalleryItem[]; label: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  if (!items.length) return null;

  return (
    <>
      <ul className="grid-12 gap-y-[var(--g)]" aria-label={label}>
        {items.map((it, i) => {
          const wide = i % 3 === 0;
          return (
            <li key={it.src + i} className={cn("col-span-12", wide ? "md:col-span-8" : "md:col-span-4", i % 3 === 2 && "md:mt-24")}>
              <button type="button" onClick={() => setIndex(i)} className="group block w-full cursor-pointer text-left" aria-label={`View full screen: ${it.alt}`}>
                <div className="relative overflow-hidden" style={{ aspectRatio: wide ? "16 / 10" : "4 / 5" }} data-r-img>
                  <Image
                    src={it.src}
                    alt={it.alt}
                    fill
                    sizes={wide ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                    className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.03]"
                    style={{ objectPosition: it.focus }}
                  />
                </div>
                {it.caption && <p className="mt-3 text-small text-taupe">{it.caption}</p>}
              </button>
            </li>
          );
        })}
      </ul>

      <Lightbox items={items} label={label} index={index} onStep={step} onClose={close} />
    </>
  );
}
