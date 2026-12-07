import { ProcessTimeline } from "./ProcessTimeline";

export function ProcessPreview() {
  return (
    <section aria-labelledby="process-title" className="frame pb-28 md:pb-44">
      <div className="grid-12 items-end gap-y-6">
        <h2 id="process-title" data-r className="col-span-12 text-h2 md:col-span-7">
          Our Design Process
        </h2>
        <p data-r className="col-span-12 max-w-[40ch] text-taupe md:col-span-4 md:col-start-9">
          Six unhurried stages, from listening to your story to handing over a design ready to be built.
        </p>
      </div>
      <div className="mt-16 md:mt-24">
        <ProcessTimeline showText />
      </div>
    </section>
  );
}
