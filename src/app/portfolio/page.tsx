import type { Metadata } from "next";
import Link from "next/link";
import { visibleProjects } from "@/content/projects";
import { Reveals } from "@/components/motion/Reveals";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { FloorPlan } from "@/components/drawings/FloorPlan";
import { Elevation } from "@/components/drawings/Elevation";
import { KitchenElevation } from "@/components/drawings/KitchenElevation";
import { ClosingCta } from "@/components/home/ClosingCta";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Residential interior design case studies by S.V. MITHI ATELIER.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  const list = visibleProjects();
  return (
    <Reveals>
      <PageHeader
        title="Portfolio"
        intro="Homes told through their stories — from the first conversation and drawing to the finished room."
        drawing="none"
      />

      {list.length === 0 ? (
        <section aria-label="Portfolio in preparation" className="frame pb-28 md:pb-40">
          <div className="grid-12 items-center gap-y-10">
            <div className="paper-grid col-span-12 bg-white p-[5%] text-espresso md:col-span-7" data-draw>
              <KitchenElevation className="w-full" />
            </div>
            <div className="col-span-12 md:col-span-5 md:col-start-8">
              <p data-r className="serif text-lead italic">
                Our first case studies are on the drawing table.
              </p>
              <p data-r className="mt-5 text-espresso/85">
                Each project will be presented in full — its story, concept, layouts, visualisations and details — as soon as it is ready to share.
              </p>
              <div data-r className="mt-8">
                <Button href="/start-your-project" variant="line">
                  Start Your Project
                </Button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section aria-label="Projects" className="frame pb-28 md:pb-40">
          <ul className="grid gap-x-[var(--g)] gap-y-20 md:grid-cols-2">
            {list.map((p, i) => (
              <li key={p.slug} className={i % 2 === 1 ? "md:mt-40" : ""}>
                <Link href={`/portfolio/${p.slug}`} className="group block">
                  <div className="overflow-hidden">
                    <div className="transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.03]">
                      {p.cover ? (
                        <div className="relative">
                          {p.cover.placeholder && <PlaceholderTag />}
                          <Photo picture={p.cover} ratio="4 / 5" sizes="(min-width: 768px) 45vw, 100vw" />
                        </div>
                      ) : (
                        <div className="paper-grid flex aspect-[4/5] items-center bg-white p-[8%] text-espresso" data-draw>
                          {i % 2 === 0 ? <FloorPlan className="w-full" /> : <Elevation className="w-full" />}
                        </div>
                      )}
                    </div>
                  </div>
                  <div data-r className="mt-6">
                    {p.status === "draft" && <p className="label mb-2 text-taupe">Draft preview — not public</p>}
                    <h2 className="text-h3">
                      <span className="u-link">{p.name}</span>
                    </h2>
                    <p className="mt-2 text-small text-taupe">{[p.category, p.location, p.style].filter(Boolean).join(" · ")}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <ClosingCta />
    </Reveals>
  );
}
