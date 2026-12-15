import "server-only";
import { createHash } from "node:crypto";
import nodemailer from "nodemailer";
import { brand } from "@/content/site";
import { store } from "./store";

/**
 * Outgoing mail, through the atelier's own mailbox. It comes entirely from the environment:
 *
 *   MAIL_USER       the mailbox, e.g. the atelier's Gmail address
 *   MAIL_PASSWORD   for Gmail an app password, never the account's own password
 *   MAIL_NOTIFY_TO  optional: where enquiry alerts go (default: MAIL_USER)
 *   MAIL_HOST, MAIL_PORT, MAIL_FROM  optional: another provider, e.g. once there is an own domain
 *
 * Without the first two, nothing is sent and the site works as before.
 */
function config() {
  const user = process.env.MAIL_USER?.trim();
  // Google shows app passwords in four groups; the spaces are not part of them
  const pass = process.env.MAIL_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass) return null;
  return {
    user,
    pass,
    host: process.env.MAIL_HOST?.trim() || "smtp.gmail.com",
    port: Number(process.env.MAIL_PORT) || 465,
    from: process.env.MAIL_FROM?.trim() || user,
    notifyTo: process.env.MAIL_NOTIFY_TO?.trim() || user,
  };
}

/** For the settings page: the addresses, never the password. */
export function mailStatus() {
  const c = config();
  return c ? { configured: true as const, from: c.from, notifyTo: c.notifyTo } : { configured: false as const };
}

/** The address of the live site, for links and the logo in emails. */
export function publicUrl(): string {
  // URL is set by Netlify
  return (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "http://localhost:3000").replace(/\/$/, "");
}

export type MailFailure = "not-configured" | "sign-in" | "refused" | "network";
export type MailResult = { ok: true; messageId: string } | { ok: false; reason: MailFailure };

/** Give up before the host stops the function, so that the reason can still be noted. Usually it takes 2 to 3 seconds. */
const GIVE_UP_MS = 8500;

export type Mail = {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: { name: string; address: string };
  /** Says a machine wrote it, so out-of-office replies stay quiet. */
  auto?: "auto-replied" | "auto-generated";
};

/** Never throws: a mail problem must not lose an enquiry. The reason is logged without any personal details. */
export async function sendMail(m: Mail): Promise<MailResult> {
  const c = config();
  if (!c) return { ok: false, reason: "not-configured" };
  const transport = nodemailer.createTransport({
    host: c.host,
    port: c.port,
    secure: c.port === 465,
    requireTLS: c.port !== 465 && c.host !== "127.0.0.1",
    auth: { user: c.user, pass: c.pass },
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 8000,
  });
  const started = Date.now();
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const sending = transport.sendMail({
      from: { name: brand.name, address: c.from },
      // an object, so a comma in the address can never add a second recipient
      to: { name: "", address: m.to },
      replyTo: m.replyTo,
      subject: m.subject,
      text: m.text,
      html: m.html,
      headers: m.auto ? { "Auto-Submitted": m.auto } : undefined,
    });
    const giveUp = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(Object.assign(new Error("Too slow"), { code: "GAVE_UP" })), GIVE_UP_MS);
    });
    const info = await Promise.race([sending, giveUp]);
    return { ok: true, messageId: info.messageId };
  } catch (e) {
    const code = (e as { code?: string }).code ?? "unknown";
    console.error(`[mail] not sent: ${code} after ${Date.now() - started} ms`);
    return { ok: false, reason: code === "EAUTH" ? "sign-in" : code === "EENVELOPE" ? "refused" : "network" };
  } finally {
    clearTimeout(timer);
    transport.close();
  }
}

export const sendAlert = (m: Omit<Mail, "to" | "auto">) => sendMail({ ...m, to: config()?.notifyTo ?? "", auto: "auto-generated" });

/* ---------- limits on automatic replies ----------
   Anyone can type someone else's address into a form. These keep the site from being used to
   pester a stranger, and keep a burst of junk from using up the mailbox's daily allowance. */

const PER_ADDRESS = 10;
const PER_DAY = 100;

/** "v2" because the first counts also included emails that never went out. */
const keysFor = (address: string) => {
  const day = `mail/auto-v2/${new Date().toISOString().slice(0, 10)}`;
  return { mine: `${day}/${createHash("sha256").update(address.trim().toLowerCase()).digest("hex").slice(0, 32)}`, all: `${day}/all` };
};
const sentSoFar = async (key: string) => (await (await store()).getJSON<{ n: number }>(key))?.n ?? 0;

export async function mayAutoReply(address: string): Promise<boolean> {
  const k = keysFor(address);
  const [mine, all] = await Promise.all([sentSoFar(k.mine), sentSoFar(k.all)]);
  return mine < PER_ADDRESS && all < PER_DAY;
}

/** Only for emails that really went out: failed attempts must not use up someone's confirmations. */
export async function countAutoReply(address: string): Promise<void> {
  const s = await store();
  const k = keysFor(address);
  await Promise.all([k.mine, k.all].map(async (key) => s.setJSON(key, { n: (await sentSoFar(key)) + 1 })));
}
