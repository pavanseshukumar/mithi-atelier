import Link from "next/link";
import { settings } from "@/content/site";

/**
 * Where the atelier works: the heading on the left; on the right the locations statement,
 * unchanged, as one paragraph between rules, with its closing line set apart.
 */
export function WhereWeWork() {
  // split into sentences, but not after initials such as "S.V."
  const sentences = settings.locationsStatement.split(/(?<=[a-z]\.) /);
  const closing = sentences.pop();

  return (
    <section aria-labelledby="locations-title" className="frame py-28 md:py-40">
      <div className="grid-12 gap-y-10">
        <h2 id="locations-title" data-r className="col-span-12 text-h2 lg:col-span-5">
          Where We <em className="italic">Work</em>
        </h2>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <p data-r className="border-y border-espresso/20 py-9 text-espresso/85">
            {sentences.join(" ")}
          </p>
          <p data-r className="serif mt-10 text-[1.35rem] leading-snug italic">
            {closing}
          </p>
          <p data-r className="mt-6 text-small">
            Prefer to work remotely?{" "}
            <Link href="/mithi-online" className="text-link">
              Discover Mithi Online
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
