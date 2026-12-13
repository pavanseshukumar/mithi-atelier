import { randomUUID } from "node:crypto";
import type { AreaUnit } from "@/content/countries";
import type { EnquirySource, LeadStatus } from "@/content/leads";
import { store } from "./store";

export type LeadFile = { index: number; name: string; type: string; size: number };

/**
 * One enquiry, from any source. Choices (budget, services…) are stored as the words the
 * customer saw, so later edits to the option lists never rewrite history.
 */
export type Lead = {
  id: string;
  source: EnquirySource;
  /** ISO time (UTC). Shown in IST. */
  createdAt: string;
  updatedAt: string;
  status: LeadStatus;
  archived: boolean;

  name: string;
  email: string;
  /** "+49 15123456789". Older enquiries hold a bare Indian number: read both with showPhone(). */
  phone: string;
  whatsapp: string;
  contactMethod: string;
  /** IANA name, e.g. "Europe/Berlin". Missing on older enquiries, like country and areaUnit below. */
  timeZone?: string;

  country?: string;
  city: string;
  state: string;
  propertyType: string;
  propertyStatus: string;
  /** Approximate area, in areaUnit (sq ft when missing). */
  area: number | null;
  areaUnit?: AreaUnit;
  bedrooms: string;

  services: string[];
  rooms: string[];
  styles: string[];

  /** An INR range as chosen, or the customer's own in another currency: "EUR 30,000–40,000". */
  budget: string;
  startDate: string;
  timeline: string;
  scope: string;
  /** Additional requirements, or the message from the contact form. */
  notes: string;

  files: LeadFile[];

  /** Private to the owner. */
  ownerNotes: string;
  /** YYYY-MM-DD, an IST calendar date. */
  followUpDate: string;
};

export type NewLead = Omit<Lead, "id" | "createdAt" | "updatedAt" | "status" | "archived" | "ownerNotes" | "followUpDate" | "files">;

const key = (id: string) => `enquiries/${id}`;
const fileKey = (id: string, index: number) => `enquiry-files/${id}/${index}`;
const ID = /^[0-9a-f-]{36}$/i;

/**
 * Stores a new lead. `id` is the browser's submission id, so a retried submission
 * finds the lead already there and is not stored twice. Returns false for a duplicate.
 */
export async function createLead(input: NewLead, id: string = randomUUID()): Promise<{ created: boolean; id: string }> {
  const now = new Date().toISOString();
  const lead: Lead = { ...input, id, createdAt: now, updatedAt: now, status: "New Enquiry", archived: false, ownerNotes: "", followUpDate: "", files: [] };
  const created = await (await store()).setJSON(key(id), lead, { onlyIfNew: true });
  return { created, id };
}

export async function getLead(id: string): Promise<Lead | null> {
  if (!ID.test(id)) return null;
  return (await store()).getJSON<Lead>(key(id));
}

export async function listLeads(): Promise<Lead[]> {
  const s = await store();
  const keys = await s.list("enquiries/");
  const leads: Lead[] = [];
  // a few at a time, so a large inbox does not open hundreds of requests at once
  for (let i = 0; i < keys.length; i += 25) {
    const batch = await Promise.all(keys.slice(i, i + 25).map((k) => s.getJSON<Lead>(k)));
    for (const l of batch) if (l) leads.push(l);
  }
  return leads.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function updateLead(id: string, patch: Partial<Omit<Lead, "id" | "createdAt" | "source">>): Promise<Lead | null> {
  const current = await getLead(id);
  if (!current) return null;
  const next: Lead = { ...current, ...patch, id: current.id, createdAt: current.createdAt, source: current.source, updatedAt: new Date().toISOString() };
  await (await store()).setJSON(key(id), next);
  return next;
}

export async function saveLeadFiles(id: string, files: File[]): Promise<LeadFile[]> {
  const s = await store();
  const saved: LeadFile[] = [];
  for (const [index, f] of files.entries()) {
    await s.setBinary(fileKey(id, index), await f.arrayBuffer(), { name: f.name, type: f.type, size: f.size });
    saved.push({ index, name: f.name.slice(0, 200), type: f.type, size: f.size });
  }
  return saved;
}

export async function getLeadFile(id: string, index: number) {
  if (!ID.test(id) || !Number.isInteger(index) || index < 0 || index > 50) return null;
  return (await store()).getBinary(fileKey(id, index));
}
