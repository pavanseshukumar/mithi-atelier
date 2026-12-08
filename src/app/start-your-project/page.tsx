import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { EnquiryFromParams } from "@/components/forms/EnquiryFromParams";
import { FloorPlan } from "@/components/drawings/FloorPlan";
import { getBudgetOptions } from "@/lib/server/options";

export const metadata: Metadata = {
  title: "Start Your Project",
  description: "Tell us about your home, your requirements and your budget — six short steps to begin designing with S.V. MITHI ATELIER.",
  alternates: { canonical: "/start-your-project" },
};

export default function StartYourProjectPage() {
  return (
    <div className="frame pt-[140px] pb-32 md:pt-[180px]">
      <div className="grid-12 gap-y-14">
        <header className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="label load-fade text-taupe" style={{ ["--d" as string]: "80ms" }}>
              Start Your Project
            </p>
            <h1 className="mt-6 text-[clamp(2.8rem,1.6rem+3.6vw,5.25rem)] leading-[0.98]">
              <span className="mask load-rise">
                <span>
                  Begin Your <em>Story.</em>
                </span>
              </span>
            </h1>
            <p className="load-fade mt-8 max-w-[44ch] text-espresso/90" style={{ ["--d" as string]: "450ms" }}>
              Six short steps about you, your home and how you would like to live in it. It takes around ten minutes, and nothing is
              final — we will talk it through together before anything is designed.
            </p>
            <div className="paper-grid load-fade mt-12 hidden bg-white p-[8%] text-espresso lg:block" style={{ ["--d" as string]: "650ms" }} aria-hidden>
              <FloorPlan className="w-full opacity-80" />
            </div>
          </div>
        </header>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <div className="border border-espresso/10 bg-white/60 p-6 sm:p-10 md:p-14">
            <Suspense fallback={<EnquiryForm />}>
              <EnquiryWithOptions />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The budget ranges are owner-editable, so they are read for each visit. */
async function EnquiryWithOptions() {
  await connection();
  return <EnquiryFromParams budgets={await getBudgetOptions()} />;
}
