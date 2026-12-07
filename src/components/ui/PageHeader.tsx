import type { ReactNode } from "react";
import { FloorPlan } from "@/components/drawings/FloorPlan";
import { Elevation } from "@/components/drawings/Elevation";
import Image from "next/image";
import type { Picture } from "@/content/site";

/** Inner-page opening: the title set large, and a drawing sheet that draws itself beside it. */
export function PageHeader({
  label,
  title,
  intro,
  drawing = "plan",
  size = "display",
  arch,
  children,
}: {
  label?: string;
  title: ReactNode;
  intro?: ReactNode;
  drawing?: "plan" | "elevation" | "none";
  /** compact: for titles longer than a few words, so they hold to two lines. */
  size?: "display" | "compact";
  /** A photograph set in the atelier's arch, in place of the drawing. */
  arch?: Picture;
  children?: ReactNode;
}) {
  return (
    <header className="frame pt-[140px] pb-20 md:pt-[180px] md:pb-28">
      <div className="grid-12 items-end gap-y-12">
        <div className={drawing === "none" ? "col-span-12 lg:col-span-10" : "col-span-12 lg:col-span-7"}>
          {label && (
            <p className="label load-fade text-taupe" style={{ ["--d" as string]: "80ms" }}>
              {label}
            </p>
          )}
          <h1 className={size === "compact" ? "mt-6 text-[clamp(2.5rem,1.2rem+4.2vw,5.25rem)] leading-[1]" : "mt-6 text-[clamp(3rem,1.4rem+5.4vw,7rem)] leading-[0.95]"}>
            <span className="mask load-rise">
              <span>{title}</span>
            </span>
          </h1>
          {intro && (
            <div className="load-fade mt-8 max-w-[56ch] text-body text-espresso/90 md:text-[1.1875rem]" style={{ ["--d" as string]: "500ms" }}>
              {intro}
            </div>
          )}
          {children && (
            <div className="load-fade mt-10" style={{ ["--d" as string]: "650ms" }}>
              {children}
            </div>
          )}
        </div>
        {arch ? (
          <div className="col-span-10 col-start-2 sm:col-span-6 sm:col-start-4 lg:col-span-4 lg:col-start-9">
            <div className="relative p-3">
              <div className="load-fade absolute inset-0 rounded-t-[999px] border border-b-0 border-espresso/30" style={{ ["--d" as string]: "700ms" }} aria-hidden />
              <div className="arch-rise photo-grade relative aspect-[3/4] overflow-hidden rounded-t-[999px]">
                <Image src={arch.src} alt={arch.alt} fill preload sizes="(min-width: 1024px) 30vw, 70vw" className="object-cover" />
              </div>
            </div>
          </div>
        ) : drawing !== "none" && (
          <div className="col-span-12 sm:col-span-8 lg:col-span-4 lg:col-start-9">
            <div className="paper-grid bg-white p-[7%] text-espresso" data-draw>
              {drawing === "plan" ? <FloorPlan className="w-full" /> : <Elevation className="w-full" />}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
