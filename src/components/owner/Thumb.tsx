"use client";

import Image from "next/image";
import { useState } from "react";
import type { Crop } from "@/content/picture-slots";
import { cn } from "@/lib/cn";

const shapes = { arch: "rounded-t-[999px]", circle: "rounded-full" };

/** A picture as the site crops it. Loaded straight from its source, and says so when it no longer loads. */
export function Thumb({ src, focus, ratio, shape, className }: { src: string; focus?: string; ratio: string; shape?: Crop["shape"]; className?: string }) {
  const [failed, setFailed] = useState<string | null>(null);
  return (
    <span className={cn("relative block overflow-hidden bg-stone/40", shape && shapes[shape], className)} style={{ aspectRatio: ratio }}>
      {failed === src ? (
        <span className="absolute inset-0 grid place-items-center p-3 text-center text-[0.8rem] text-[#8a3324]">This picture no longer loads. Please check that it is still shared in Drive.</span>
      ) : (
        <Image
          src={src}
          alt=""
          fill
          // local pictures are large: those go through the resizer, Drive resizes its own
          unoptimized={src.startsWith("http")}
          sizes="420px"
          onError={() => setFailed(src)}
          className="object-cover"
          style={{ objectPosition: focus }}
        />
      )}
    </span>
  );
}
