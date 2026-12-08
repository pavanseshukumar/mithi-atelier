import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: { default: "Owner dashboard", template: "%s — Owner dashboard" },
  robots: { index: false, follow: false },
};

/**
 * The owner's working screen. It covers the public site (whose header, footer and intro
 * are hidden by `.owner-shell` in globals.css) and scrolls on its own, without Lenis.
 * Every page under it checks the session on the server; nothing here is public.
 */
export default function OwnerLayout({ children }: LayoutProps<"/owner">) {
  return (
    <div className="owner-shell fixed inset-0 z-[60] overflow-y-auto bg-ivory text-espresso" data-lenis-prevent>
      <Suspense fallback={<p className="p-10 text-small text-taupe">Loading…</p>}>{children}</Suspense>
    </div>
  );
}
