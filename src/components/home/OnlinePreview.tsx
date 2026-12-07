import { home } from "@/content/home";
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
export function OnlinePreview() {
  const { online } = home;
  return (
    <section aria-labelledby="online-title" className="bg-espresso-deep pb-28 text-ivory md:pb-40">
      <Marquee
        items={["Design Without Boundaries", "Mithi Online", "Across India"]}
        className="serif border-b border-ivory/10 py-8 text-[clamp(3rem,1.6rem+5vw,7.5rem)] leading-none text-ivory/90 italic md:py-12"
      />
      <div className="frame grid-12 mt-24 items-center gap-y-16 md:mt-36">
        <div className="col-span-12 lg:col-span-6">
          <p data-r className="label text-stone">
            Mithi Online
          </p>
          <h2 id="online-title" data-r className="mt-6 text-[clamp(2.2rem,1.3rem+2.6vw,3.75rem)] leading-[1.04]">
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
            <Button href={online.cta.href} variant="ivory">
              {online.cta.label}
            </Button>
          </div>
        </div>

        {/* mood board */}
        <div className="relative col-span-12 lg:col-span-6 lg:col-start-7 lg:-ml-[4%]">
          <div className="relative mx-auto aspect-[5/6] max-w-[620px]">
            <div className="absolute top-0 left-0 w-[58%]">
              <Photo picture={online.pictures[0]} ratio="4 / 5" sizes="30vw" speed={0.06} />
            </div>
            <div className="absolute right-0 bottom-[6%] w-[48%]">
              <Photo picture={online.pictures[1]} ratio="1 / 1" sizes="25vw" speed={-0.05} />
            </div>
            <div data-r className="absolute top-[8%] right-[2%] w-[36%] bg-ivory p-4 text-espresso">
              <p className="label text-taupe">Palette</p>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {swatches.map((s) => (
                  <li key={s.hex}>
                    <span className="block aspect-square border border-espresso/10" style={{ background: s.hex }} />
                    <span className="mt-1 block text-[0.75rem] leading-tight">{s.name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div data-r className="absolute bottom-0 left-[8%] w-[40%] bg-white p-4 text-espresso">
              <p className="label text-taupe">In a session</p>
              <ul className="serif mt-2 space-y-0.5 text-[1.125rem] leading-snug">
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
