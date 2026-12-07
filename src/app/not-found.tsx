import { FloorPlan } from "@/components/drawings/FloorPlan";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="frame flex min-h-[90svh] items-center pt-32 pb-20">
      <div className="grid-12 w-full items-center gap-y-14">
        <div className="col-span-12 lg:col-span-6">
          <p className="label text-taupe">Page not found</p>
          <h1 className="mt-6 text-[clamp(3rem,1.6rem+4.6vw,6.5rem)] leading-[0.95]">
            This room isn&apos;t <em>drawn yet.</em>
          </h1>
          <p className="mt-8 max-w-[42ch]">The page you were looking for has moved, or never existed. Let us take you back inside.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/">Back to Home</Button>
            <Button href="/start-your-project" variant="line">
              Start Your Project
            </Button>
          </div>
        </div>
        <div className="col-span-12 sm:col-span-8 lg:col-span-5 lg:col-start-8">
          <div className="paper-grid bg-white p-[8%] text-espresso/70">
            <FloorPlan className="w-full" title="An unfinished floor plan" />
          </div>
        </div>
      </div>
    </section>
  );
}
