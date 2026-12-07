import type { Metadata } from "next";
import Image from "next/image";
import { credits } from "@/content/images";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Credits and licences for the photographs used on this website.",
  alternates: { canonical: "/credits" },
};

export default function CreditsPage() {
  return (
    <>
      <PageHeader
        label="Credits"
        title="Photo credits"
        intro="The photographs on this site show homes and materials that inspire the atelier. They are openly licensed works by the photographers below, via Wikimedia Commons, and are not the atelier's own projects."
        drawing="none"
      />
      <section className="frame pb-32">
        <ul className="grid gap-x-[var(--g)] gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {credits.map((c) => (
            <li key={c.src}>
              <div className="photo-grade relative aspect-[4/3] overflow-hidden bg-stone/40">
                <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
              </div>
              <p className="mt-4 text-small">
                <a href={c.page} className="text-link" target="_blank" rel="noopener noreferrer">
                  {c.title}
                </a>
              </p>
              <p className="text-small text-taupe">
                {c.creator} · {c.license}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
