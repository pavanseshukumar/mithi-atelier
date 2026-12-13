"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "./EnquiryForm";

/**
 * Reads ?service= so a service or package button can preselect requirements, and
 * ?style=, ?room= and ?home= from the closing invitation's choices.
 */
export function EnquiryFromParams({ budgets }: { budgets?: string[] }) {
  const q = useSearchParams();
  return (
    <EnquiryForm
      key={q.toString() || "none"}
      preselect={q.get("service")}
      style={q.get("style")}
      room={q.get("room")}
      home={q.get("home")}
      budgets={budgets}
    />
  );
}
