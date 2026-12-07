import { home } from "@/content/home";
import { Star } from "@/components/ui/Marquee";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ClosingCta({ heading = home.cta.heading, text = home.cta.text, button = home.cta.button }) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden pt-28 pb-36 md:pt-40 md:pb-52">
      <Star className="star-spin pointer-events-none absolute top-1/2 left-1/2 size-[min(120vw,1100px)] -translate-x-1/2 -translate-y-1/2 text-stone/25" />
      <div className="frame relative flex flex-col items-center text-center">
        <h2 id="cta-title" data-r className="max-w-[17ch] text-[clamp(3rem,1.4rem+5vw,7.25rem)] leading-[0.95]">
          {heading}
        </h2>
        <p data-r className="mt-8 max-w-[50ch] text-espresso/85 md:text-[1.1875rem]">
          {text}
        </p>
        <div data-r className="mt-14">
          <MagneticButton href={button.href}>{button.label}</MagneticButton>
        </div>
      </div>
    </section>
  );
}
