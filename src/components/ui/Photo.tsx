import Image from "next/image";
import type { Picture } from "@/content/site";
import { cn } from "@/lib/cn";

type Props = {
  picture: Picture;
  ratio?: string;
  className?: string;
  sizes?: string;
  reveal?: boolean;
  speed?: number;
  preload?: boolean;
  caption?: string;
};

/** A photograph with the house grade, an optional reveal and parallax drift. */
export function Photo({ picture, ratio, className, sizes = "(min-width: 768px) 50vw, 100vw", reveal = true, speed, preload, caption }: Props) {
  const frame = (
    <div
      className={cn("photo-grade relative overflow-hidden bg-stone/40", !caption && className)}
      style={{ aspectRatio: ratio ?? `${picture.width} / ${picture.height}` }}
      {...(reveal ? { "data-r-img": "" } : {})}
    >
      <div className={cn("absolute inset-0", speed && "-inset-y-[12%]")} {...(speed ? { "data-speed": String(speed) } : {})}>
        <Image
          src={picture.src}
          alt={picture.alt}
          fill
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          loading={preload ? "eager" : "lazy"}
          className="object-cover"
          style={{ objectPosition: picture.focus }}
        />
      </div>
    </div>
  );
  if (!caption) return frame;
  return (
    <figure className={className}>
      {frame}
      <figcaption className="mt-3 text-small text-taupe">{caption}</figcaption>
    </figure>
  );
}
