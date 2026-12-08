import { ProcessTimeline } from "./ProcessTimeline";

export function ProcessPreview() {
  return (
    <section aria-labelledby="process-title" className="frame pb-28 md:pb-44">
      <div className="grid-12 items-end gap-y-6">
        <div className="col-span-12 md:col-span-7">
          <p data-r className="label label-rule text-taupe">
            Our Design Process
          </p>
          <h2 id="process-title" data-r className="mt-6 flex flex-wrap items-center gap-x-[0.35em] text-h2">
            <span>Discover</span>
            <svg viewBox="0 0 120 24" className="drawing w-[1.4em] text-taupe-brand" data-draw aria-hidden>
              <path className="ln" d="M2 12 H116 M104 2 L116 12 L104 22" />
            </svg>
            <span className="sr-only">to</span>
            <span className="italic">Bring to Life</span>
          </h2>
        </div>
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
