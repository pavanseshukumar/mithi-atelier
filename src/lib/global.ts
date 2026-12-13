import { countries, countryByCode, currencies } from "@/content/countries";

/* ---------------- phone numbers ----------------
   Kept as "+49 15123456789": country code, a space, then the number as dialled from abroad.
   Enquiries from before the form went global hold a bare Indian number, so a missing + means +91. */

/** Digits typed on an Arabic, Persian or Devanagari keyboard, as 0-9. */
const latinDigits = (v: string) =>
  v
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x6f0))
    .replace(/[\u0966-\u096f]/g, (d) => String(d.charCodeAt(0) - 0x966));

/** What a phone field keeps of what is typed or pasted: digits, and a + only at the start. */
export function phoneChars(typed: string): string {
  const v = latinDigits(typed).trim();
  return (v.startsWith("+") ? "+" : "") + v.replace(/\D/g, "").slice(0, 18);
}

/** An amount as it is being typed, its thousands grouped: "40000" becomes "40,000". Only digits count. */
export function groupTyped(typed: string): string {
  const digits = latinDigits(typed).replace(/\D/g, "").replace(/^0+/, "").slice(0, 12);
  return digits && groupAmount(Number(digits));
}

/** Where several countries share a code, the one it is taken to mean. */
const MAIN: Record<string, string> = { "1": "US", "7": "RU", "39": "IT", "44": "GB", "262": "RE", "599": "CW" };
/** Numbers here keep their first 0 when dialled from abroad. Elsewhere it is only a local prefix. */
const KEEPS_ZERO = ["39", "225", "229", "242", "378"];
const dials = Array.from(new Set(countries.map((c) => c.dial))).sort((a, b) => b.length - a.length);

const splitDigits = (digits: string) => {
  const dial = dials.find((d) => digits.startsWith(d));
  return dial ? { dial, national: digits.slice(dial.length) } : null;
};

const dropLocalPrefix = (dial: string, n: string) => {
  if (dial === "1") return n.length === 11 && n.startsWith("1") ? n.slice(1) : n;
  if (dial === "7") return n.length === 11 && n.startsWith("8") ? n.slice(1) : n;
  if (dial === "91" && n.length === 12 && n.startsWith("91")) return n.slice(2);
  return KEEPS_ZERO.includes(dial) ? n : n.replace(/^0/, "");
};

const typedInternational = (raw: string) => /^\s*(\+|00)/.test(raw);

/** What was typed, with its chosen country, as "+49 15123456789". A number typed with its own + or 00 code wins over the choice. */
export function toInternational(country: string, typed: string): string {
  const raw = latinDigits(typed);
  if (!raw.trim()) return "";
  let dial = countryByCode.get(country)?.dial ?? "91";
  let n = raw.replace(/\D/g, "");
  if (typedInternational(raw)) {
    n = n.replace(/^00/, "");
    const split = n.startsWith(dial) ? { dial, national: n.slice(dial.length) } : splitDigits(n);
    if (split) {
      dial = split.dial;
      n = split.national;
    }
  }
  return `+${dial} ${dropLocalPrefix(dial, n)}`;
}

/** If a number was typed or pasted with its country code, the country and the rest of it. */
export function splitTyped(country: string, typed: string): { country: string; number: string } | null {
  if (!typedInternational(latinDigits(typed))) return null;
  const [dial, number] = toInternational(country, typed).slice(1).split(" ");
  if (!number) return null;
  const same = countryByCode.get(country)?.dial === dial;
  return { country: same ? country : (MAIN[dial] ?? countries.find((c) => c.dial === dial)!.code), number };
}

/** Strict where the rules are simple (India, North America); elsewhere, a length any real number has. */
export function isPhone(v: string): boolean {
  const m = /^\+(\d{1,3}) (\d+)$/.exec(v);
  if (!m || !dials.includes(m[1])) return false;
  const [, dial, n] = m;
  if (dial === "91") return /^[6-9]\d{9}$/.test(n);
  if (dial === "1") return /^[2-9]\d{2}[2-9]\d{6}$/.test(n);
  return n.length >= 4 && (dial + n).length >= 7 && (dial + n).length <= 15;
}

export const showPhone = (v: string) => (!v || v.trim().startsWith("+") ? v : `+91 ${v}`);
/** Digits only, with the country code: for tel: and wa.me links. */
export const phoneDigits = (v: string) => showPhone(v).replace(/\D/g, "");

/* ---------------- budgets in other currencies ---------------- */

export const UNDECIDED = "Not decided yet";

/** "40 000", "40.000" or "40,000.00" as the whole number 40000; null if there is none. */
export function parseAmount(typed: string): number | null {
  const digits = latinDigits(typed)
    .trim()
    .replace(/[.,]\d{1,2}$/, "")
    .replace(/\D/g, "");
  const n = Number(digits);
  return digits && n > 0 && n < 1e13 ? n : null;
}

export const groupAmount = (n: number) => n.toLocaleString("en-US");

/** A range typed in another currency as "EUR 30,000–40,000", or what still needs putting right. */
export function foreignBudget(currency: string, from: string, to: string): { value: string; problem?: string } {
  const a = parseAmount(from);
  const b = parseAmount(to);
  if (!a && !b) return { value: "", problem: "Enter an approximate range, or choose “Not decided yet”" };
  if (!a || !b) return { value: "", problem: `Enter the ${a ? "highest" : "lowest"} amount too` };
  if (b < a) return { value: "", problem: "The highest amount is smaller than the lowest. Please check both" };
  return { value: `${currency} ${a === b ? groupAmount(a) : `${groupAmount(a)}–${groupAmount(b)}`}` };
}

/** A budget as foreignBudget() writes it, or not decided. */
export function isForeignBudget(v: string): boolean {
  if (v === UNDECIDED) return true;
  const m = /^([A-Z]{3}) (\d{1,3}(?:,\d{3})*)(?:–(\d{1,3}(?:,\d{3})*))?$/.exec(v);
  if (!m || m[1] === "INR" || !currencies.includes(m[1])) return false;
  const from = parseAmount(m[2]);
  const to = m[3] ? parseAmount(m[3]) : from;
  return from !== null && to !== null && to >= from;
}

/* ---------------- where the visitor seems to be ---------------- */

const ZONES: Record<string, string> = {
  "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Asia/Qatar": "QA", "Asia/Kuwait": "KW",
  "Asia/Bahrain": "BH", "Asia/Muscat": "OM", "Asia/Singapore": "SG", "Asia/Kuala_Lumpur": "MY", "Asia/Hong_Kong": "HK",
  "Asia/Tokyo": "JP", "Asia/Colombo": "LK", "Asia/Dhaka": "BD", "Asia/Kathmandu": "NP", "Asia/Katmandu": "NP",
  "Europe/London": "GB", "Europe/Dublin": "IE", "Europe/Berlin": "DE", "Europe/Paris": "FR", "Europe/Amsterdam": "NL",
  "Europe/Brussels": "BE", "Europe/Zurich": "CH", "Europe/Vienna": "AT", "Europe/Madrid": "ES", "Europe/Rome": "IT",
  "Europe/Lisbon": "PT", "Europe/Stockholm": "SE", "Europe/Oslo": "NO", "Europe/Copenhagen": "DK", "Europe/Helsinki": "FI",
  "Europe/Warsaw": "PL", "America/New_York": "US", "America/Chicago": "US", "America/Denver": "US", "America/Phoenix": "US",
  "America/Los_Angeles": "US", "America/Toronto": "CA", "America/Vancouver": "CA", "America/Edmonton": "CA",
  "Australia/Sydney": "AU", "Australia/Melbourne": "AU", "Australia/Brisbane": "AU", "Australia/Perth": "AU",
  "Australia/Adelaide": "AU", "Pacific/Auckland": "NZ", "Africa/Johannesburg": "ZA", "Africa/Nairobi": "KE",
};

export function browserTimeZone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    return tz === "Asia/Calcutta" ? "Asia/Kolkata" : tz;
  } catch {
    return "";
  }
}

/** Only a starting point for the dialling code, read from the browser's own clock and language; nothing is looked up. */
export function guessCountry(): string {
  const region = /-([A-Z]{2})\b/.exec(navigator.language ?? "")?.[1] ?? "";
  return ZONES[browserTimeZone()] ?? (countryByCode.has(region) ? region : "IN");
}

export function isTimeZone(v: string): boolean {
  try {
    new Intl.DateTimeFormat("en", { timeZone: v });
    return true;
  } catch {
    return false;
  }
}
