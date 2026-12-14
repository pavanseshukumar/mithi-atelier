import type { Metadata } from "next";
import { getProjects } from "@/lib/server/projects";
import { Reveals } from "@/components/motion/Reveals";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { KitchenElevation } from "@/components/drawings/KitchenElevation";
import { ClosingDoorway } from "@/components/home/ClosingDoorway";
import { PortfolioChapters } from "@/components/portfolio/PortfolioChapters";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Residential interior design case studies by S.V. MITHI ATELIER.",
  alternates: { canonical: "/portfolio" },
};

export default async function PortfolioPage() {
  const list = await getProjects();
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
        <PortfolioChapters list={list} />
      )}
      <ClosingDoorway />
    </Reveals>
  );
}
