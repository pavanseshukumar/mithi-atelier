import { BUSINESS_TZ, finishedStatuses } from "@/content/leads";
import { phoneDigits, showPhone } from "@/lib/global";
import type { Lead } from "./leads";

/** "Berlin, Germany". India is left out, as most enquiries are from there. */
export const leadPlace = (l: Lead) => [l.city, l.state, l.country === "India" ? "" : l.country].filter(Boolean).join(", ");
/** Enquiries from before the form asked for a country are all from India. */
export const leadCountry = (l: Lead) => l.country ?? (l.state ? "India" : "");

/** YYYY-MM-DD for an instant, on the IST calendar. */
export function istDay(d: Date | string = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: BUSINESS_TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(d));
}

/** "8 Dec 2026, 3:45 pm IST" */
export function formatIST(iso: string, withTime = true): string {
  const s = new Intl.DateTimeFormat("en-IN", {
    timeZone: BUSINESS_TZ,
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit", hour12: true } : {}),
  }).format(new Date(iso));
  return withTime ? `${s} IST` : s;
}

/** "8 Dec 2026" for a stored YYYY-MM-DD (already an IST date). */
export function formatDay(day: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return day;
  const [y, m, d] = day.split("-").map(Number);
  return new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" }).format(Date.UTC(y, m - 1, d));
}

export type LeadFilters = {
  q?: string;
  status?: string;
  source?: string;
  budget?: string;
  /** Received on or after, YYYY-MM-DD in IST. */
  from?: string;
  /** Received on or before, YYYY-MM-DD in IST. */
  to?: string;
  /** "only" = archived only, "all" = both, otherwise active only. */
  archived?: string;
  /** "pending" = open leads needing a follow-up; "due" = those whose date is today or earlier. */
  followUp?: string;
};

const pick = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || undefined;

export function readFilters(sp: Record<string, string | string[] | undefined>): LeadFilters {
  const day = (v?: string) => (v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : undefined);
  return {
    q: pick(sp.q)?.slice(0, 100),
    status: pick(sp.status),
    source: pick(sp.source),
    budget: pick(sp.budget),
    from: day(pick(sp.from)),
    to: day(pick(sp.to)),
    archived: pick(sp.archived),
    followUp: pick(sp.followUp),
  };
}

export function filtersToQuery(f: LeadFilters): string {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(f)) if (v) p.set(k, v);
  const s = p.toString();
  return s ? `?${s}` : "";
}

export const isOpen = (l: Lead) => !l.archived && !finishedStatuses.includes(l.status);
export const followUpDue = (l: Lead, today = istDay()) => isOpen(l) && !!l.followUpDate && l.followUpDate <= today;
/** Open leads marked Follow-up Required or carrying a follow-up date. */
export const followUpPending = (l: Lead) => isOpen(l) && (l.status === "Follow-up Required" || !!l.followUpDate);

export function applyFilters(leads: Lead[], f: LeadFilters): Lead[] {
  const q = f.q?.toLowerCase();
  const digits = q?.replace(/\D/g, "");
  const today = istDay();
  return leads.filter((l) => {
    if (f.archived === "only" ? !l.archived : f.archived === "all" ? false : l.archived) return false;
    if (f.status && l.status !== f.status) return false;
    if (f.source && l.source !== f.source) return false;
    if (f.budget && l.budget !== f.budget) return false;
    const day = istDay(l.createdAt);
    if (f.from && day < f.from) return false;
    if (f.to && day > f.to) return false;
    if (f.followUp === "due" && !followUpDue(l, today)) return false;
    if (f.followUp === "pending" && !followUpPending(l)) return false;
    if (q) {
      const hay = [l.name, l.email, l.city, l.state, leadCountry(l), l.propertyType, l.notes, l.ownerNotes, ...l.services].join(" ").toLowerCase();
      const phoneHit = digits && digits.length >= 4 && [l.phone, l.whatsapp].some((p) => p && phoneDigits(p).includes(digits));
      if (!hay.includes(q) && !phoneHit) return false;
    }
    return true;
  });
}

const csvColumns: [string, (l: Lead) => string | number | null][] = [
  ["Date received (IST)", (l) => formatIST(l.createdAt).replace(" IST", "")],
  ["Name", (l) => l.name],
  ["Email", (l) => l.email],
  ["Phone", (l) => showPhone(l.phone)],
  ["WhatsApp", (l) => showPhone(l.whatsapp)],
  ["Preferred contact", (l) => l.contactMethod],
  ["Time zone", (l) => l.timeZone ?? ""],
  ["City", (l) => l.city],
  ["State / region", (l) => l.state],
  ["Country", leadCountry],
  ["Property type", (l) => l.propertyType],
  ["Property status", (l) => l.propertyStatus],
  ["Area", (l) => l.area],
  ["Area unit", (l) => (l.area ? (l.areaUnit ?? "sq ft") : "")],
  ["Bedrooms", (l) => l.bedrooms],
  ["Services", (l) => l.services.join("; ")],
  ["Rooms", (l) => l.rooms.join("; ")],
  ["Styles", (l) => l.styles.join("; ")],
  ["Budget", (l) => l.budget],
  ["Preferred start", (l) => l.startDate],
  ["Timeline", (l) => l.timeline],
  ["Type of support", (l) => l.scope],
  ["Additional requirements", (l) => l.notes],
  ["Source", (l) => l.source],
  ["Status", (l) => l.status],
  ["Follow-up date (IST)", (l) => l.followUpDate],
  ["Owner notes", (l) => l.ownerNotes],
  ["Archived", (l) => (l.archived ? "Yes" : "No")],
  ["Attachments", (l) => l.files.map((f) => f.name).join("; ")],
  ["Lead ID", (l) => l.id],
];

function cell(v: string | number | null): string {
  let s = v == null ? "" : String(v);
  // keep spreadsheet apps from running a cell as a formula; a phone number ("+49 151…") is safe as it is
  if (/^[=+\-@\t\r]/.test(s) && !/^\+\d{1,3} \d+$/.test(s)) s = `'${s}`;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function leadsToCsv(leads: Lead[]): string {
  const rows = [csvColumns.map(([h]) => h), ...leads.map((l) => csvColumns.map(([, get]) => get(l)))];
  // BOM so Excel reads ₹ and other UTF-8 correctly
  return "﻿" + rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";
}
