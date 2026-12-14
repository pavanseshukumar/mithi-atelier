import Link from "next/link";
import type { ReactNode } from "react";
import { brand } from "@/content/site";
import { logoutAction } from "./actions";

const links = [
  { href: "/owner", label: "Overview" },
  { href: "/owner/enquiries", label: "Enquiries" },
  { href: "/owner/projects", label: "Projects" },
  { href: "/owner/images", label: "Images" },
  { href: "/owner/settings", label: "Settings" },
] as const;

/** Header and page frame for the signed-in dashboard. */
export function OwnerFrame({ active, email, children }: { active: (typeof links)[number]["href"]; email: string; children: ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-espresso/15 bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-8 gap-y-3 px-5 py-4 md:px-10">
          <p className="serif text-[1.35rem] leading-none">
            {brand.name} <span className="text-small font-sans text-taupe">· Owner</span>
          </p>
          <nav aria-label="Dashboard" className="order-3 w-full md:order-none md:w-auto">
            <ul className="-mx-1.5 flex flex-wrap justify-between md:mx-0 md:gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active === l.href ? "page" : undefined}
                    className="block rounded-sm px-1.5 py-2 text-[0.8125rem] font-medium sm:px-3 sm:text-small hover:bg-espresso/5 aria-[current=page]:bg-espresso aria-[current=page]:text-ivory"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-4">
            <span className="hidden text-small text-taupe sm:inline">{email}</span>
            <form action={logoutAction}>
              <button className="owner-btn owner-btn-line">Sign out</button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-[1400px] px-5 py-8 md:px-10 md:py-12">{children}</div>
    </>
  );
}

export function Notice({ children, tone = "ok" }: { children: ReactNode; tone?: "ok" | "warn" }) {
  return (
    <p role="status" className={`mb-6 border-l-2 px-4 py-3 text-small ${tone === "ok" ? "border-espresso bg-white/70" : "border-[#8a3324] bg-[#8a3324]/5 text-[#8a3324]"}`}>
      {children}
    </p>
  );
}

export function StatusPill({ status }: { status: string }) {
  const tone: Record<string, string> = {
    "New Enquiry": "bg-espresso text-ivory",
    Converted: "bg-[#4f6b45] text-white",
    "Closed / Not Proceeding": "bg-stone/50 text-espresso",
    "Follow-up Required": "bg-[#8a5a24] text-white",
  };
  return <span className={`inline-block whitespace-nowrap rounded-sm px-2 py-0.5 text-[0.75rem] font-medium ${tone[status] ?? "bg-white text-espresso ring-1 ring-espresso/20"}`}>{status}</span>;
}
