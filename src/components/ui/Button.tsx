import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "solid" | "line" | "ivory" | "line-ivory";

export function Button({
  href,
  children,
  variant = "solid",
  className,
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link href={href} className={cn("btn", `btn-${variant}`, className)}>
      <span>{children}</span>
      {arrow && (
        <svg className="btn-arrow" width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
          <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )}
    </Link>
  );
}
