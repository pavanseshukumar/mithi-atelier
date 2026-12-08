import Link from "next/link";
import { home } from "@/content/home";
import type { Picture } from "@/content/site";
import { Star } from "@/components/ui/Marquee";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

type Props = {
  heading?: string;
  text?: string;
  button?: { label: string; href: string; short?: string };
  label?: string;
  prompts?: { title: string; text: string }[];
  secondary?: { label: string; href: string } | null;
  notes?: string[];
  picture?: Picture;
  caption?: string;
};

/** Sets the heading's last word in italic: "Every Home Begins with a *Story.*" */
function Heading({ text }: { text: string }) {
  const i = text.trimEnd().lastIndexOf(" ");
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)} <em className="text-taupe-brand italic">{text.slice(i + 1)}</em>
    </>
  );
}

/**
 * The closing invitation. On the left, the story we ask for; on the right, a room
 * seen through the atelier's arch, as tall as the invitation, with a caption card
 * laid against it — the drawing first, then the home.
 */
export function ClosingCta({
  heading = home.cta.heading,
  text = home.cta.text,
  button = home.cta.button,
  label = home.cta.label,
  prompts = home.cta.prompts,
  secondary = home.cta.secondary,
  notes = home.cta.notes,
  picture = home.cta.picture,
  caption = home.cta.caption,
}: Props) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden pt-28 pb-24 md:pt-40 md:pb-32">
      {/* the drawing sheet, fading out at its edges */}
      <div
        className="paper-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_45%,black,transparent)]"
        aria-hidden
      />

      <div className="frame">
        {/* sheet header */}
        <div className="flex items-center gap-5 text-taupe">
          <Star className="size-3.5 shrink-0 text-taupe-brand" />
          <p data-r className="label shrink-0">
            {label}
          </p>
          <span data-line className="h-px flex-1 bg-line" aria-hidden />
          <p data-r className="label hidden shrink-0 md:block">
            Sheet — Final
          </p>
        </div>

        <div className="grid-12 mt-14 items-center gap-y-20 md:mt-20 lg:items-stretch">
          {/* the invitation */}
          <div className="col-span-12 lg:col-span-7 xl:col-span-6">
            <h2 id="cta-title" data-r className="max-w-[13ch] text-[clamp(3rem,1.4rem+5vw,7rem)] leading-[0.95]">
              <Heading text={heading} />
            </h2>
            <p data-r className="mt-8 max-w-[46ch] text-espresso/85 md:text-[1.1875rem]">
              {text}
            </p>

            {prompts.length > 0 && (
              <ol className="mt-12 max-w-[34rem]">
                {prompts.map((p, i) => (
                  <li
                    key={p.title}
                    data-r
                    className="group grid grid-cols-[3rem_1fr] gap-x-4 border-t border-line py-5 last:border-b"
                  >
                    <span className="label pt-2 text-taupe tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-[1.625rem] leading-tight transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1.5">
                        {p.title}
                      </h3>
                      <p className="mt-1.5 text-small text-taupe">{p.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}

            <div data-r className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
              {/* phones: the full measure, its label kept to one line */}
              <Button href={button.href} short={button.short} className="w-full whitespace-nowrap max-[379px]:gap-3 max-[379px]:px-5 max-[379px]:tracking-[0.1em] sm:w-auto">
                {button.label}
              </Button>
              {secondary && (
                <p className="text-taupe">
                  {secondary.label}{" "}
                  <Link href={secondary.href} className="text-link whitespace-nowrap text-espresso">
                    Talk to us
                  </Link>
                </p>
              )}
            </div>
          </div>

          {/* the room, in the atelier's arch: as tall as the invitation beside it */}
          <div className="relative col-span-12 sm:col-span-10 sm:col-start-2 md:col-span-8 md:col-start-3 lg:col-span-5 lg:col-start-8 lg:self-stretch">
            <div className="relative mx-auto h-full max-w-[460px] lg:mr-0 lg:max-w-none lg:pl-[10%]">
              <div className="relative h-full p-3">
                {/* the fine outline arch the inner pages open with */}
                <div className="absolute inset-0 rounded-t-[999px] border border-b-0 border-espresso/30" aria-hidden />
                <div className="photo-grade relative aspect-[4/5] overflow-hidden rounded-t-[999px] lg:aspect-auto lg:h-full lg:min-h-[560px]" data-r-img>
                  <div className="absolute -inset-y-[8%] inset-x-0" data-speed="0.06">
                    <Image src={picture.src} alt={picture.alt} fill sizes="(min-width: 1024px) 36vw, 80vw" className="object-cover object-[38%_50%]" />
                  </div>
                </div>
                {/* keystone */}
                <span className="absolute top-0 left-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-espresso/30 bg-ivory text-taupe-brand" aria-hidden>
                  <Star className="size-4" />
                </span>
              </div>

              {/* the caption, laid against the picture like a card on the drawing table */}
              <div
                data-r
                className="absolute bottom-10 left-0 max-w-[17rem] max-sm:bottom-6 max-sm:max-w-none max-sm:px-5 max-sm:py-4 border border-espresso/10 bg-ivory/95 px-6 py-5 shadow-[0_24px_50px_-28px_rgb(58_47_38/0.55)] backdrop-blur-sm max-lg:-left-2 sm:max-lg:-left-8"
              >
                <p className="label flex items-center gap-2.5 whitespace-nowrap text-taupe">
                  <span className="h-px w-5 bg-taupe-brand" aria-hidden />
                  Your story · to scale
                </p>
                <p className="serif mt-3 text-[1.2rem] leading-snug italic sm:text-[1.45rem]">{caption}</p>
              </div>
            </div>
          </div>
        </div>

        {/* what follows the first conversation */}
        {notes.length > 0 && (
          <ul className="mt-24 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-line pt-8 text-taupe md:mt-32 md:justify-between">
            {notes.map((n, i) => (
              <li key={n} data-r className="label flex items-center gap-8">
                {i > 0 && <Star className="hidden size-2.5 text-taupe-brand md:inline-block" />}
                {n}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
