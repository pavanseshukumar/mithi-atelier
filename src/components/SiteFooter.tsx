import Link from "next/link";
import { footer, studio } from "@/content/site";

/** Name first, places under it, on the ochre field. */
export function SiteFooter() {
  return (
    <footer className="bg-field-1 text-field-1-ink">
      <div className="frame flex min-h-[90svh] flex-col pt-12 pb-8 md:pt-16">
        <p
          aria-hidden
          className="display whitespace-nowrap text-[13.4vw] leading-[0.9] tracking-[-0.035em] md:text-[12.2vw]"
        >
          {studio.name}
        </p>

        <div className="grid-12 mt-[72px] gap-y-12">
          <ul className="col-span-12 space-y-1 md:col-span-5">
            <li>
              <a href={`mailto:${studio.email}`} className="link font-display text-lead">
                {studio.email}
              </a>
            </li>
            <li>
              <a href={`tel:${studio.phone.replace(/\s/g, "")}`} className="link font-display text-lead">
                {studio.phone}
              </a>
            </li>
            <li className="font-display text-lead">{studio.city}</li>
          </ul>

          <nav aria-label="Footer" className="col-span-12 grid grid-cols-2 gap-8 text-body sm:grid-cols-3 md:col-span-6 md:col-start-7">
            {footer.columns.map((c) => (
              <div key={c.title}>
                <p className="font-semibold">{c.title}</p>
                <ul className="mt-3 space-y-2">
                  {c.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href} className="nav-link py-0">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-24 text-small">
          <p>
            {studio.legal}. {footer.credit}
          </p>
          <a href="#top" className="nav-link py-0">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
