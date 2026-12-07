import type { Metadata } from "next";
import { processStages } from "@/content/process";
import { Reveals } from "@/components/motion/Reveals";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { FloorPlan } from "@/components/drawings/FloorPlan";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Our Design Process",
  description: "Discover, Imagine, Design, Refine, Detail, Bring to Life — how S.V. MITHI ATELIER designs a home with you.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <Reveals>
      <PageHeader
        label="Our Process"
        title="Our Design Process"
        intro="Every home we design follows the same unhurried path — from listening to your story to handing over a design that is ready to be built."
        drawing="none"
      >
        <Button href="/start-your-project">Start Your Project</Button>
      </PageHeader>

      <section aria-label="The six stages at a glance" className="frame pb-24 md:pb-36">
        <ProcessTimeline cta={false} />
      </section>

      <section aria-label="The six stages in detail" className="frame pb-28 md:pb-40">
        <div className="grid-12 gap-y-12">
          {/* one sheet that draws itself as the stages pass */}
          <div className="col-span-12 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <div className="paper-grid bg-white p-[7%] text-espresso" data-draw="scrub" data-draw-trigger="#process-stages">
              <FloorPlan className="w-full" title="A floor plan that is drawn as the design develops" />
            </div>
            <p className="mt-4 text-small text-taupe">The plan develops with every stage.</p>
          </div>
          <ol id="process-stages" className="col-span-12 lg:col-span-6 lg:col-start-7">
            {processStages.map((s, i) => (
              <li key={s.slug} id={s.slug} className="scroll-mt-28 border-t border-espresso/15 py-14 first:border-t-0 first:pt-0 md:py-20 lg:min-h-[55svh]">
                <p data-r className="serif text-[clamp(4rem,3rem+4vw,7rem)] leading-none text-stone">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 data-r className="mt-2 text-h2">
                  {s.title}
                </h2>
                <p data-r className="mt-6 max-w-[44ch] text-[1.1875rem] text-espresso/90">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta />
    </Reveals>
  );
}
