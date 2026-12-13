import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { startHref } from "@/lib/start-link";

/**
 * Closing CTA · Pick a Room. Five arches standing in a row; the one you point at rises to its full
 * height and its light comes on. Each opens the enquiry form with that room chosen.
 * On touch screens the arches are a row to swipe, all of them lit.
 */
export function CtaRooms() {
  const { cta } = home;
  return (
    <section aria-labelledby="cta-rooms-title" className="relative overflow-hidden pt-28 pb-28 md:pt-32 md:pb-36">
      <div className="frame grid-12 items-end gap-y-7">
        <h2 id="cta-rooms-title" data-r className="col-span-12 max-w-[16ch] text-[clamp(3rem,1.6rem+4vw,6rem)] leading-[0.95] lg:col-span-7">
          {cta.rooms.heading} <em className="text-taupe-brand">{cta.rooms.headingEnd}</em>
        </h2>
        <p data-r className="col-span-12 max-w-[40ch] text-espresso/85 lg:col-span-4 lg:col-start-9">
          {cta.rooms.text}
        </p>
      </div>

      <ul
        aria-label="Choose a room to begin with"
        className="frame mt-12 flex snap-x snap-mandatory scroll-px-[var(--m)] gap-4 overflow-x-auto pb-2 [scrollbar-width:none] md:mt-8 lg:gap-[var(--g)] lg:overflow-visible lg:pb-0"
      >
        {cta.rooms.list.map((r) => (
          <li key={r.room} className="w-[62vw] max-w-[300px] shrink-0 snap-start lg:w-auto lg:max-w-none lg:flex-1">
            <Link href={startHref({ room: r.room })} className="cta-room group block" aria-label={`Begin with the ${r.label.toLowerCase()}`}>
              <span className="cta-room-arch photo-grade relative block aspect-[3/5] overflow-hidden bg-espresso-deep lg:aspect-auto lg:h-[min(58svh,560px)]">
                <Image src={r.picture.src} alt="" fill sizes="(min-width: 1024px) 19vw, 62vw" className="object-cover" style={{ objectPosition: r.focus }} />
              </span>
              <span className="mt-5 flex items-baseline justify-between gap-3 border-t border-line pt-4">
                <span className="serif text-[1.5rem] leading-tight xl:text-[1.75rem]">{r.label}</span>
                <svg className="cta-room-arrow shrink-0" width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
                  <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div data-r className="frame mt-14 flex flex-wrap items-center gap-x-8 gap-y-5 md:mt-20">
        <p className="serif text-[1.375rem] italic">{cta.rooms.whole}</p>
        <Button href={cta.button.href}>{cta.button.label}</Button>
      </div>
    </section>
  );
}
