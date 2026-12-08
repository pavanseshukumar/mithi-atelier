import Link from "next/link";
import { home } from "@/content/home";
import type { Picture } from "@/content/site";
import { Star } from "@/components/ui/Marquee";
import { Photo } from "@/components/ui/Photo";

type Props = {
  heading?: string;
  text?: string;
  button?: { label: string; href: string };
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
 * The main action, set like the title block of a drawing: the label in serif
 * on an espresso band, and an arched doorway at its end that holds the arrow.
 * On hover a taupe wash rises through the band, the doorway opens wider and
 * the arrow walks through it.
 */
function ArchButton({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group relative isolate flex w-full items-stretch overflow-hidden bg-espresso text-ivory transition-transform duration-150 active:scale-[0.985]"
    >
      {/* rising wash */}
      <span
        className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-taupe-brand transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
        aria-hidden
      />
      <span className="flex min-w-0 flex-1 flex-col justify-center gap-2 px-6 py-5 md:px-8 md:py-6">
        <span className="label flex items-center gap-3 text-stone">
          <span className="tabular-nums">04</span>
          <span className="h-px w-6 bg-stone/60 transition-[width] duration-700 ease-[var(--ease-expo)] group-hover:w-12" aria-hidden />
          Start Your Project
        </span>
        <span className="serif text-[clamp(1.625rem,1.2rem+1.4vw,2.375rem)] leading-[1.05] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-1.5">
          {label}
        </span>
      </span>
      {/* the doorway */}
      <span className="flex shrink-0 items-end border-l border-ivory/15 px-4 pt-4 md:px-5 md:pt-5" aria-hidden>
        <span className="relative flex h-[4.5rem] w-12 items-center justify-center overflow-hidden rounded-t-full bg-ivory text-espresso transition-[width] duration-700 ease-[var(--ease-expo)] group-hover:w-16 md:h-20 md:w-14 md:group-hover:w-[4.5rem]">
          <svg viewBox="0 0 24 12" className="w-5 translate-y-1.5 transition-transform duration-500 ease-[var(--ease-out)] group-hover:animate-[walk-through_900ms_var(--ease-in-out)_1]" aria-hidden>
            <path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
      </span>
    </Link>
  );
}

/**
 * The closing invitation. On the left, the story we ask for; on the right, an
 * arched window onto a room, set out on the sheet with its construction lines
 * and dimensions — the drawing first, then the home.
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

        <div className="grid-12 mt-14 items-center gap-y-20 md:mt-20">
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

            <div data-r className="mt-12 max-w-[34rem]">
              <ArchButton href={button.href} label={button.label} />
              {secondary && (
                <p className="mt-6 text-taupe">
                  {secondary.label}{" "}
                  <Link href={secondary.href} className="text-link whitespace-nowrap text-espresso">
                    Talk to us
                  </Link>
                </p>
              )}
            </div>
          </div>

          {/* the arched window, on the drawing sheet */}
          <div className="relative col-span-12 sm:col-span-10 sm:col-start-2 md:col-span-8 md:col-start-3 lg:col-span-5 lg:col-start-8 xl:col-span-5 xl:col-start-8">
            <Star className="star-spin pointer-events-none absolute top-[42%] left-1/2 -z-10 size-[150%] -translate-x-1/2 -translate-y-1/2 text-stone/30" />

            <div className="relative mx-auto w-[78%] max-w-[440px]">
              {/* plaster surround */}
              <div className="rounded-t-full bg-[linear-gradient(160deg,#e3d9c9,#d3c6b1)] p-[clamp(10px,1.1vw,18px)] pb-0 shadow-[inset_1px_1px_0_rgb(255_255_255/0.55),0_40px_60px_-36px_rgb(58_47_38/0.45)]">
                <div className="overflow-hidden rounded-t-full shadow-[inset_0_0_0_1px_rgb(40_28_18/0.16)]">
                  <Photo picture={picture} ratio="4 / 5" sizes="(min-width: 1024px) 34vw, 70vw" speed={0.08} />
                </div>
              </div>
              {/* sill */}
              <div className="h-3 -mx-[6%] bg-[linear-gradient(180deg,#d8ccb9,#c9bdae)] shadow-[0_14px_24px_-14px_rgb(58_47_38/0.5)]" aria-hidden />

              {/* construction lines and dimensions, drawn as it enters */}
              <svg
                viewBox="-60 -40 520 620"
                className="drawing pointer-events-none absolute top-[-8%] left-[-15%] h-[124%] w-[130%] text-espresso"
                data-draw
                aria-hidden
              >
                {/* outer arch, offset */}
                <path className="ln ln-fine" d="M-22 512 V200 A222 222 0 0 1 422 200 V512" />
                {/* centre line and spring line */}
                <path className="ln ln-dim" d="M200 -30 V560" strokeDasharray="6 5" />
                <path className="ln ln-dim" d="M-46 200 H446" strokeDasharray="6 5" />
                {/* width dimension */}
                <path className="ln ln-dim" d="M0 548 H400 M0 538 V558 M400 538 V558 M-6 554 L6 542 M394 554 L406 542" />
                {/* height dimension */}
                <path className="ln ln-dim" d="M446 0 V512 M436 0 H456 M436 512 H456 M440 6 L452 -6 M440 518 L452 506" />
                {/* radius */}
                <path className="ln ln-dim" d="M200 200 L341 59" />
                <text className="txt" x="200" y="578" textAnchor="middle">
                  Your Story · to Scale
                </text>
                <text className="txt" x="464" y="260" transform="rotate(90 464 260)" textAnchor="middle">
                  Made to Measure
                </text>
                <text className="txt" x="262" y="122" transform="rotate(-45 262 122)" textAnchor="middle">
                  R
                </text>
              </svg>
            </div>

            <p data-r className="serif mt-20 text-center text-[1.375rem] text-taupe italic">
              {caption}
            </p>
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
