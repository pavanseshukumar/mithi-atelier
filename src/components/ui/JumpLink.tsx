"use client";

import type { ComponentProps } from "react";
import { scrollToSection } from "@/components/motion/SmoothScroll";

/** An in-page link that glides to its section instead of jumping. Plain anchor without JS. */
export function JumpLink({ to, onClick, ...props }: { to: string } & Omit<ComponentProps<"a">, "href">) {
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation(); // Lenis's own anchor handling would otherwise run a second, quicker scroll
        scrollToSection(to);
      }}
      {...props}
    />
  );
}
