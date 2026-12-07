import { about } from "@/content/site";
import { Photo } from "@/components/ui/Photo";

/**
 * Wide photo, colour tile, facts. The tile carries the studio's own mark:
 * a floor plan drawn as one filled shape, with a dot where the work starts.
 */
export function About() {
  return (
    <section id="studio" aria-labelledby="about-title" className="frame scroll-mt-20 pb-32 lg:pb-48">
      <h2 id="about-title" data-r className="text-head">
        {about.heading}
      </h2>
      <div className="grid-12 mt-6">
        <p data-r className="col-span-12 text-lead leading-[1.4] lg:col-span-7">
          {about.lead}
        </p>
      </div>

      <div className="grid-12 mt-[72px] gap-y-4">
        <div className="relative col-span-12 lg:col-span-8">
          <Photo picture={about.picture} ratio="16 / 10" sizes="(min-width: 768px) 66vw, 100vw" speed={0.06} />
          <p className="mt-4 text-body lg:absolute lg:top-0 lg:right-0 lg:mt-0 lg:w-[320px] lg:bg-ink lg:p-5 lg:text-body lg:leading-[1.5] lg:text-field-1-ink">
            {about.overlay}
          </p>
        </div>

        <div className="col-span-12 lg:col-span-4">
          <div data-r className="flex aspect-[3/2] items-center justify-center bg-field-2 p-8 lg:aspect-[4/3]">
            <FloorPlan />
          </div>
          <dl data-r className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 text-small">
            {about.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-muted">{f.label}</dt>
                <dd className="mt-1 text-body text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function FloorPlan() {
  // One filled shape: an L-shaped plan with a courtyard notch, and a dot.
  return (
    <svg viewBox="0 0 240 170" className="h-auto w-[78%] max-w-[280px]" role="img" aria-label="A floor plan drawn as one shape">
      <path
        d="M10 10 H150 V60 H230 V160 H90 V120 H10 Z M110 75 V105 H150 V75 Z"
        fill="var(--field-2-ink)"
        fillRule="evenodd"
        opacity="0.92"
      />
      <circle cx="130" cy="90" r="6" fill="var(--field-1)" />
    </svg>
  );
}
