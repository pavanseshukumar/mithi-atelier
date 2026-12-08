"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "./EnquiryForm";

/** Reads ?service= so a service or package button can preselect requirements. */
export function EnquiryFromParams({ budgets }: { budgets?: string[] }) {
  const service = useSearchParams().get("service");
  return <EnquiryForm key={service ?? "none"} preselect={service} budgets={budgets} />;
}
