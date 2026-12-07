import { intro } from "@/content/site";
import { Photo } from "@/components/ui/Photo";

/**
 * Pinned sentence, photographs pass.
 * From 768px: the statement holds in the left half while three photographs at
 * different sizes scroll past in the right half (never over the words).
 * Phone: the statement, then the photographs at alternating widths.
 */
export function Intro() {
  const [a, b, c] = intro.pictures;

  return (
    <section aria-label="How we work" className="frame grid-12 pt-28 md:pt-40">
      <div className="col-span-12 md:col-span-5">
        <div className="md:sticky md:top-0 md:flex md:h-[100svh] md:items-center">
          <div>
            <p data-r className="font-display text-lead leading-[1.2]">
              {intro.statement}
            </p>
          </div>
        </div>
      </div>

      <div className="col-span-12 mt-14 flex flex-col gap-10 md:col-span-6 md:col-start-7 md:mt-[20svh] md:gap-[18svh] md:pb-[24svh]">
        <div className="w-[64%] md:ml-auto md:w-[72%]">
          <Photo picture={a} ratio="4 / 5" sizes="(min-width: 768px) 36vw, 64vw" speed={0.06} />
        </div>
        <div className="ml-auto w-[78%] md:ml-0 md:w-full">
          <Photo picture={b} ratio="16 / 10" sizes="(min-width: 768px) 50vw, 78vw" speed={0.06} />
        </div>
        <div className="w-[52%] md:ml-[34%] md:w-[48%]">
          <Photo picture={c} ratio="1 / 1" sizes="(min-width: 768px) 24vw, 52vw" speed={0.06} />
        </div>
      </div>
    </section>
  );
}
