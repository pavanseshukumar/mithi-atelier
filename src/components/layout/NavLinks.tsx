"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/site";
import { cn } from "@/lib/cn";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Desktop navigation links. Reads the URL, so it renders inside <Suspense>. */
export function NavLinks({ className, static: isStatic }: { className?: string; static?: boolean }) {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const pathname = isStatic ? null : usePathname();
  return (
    <ul className={cn("flex items-center gap-[clamp(1rem,2.2vw,2.25rem)]", className)}>
      {nav.slice(1).map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
            className="u-link text-[0.8125rem] font-medium tracking-[0.04em]"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
