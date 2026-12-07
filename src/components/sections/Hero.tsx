import Link from "next/link";
import { hero, studio } from "@/content/site";
import { Photo } from "@/components/ui/Photo";

/**
 * Stepped title, two photographs.
 * One DOM for every width: on a phone the parts flow in order; from 768px up
 * each part is placed on the 12-column grid (positions live in globals.css, .hero-*).
 */
export function Hero() {
  const [first, second] = hero.lines;

  return (
    <section aria-labelledby="hero-title" className="hero">
      <div className="hero-small">
        <Photo picture={hero.pictureSmall} ratio="16 / 10" reveal={false} sizes="(min-width: 768px) 25vw, 46vw" className="load-picture" />
      </div>

      <h1 id="hero-title" className="hero-title text-display">
        <span className="mask-line hero-line-1">
          <span style={{ ["--i" as string]: 0 }}>{first}</span>
        </span>{" "}
        <span className="mask-line hero-line-2">
          <span style={{ ["--i" as string]: 1 }}>{second}</span>
        </span>
      </h1>

      <div className="hero-tall">
        <div className="load-picture h-full" style={{ ["--d" as string]: "220ms" }}>
          <Photo
            picture={hero.pictureTall}
            ratio="4 / 5"
            reveal={false}
            preload
            speed={0.08}
            sizes="(min-width: 768px) 30vw, 72vw"
          />
        </div>
      </div>

      <div className="hero-copy">
        <p className="load-fade max-w-[36ch] text-lead leading-[1.4]" style={{ ["--d" as string]: "460ms" }}>
          {studio.description}
        </p>
        <div className="load-fade mt-6 md:mt-8" style={{ ["--d" as string]: "540ms" }}>
          <Link href={hero.cta.href} className="btn">
            {hero.cta.label} <span className="arrow" aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
