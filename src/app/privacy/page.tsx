import type { Metadata } from "next";
import { privacy } from "@/content/privacy";
import { Reveals } from "@/components/motion/Reveals";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How S.V. MITHI ATELIER handles the information you share with us.",
  alternates: { canonical: "/privacy" },
  robots: privacy.reviewed ? undefined : { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <Reveals>
      <PageHeader label="Legal" title="Privacy Policy" drawing="none" intro={<p className="text-small text-taupe">{privacy.updated}</p>} />
      <article className="frame pb-28 md:pb-40">
        {!privacy.reviewed && (
          <p className="mb-14 max-w-[70ch] border-l-2 border-espresso bg-white/60 p-5 text-small">
            This is a draft and must be reviewed by the atelier (ideally with legal advice) before the website launches.
          </p>
        )}
        <div className="max-w-[70ch] space-y-12">
          {privacy.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-h3">{s.heading}</h2>
              <div className="mt-4 space-y-4 text-espresso/90">
                {s.body.map((b, i) => (
                  <p key={i}>{b}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </Reveals>
  );
}
