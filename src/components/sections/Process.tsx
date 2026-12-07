import { process } from "@/content/site";
import { Photo } from "@/components/ui/Photo";

/**
 * Photographs down a diagonal. Three stages fall from top-left to bottom-right;
 * each paragraph sits in the gap its photograph leaves.
 */
export function Process() {
  const [one, two, three] = process.stages;

  return (
    <section id="process" aria-labelledby="process-title" className="frame scroll-mt-20 pb-28 lg:pb-36">
      {/* Stage one + the heading share a row (on a phone: heading, text, then photo) */}
      <div className="grid-12 items-start">
        <div className="order-2 col-span-12 mt-8 lg:order-none lg:col-span-4 lg:mt-0">
          <Photo picture={one.picture} ratio="3 / 4" sizes="(min-width: 768px) 33vw, 100vw" />
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-6">
          <h2 id="process-title" data-r className="text-head">
            {process.heading}
          </h2>
          <Stage runIn={one.runIn} text={one.text} className="mt-6 lg:mt-16" />
        </div>
      </div>

      {/* Stage two */}
      <div className="grid-12 mt-14 items-start lg:mt-[-120px]">
        <div className="col-span-12 ml-auto w-[62%] lg:col-span-3 lg:col-start-6 lg:ml-0 lg:w-full">
          <Photo picture={two.picture} ratio="1 / 1" sizes="(min-width: 768px) 25vw, 62vw" />
        </div>
        <Stage runIn={two.runIn} text={two.text} className="col-span-12 mt-5 ml-auto w-[62%] lg:col-span-3 lg:col-start-10 lg:mt-0 lg:ml-0 lg:w-auto" />
      </div>

      {/* Stage three */}
      <div className="grid-12 mt-14 items-start lg:mt-[180px]">
        <Stage
          runIn={three.runIn}
          text={three.text}
          className="order-2 col-span-12 mt-5 w-[78%] lg:order-none lg:col-span-4 lg:col-start-3 lg:mt-0 lg:w-auto lg:text-right lg:justify-self-end"
        />
        <div className="col-span-12 w-[78%] lg:col-span-5 lg:col-start-8 lg:w-full">
          <Photo picture={three.picture} ratio="16 / 10" sizes="(min-width: 768px) 42vw, 78vw" />
        </div>
      </div>
    </section>
  );
}

function Stage({ runIn, text, className }: { runIn: string; text: string; className?: string }) {
  return (
    <p data-r className={`max-w-[36ch] text-body leading-[1.55] ${className ?? ""}`}>
      <strong className="font-semibold">{runIn}</strong> {text}
    </p>
  );
}
