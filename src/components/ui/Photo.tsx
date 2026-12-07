import Image from "next/image";
import type { Picture } from "@/content/site";
import { cn } from "@/lib/cn";

type Props = {
  picture: Picture;
  /** CSS aspect-ratio, e.g. "4 / 5". Defaults to the picture's own ratio. */
  ratio?: string;
  className?: string;
  sizes?: string;
  /** Opens from the bottom as it scrolls into view. */
  reveal?: boolean;
  /** Parallax drift, as a fraction of its height (0.06–0.15 reads well). */
  speed?: number;
  preload?: boolean;
  caption?: string;
};

export function Photo({
  picture,
  ratio,
  className,
  sizes = "(min-width: 768px) 50vw, 100vw",
  reveal = true,
  speed,
  preload,
  caption,
}: Props) {
  const frame = (
    <div
      className={cn("photo", !caption && className)}
      style={{ aspectRatio: ratio ?? `${picture.width} / ${picture.height}` }}
      {...(reveal ? { "data-r-img": "" } : {})}
    >
      <div
        className={cn("absolute inset-0", speed && "-inset-y-[12%]")}
        {...(speed ? { "data-speed": String(speed) } : {})}
      >
        <Image
          src={picture.src}
          alt={picture.alt}
          fill
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          loading={preload ? "eager" : "lazy"}
          className="object-cover"
        />
      </div>
    </div>
  );

  if (!caption) return frame;
  return (
    <figure className={className}>
      {frame}
      <figcaption className="mt-3 text-small text-muted">{caption}</figcaption>
    </figure>
  );
}
