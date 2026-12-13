import type { Metadata } from "next";
import Link from "next/link";
import { privacy } from "@/content/privacy";
import { Reveals } from "@/components/motion/Reveals";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How S.V. MITHI ATELIER handles the information you share with us.",
  alternates: { canonical: "/privacy" },
  robots: privacy.reviewed ? undefined : { index: false, follow: true },
};

/** A paragraph of the policy, with {email} and {contact} set as links. */
function Text({ children }: { children: string }) {
  return children.split(/(\{email\}|\{contact\})/).map((part, i) => {
    if (part === "{email}")
      return (
        <a key={i} href={`mailto:${privacy.email}`} className="text-link break-words">
          {privacy.email}
        </a>
      );
    if (part === "{contact}")
      return (
        <Link key={i} href="/contact" className="text-link">
          contact page
        </Link>
      );
    return part;
  });
}

export default function PrivacyPage() {
  return (
    <Reveals>
      <PageHeader title="Privacy Policy" drawing="none" intro={<span className="serif text-lead italic">{privacy.motto}</span>} />
      <article className="frame pb-28 md:pb-40">
        <div className="max-w-[70ch]">
          <p className="text-[1.125rem]">
            {privacy.intro}
            {!privacy.reviewed && ` ${privacy.draftIntro}`}
          </p>
          {privacy.reviewed
            ? privacy.updated && <p className="mt-6 text-small text-taupe">{privacy.updated}</p>
            : <p className="mt-10 border border-espresso/10 bg-white/60 p-5 text-small font-medium">{privacy.draftNotice}</p>}
        </div>

        <ol className="mt-16 md:mt-20">
          {privacy.sections.map((s, i) => (
            <li key={s.heading} className="grid-12 gap-y-4 border-t border-line py-10 last:border-b md:py-12">
              <h2 className="col-span-12 flex items-baseline gap-5 text-[1.6rem] leading-tight lg:col-span-5">
                <span className="label shrink-0 text-taupe tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                {s.heading}
              </h2>
              <div className="col-span-12 max-w-[66ch] space-y-4 text-espresso/90 lg:col-span-7 lg:col-start-6">
                {s.body.map((b) => (
                  <p key={b}>
                    <Text>{b}</Text>
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </article>
    </Reveals>
  );
}
