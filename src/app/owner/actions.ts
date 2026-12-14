"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { areaUnits } from "@/content/countries";
import { defaultBudgets } from "@/content/enquiry";
import { leadStatuses } from "@/content/leads";
import { requireOwner, signIn, signOut } from "@/lib/server/auth";
import { getLead, updateLead } from "@/lib/server/leads";
import { sendEnquiryMails, sendTestMail } from "@/lib/server/enquiry-mail";
import { saveBudgetOptions } from "@/lib/server/options";

const text = (max: number) => z.string().trim().max(max).catch("");
const str = (f: FormData, k: string) => String(f.get(k) ?? "");

/* ---------------- sign in / out ---------------- */

export type LoginState = { message?: string };

export async function loginAction(_: LoginState, form: FormData): Promise<LoginState> {
  const h = await headers();
  const ip = h.get("x-nf-client-connection-ip") || h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
  const email = str(form, "email").slice(0, 200);
  const password = str(form, "password").slice(0, 200);
  if (!email || !password) return { message: "Enter your email and password." };
  const r = await signIn(email, password, ip);
  if (!r.ok) return { message: r.message };
  redirect("/owner");
}

export async function logoutAction() {
  await signOut();
  redirect("/owner/login");
}

/* ---------------- leads ---------------- */

const ID = z.uuid();
const day = z.union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]).catch("");

/** Status, follow-up date and private notes. */
export async function updateFollowUpAction(id: string, form: FormData) {
  await requireOwner();
  if (!ID.safeParse(id).success) redirect("/owner/enquiries");
  const status = z.enum(leadStatuses).safeParse(str(form, "status"));
  await updateLead(id, {
    ...(status.success ? { status: status.data } : {}),
    followUpDate: day.parse(str(form, "followUpDate")),
    ownerNotes: text(10000).parse(str(form, "ownerNotes")),
  });
  redirect(`/owner/enquiries/${id}?saved=follow-up`);
}

/** The customer's details, corrected or completed by the owner. */
export async function updateDetailsAction(id: string, form: FormData) {
  await requireOwner();
  const lead = ID.safeParse(id).success ? await getLead(id) : null;
  if (!lead) redirect("/owner/enquiries");

  const list = (k: string) =>
    form
      .getAll(k)
      .map((v) => String(v).trim().slice(0, 120))
      .filter(Boolean)
      .slice(0, 40);
  const areaRaw = str(form, "area").replace(/[^\d]/g, "");
  const area = areaRaw ? Math.min(Number(areaRaw), 1_000_000) : null;
  const name = text(120).parse(str(form, "name"));

  await updateLead(id, {
    name: name || lead.name,
    email: text(200).parse(str(form, "email")),
    phone: text(20).parse(str(form, "phone")),
    whatsapp: text(20).parse(str(form, "whatsapp")),
    country: text(80).parse(str(form, "country")),
    city: text(80).parse(str(form, "city")),
    state: text(80).parse(str(form, "state")),
    propertyType: text(80).parse(str(form, "propertyType")),
    area,
    areaUnit: z.enum(areaUnits).catch("sq ft").parse(str(form, "areaUnit")),
    services: list("services"),
    budget: text(80).parse(str(form, "budget")),
    timeline: text(80).parse(str(form, "timeline")),
    notes: text(4000).parse(str(form, "notes")),
  });
  redirect(`/owner/enquiries/${id}?saved=details`);
}

export async function setArchivedAction(id: string, archived: boolean) {
  await requireOwner();
  if (!ID.safeParse(id).success) redirect("/owner/enquiries");
  await updateLead(id, { archived });
  redirect(archived ? "/owner/enquiries?archivedOne=1" : `/owner/enquiries/${id}?saved=restored`);
}

/** Tries again the emails of an enquiry that did not go out. Those that did are never repeated. */
export async function retryMailAction(id: string) {
  await requireOwner();
  if (!ID.safeParse(id).success) redirect("/owner/enquiries");
  const m = await sendEnquiryMails(id);
  redirect(`/owner/enquiries/${id}?saved=${m?.alert?.ok && m.confirmation?.ok !== false ? "mail" : "mail-failed"}`);
}

/* ---------------- settings ---------------- */

export type MailTestState = { message?: string; ok?: boolean };

export async function testMailAction(): Promise<MailTestState> {
  await requireOwner();
  const r = await sendTestMail();
  if (r.ok) return { ok: true, message: "Sent. It should arrive within a minute; if not, look in the spam folder." };
  return {
    message: {
      "not-configured": "Email is not set up yet.",
      "sign-in": "The mail provider refused the sign-in. Please check MAIL_USER and MAIL_PASSWORD. Gmail needs an app password, not the normal one.",
      refused: "The mail provider refused the address. Please check MAIL_NOTIFY_TO and MAIL_FROM.",
      network: "The mail provider could not be reached. Please try again in a few minutes.",
    }[r.reason],
  };
}

export type BudgetState = { message?: string; ok?: boolean };

export async function saveBudgetsAction(_: BudgetState, form: FormData): Promise<BudgetState> {
  await requireOwner();
  if (form.get("reset") === "1") {
    await saveBudgetOptions(defaultBudgets);
    revalidatePath("/owner/settings");
    return { ok: true, message: "The approved ranges are back in place." };
  }
  const options = str(form, "options")
    .split(/\r?\n/)
    .map((l) => l.trim().replace(/\s+/g, " "))
    .filter(Boolean);
  if (options.length < 2) return { message: "Please keep at least two options." };
  if (options.length > 20) return { message: "Please keep the list to 20 options or fewer." };
  if (options.some((op) => op.length > 60)) return { message: "Each option should be 60 characters or fewer." };
  if (new Set(options.map((op) => op.toLowerCase())).size !== options.length) return { message: "Two options are the same. Please remove the repeat." };
  await saveBudgetOptions(options);
  revalidatePath("/owner/settings");
  return { ok: true, message: "Saved. New enquiries will see these options; earlier enquiries keep the range they chose." };
}
