import { home } from "@/content/home";
import { sitePicture } from "@/lib/server/pictures";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Marquee } from "@/components/ui/Marquee";

const swatches = [
  { name: "Warm Ivory", hex: "#F1EDE5" },
  { name: "Soft Stone", hex: "#C9BDAE" },
  { name: "Muted Taupe", hex: "#796B5D" },
  { name: "Espresso", hex: "#493B30" },
];

/** Mithi Online, on the espresso field, with a mood board composed beside it. */
export async function OnlinePreview() {
  const { online } = home;
  const [large, small] = await Promise.all([sitePicture("home-online-large"), sitePicture("home-online-small")]);
  return (
    <section aria-labelledby="online-title" className="bg-espresso-deep pb-20 text-ivory md:pb-28">
      <Marquee
        items={["Design Without Boundaries", "Mithi Online", "Across India"]}
        repeat={4}
        duration={80}
        className="serif border-b border-ivory/10 py-5 text-[clamp(1.5rem,1.25rem+0.9vw,2.25rem)] leading-none text-ivory/90 italic md:py-7"
      />
      <div className="frame grid-12 mt-20 items-center gap-y-16 md:mt-28">
        <div className="col-span-12 lg:col-span-5">
          <h2 id="online-title" data-r className="text-[clamp(2.2rem,1.3rem+2.6vw,3.75rem)] leading-[1.04]">
            {online.heading}
          </h2>
          <p data-r className="mt-8 max-w-[44ch] text-ivory/85">
            {online.text}
          </p>
          <ul className="mt-10">
            {online.highlights.map((h) => (
              <li key={h} data-r className="border-t border-ivory/15 py-4">
                <span className="serif text-[1.375rem]">{h}</span>
              </li>
            ))}
          </ul>
          <div data-r className="mt-10">
            {/* phones: the full measure, its label kept to one line */}
            <Button
              href={online.cta.href}
              variant="ivory"
              className="w-full whitespace-nowrap max-[379px]:gap-3 max-[379px]:px-5 max-[379px]:tracking-[0.1em] sm:w-auto"
            >
              {online.cta.label}
            </Button>
          </div>
        </div>

        {/* mood board */}
        <div className="relative col-span-12 lg:col-span-6 lg:col-start-7">
          <div className="relative mx-auto aspect-[5/6] max-w-[620px] lg:mr-0 lg:max-w-[680px]">
            <div className="absolute top-0 left-0 w-[58%]">
              <Photo picture={large} ratio="4 / 5" sizes="30vw" speed={0.06} />
            </div>
            <div className="absolute right-0 bottom-[6%] w-[48%]">
              <Photo picture={small} ratio="1 / 1" sizes="25vw" speed={-0.05} />
            </div>
            {/* phones: a chip beside each name, down the card; wider screens: a 2 × 2 grid of swatches */}
            <div data-r className="absolute top-[8%] right-0 w-[44%] bg-ivory p-3 text-espresso shadow-[0_24px_40px_-24px_rgb(0_0_0/0.55)] sm:w-[36%] sm:p-4">
              <p className="label text-taupe">Palette</p>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:mt-3 sm:grid-cols-2">
                {swatches.map((s) => (
                  <li key={s.hex} className="flex items-center gap-2 sm:block">
                    <span className="block size-4 shrink-0 border border-espresso/10 sm:aspect-square sm:size-auto" style={{ background: s.hex }} />
                    <span className="block text-[0.75rem] leading-tight sm:mt-1">{s.name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div data-r className="absolute bottom-0 left-[4%] w-[50%] bg-ivory p-3 text-espresso shadow-[0_24px_40px_-24px_rgb(0_0_0/0.55)] sm:left-[8%] sm:w-[40%] sm:p-4">
              <p className="label text-taupe">In a session</p>
              <ul className="serif mt-2 space-y-0.5 text-[1rem] leading-snug sm:text-[1.125rem]">
                <li>Layout options</li>
                <li>Material samples</li>
                <li>Lighting moods</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
