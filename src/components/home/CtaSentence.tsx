"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { home } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { startHref } from "@/lib/start-link";

type Blank = "style" | "room" | "home";
const order: Blank[] = ["style", "room", "home"];

/**
 * Closing CTA · Finish the Sentence. One large line with three blanks; choosing a blank offers
 * its words below, and choosing a word moves on to the next blank. The button carries the choices
 * into the enquiry form. Nothing is required: the button works on an empty sentence too.
 */
export function CtaSentence() {
  const { cta } = home;
  const { blanks } = cta.sentence;
  const [active, setActive] = useState<Blank>("style");
  const [picked, setPicked] = useState<Partial<Record<Blank, string>>>({});
  const tray = useRef<HTMLDivElement>(null);

  const word = (b: Blank) => blanks[b].options.find((o) => o.value === picked[b]);
  const room = word("room");
  const any = order.some((b) => picked[b]);
  const article = /^[aeiou]/i.test(word("style")?.text ?? "") ? "an" : "a";

  const choose = (value: string) => {
    const next = { ...picked, [active]: picked[active] === value ? undefined : value };
    setPicked(next);
    const empty = next[active] ? order.find((b) => !next[b]) : undefined;
    if (empty) {
      setActive(empty);
      // the words just changed under the visitor: keep keyboard focus in the new set
      requestAnimationFrame(() => tray.current?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true }));
    }
  };

  const blank = (b: Blank) => {
    const w = word(b);
    return (
      <button
        type="button"
        onClick={() => setActive(b)}
        aria-pressed={active === b}
        aria-label={`${blanks[b].legend}: ${w?.text ?? "not chosen yet"}`}
        className={cn(
          "inline cursor-pointer border-b-2 px-[0.06em] text-left italic transition-colors duration-500",
          active === b ? "border-espresso" : "border-espresso/25 hover:border-espresso/60",
          w ? "text-espresso" : "text-taupe-brand/70",
        )}
      >
        {w?.text ?? blanks[b].placeholder}
      </button>
    );
  };

  return (
    <section aria-labelledby="cta-sentence-title" className="relative isolate overflow-hidden bg-stone/35 pt-28 pb-28 md:pt-32 md:pb-32">
      <div className="paper-grid pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(black,transparent)]" aria-hidden />
      <div className="frame">
        <h2 id="cta-sentence-title" data-r className="text-[1.375rem] text-taupe italic md:text-[1.625rem]">
          {cta.heading} {cta.sentence.lead}
        </h2>

        {/* three lines are held open so that choosing a longer word doesn't push the page about */}
        <div data-r className="serif mt-8 min-h-[4.6em] max-w-[21ch] text-[clamp(2.6rem,1.4rem+4.4vw,6.5rem)] leading-[1.14] [text-wrap:wrap] md:mt-10 md:min-h-[3.42em]">
          I&rsquo;m dreaming of {article} {blank("style")} {blank("room")}
          {room?.picture && (
            <span
              key={room.value}
              className="cta-arch-in photo-grade relative ml-[0.18em] inline-block h-[0.86em] w-[0.66em] overflow-hidden rounded-t-full align-[-0.1em]"
              aria-hidden
            >
              <Image src={room.picture.src} alt="" fill sizes="90px" className="object-cover" />
            </span>
          )}{" "}
          for my {blank("home")}.
        </div>

        <div data-r className="mt-10 border-t border-line pt-8">
          <div ref={tray} role="group" aria-label={blanks[active].legend} className="flex min-h-[13rem] flex-wrap content-start items-center gap-2.5 md:min-h-[6rem] xl:min-h-[3rem]">
            <span className="label w-full text-taupe md:mr-4 md:w-auto">{blanks[active].legend}</span>
            {blanks[active].options.map((o) => {
              const on = picked[active] === o.value;
              return (
                <button
                  key={o.value}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(o.value)}
                  className={cn(
                    "min-h-11 rounded-full px-[1.125rem] text-[0.9375rem] transition-colors duration-300",
                    on ? "bg-espresso text-ivory" : "bg-ivory/70 ring-1 ring-espresso/25 hover:bg-ivory hover:ring-espresso",
                  )}
                >
                  {o.text}
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Button href={startHref(picked)}>{cta.button.label}</Button>
            <p className="text-taupe" aria-live="polite">
              {any ? (
                cta.sentence.carried
              ) : (
                <>
                  {cta.secondary.label}{" "}
                  <Link href={cta.secondary.href} className="text-link whitespace-nowrap text-espresso">
                    Talk to us
                  </Link>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
