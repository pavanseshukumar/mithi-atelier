import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual, type ScryptOptions } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { store } from "./store";

/**
 * Owner sign-in. There is one account and no registration: its email and password hash
 * come from the environment (OWNER_EMAIL, OWNER_PASSWORD_HASH), never from the code.
 * Make the hash with `npm run owner:password`. Sessions are random tokens kept on the
 * server (only a SHA-256 of the token is stored), so signing out ends them for good.
 */

const SESSION_DAYS = 7;
const COOKIE = process.env.NODE_ENV === "production" ? "__Host-mithi_owner" : "mithi_owner";

const scrypt = (password: string, salt: Buffer, keylen: number, opts: ScryptOptions) =>
  new Promise<Buffer>((resolve, reject) => scryptCb(password, salt, keylen, opts, (e, k) => (e ? reject(e) : resolve(k))));

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

/** Format: scrypt:N:r:p:salt:hash (salt and hash in base64url). Shared with scripts/owner-password.mjs. */
async function verifyPassword(password: string, encoded: string): Promise<boolean> {
  const [alg, n, r, p, salt, hash] = encoded.split(":");
  if (alg !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64url");
  const N = Number(n), rr = Number(r), pp = Number(p);
  const got = await scrypt(password.normalize("NFKC"), Buffer.from(salt, "base64url"), expected.length, { N, r: rr, p: pp, maxmem: 256 * N * rr });
  return got.length === expected.length && timingSafeEqual(got, expected);
}

function ownerConfig() {
  const email = process.env.OWNER_EMAIL?.trim().toLowerCase();
  const hash = process.env.OWNER_PASSWORD_HASH?.trim();
  return email && hash?.startsWith("scrypt:") ? { email, hash } : null;
}

export const ownerLoginConfigured = () => ownerConfig() !== null;

/** Changing the owner's email or password signs out every existing session. */
const credentialStamp = (c: { email: string; hash: string }) => sha256(`${c.email}|${c.hash}`).slice(0, 24);

/* ---------- brute-force protection, kept in the store so it holds across server instances ---------- */

const WINDOW_MS = 15 * 60 * 1000;
const PER_IP = 5;
const OVERALL = 30;

type Attempts = { t: number[] };

async function recentFailures(k: string) {
  const a = await (await store()).getJSON<Attempts>(k);
  return (a?.t ?? []).filter((t) => Date.now() - t < WINDOW_MS);
}

async function recordFailure(k: string) {
  const t = [...(await recentFailures(k)), Date.now()].slice(-100);
  await (await store()).setJSON(k, { t });
}

const ipKey = (ip: string) => `auth/attempts/${sha256(ip).slice(0, 32)}`;
const ALL_KEY = "auth/attempts/all";

export type LoginResult = { ok: true } | { ok: false; message: string };

export async function signIn(email: string, password: string, ip: string): Promise<LoginResult> {
  const config = ownerConfig();
  if (!config) return { ok: false, message: "Owner sign-in has not been set up on this server yet. See OWNER-SETUP.md." };

  const [mine, all] = await Promise.all([recentFailures(ipKey(ip)), recentFailures(ALL_KEY)]);
  if (mine.length >= PER_IP || all.length >= OVERALL) {
    return { ok: false, message: "Too many unsuccessful attempts. Please wait 15 minutes and try again." };
  }

  // always run the hash, so a wrong email takes as long as a wrong password
  const passwordOk = await verifyPassword(password, config.hash);
  const emailOk = timingSafeEqual(Buffer.from(sha256(email.trim().toLowerCase())), Buffer.from(sha256(config.email)));
  if (!passwordOk || !emailOk) {
    await Promise.all([recordFailure(ipKey(ip)), recordFailure(ALL_KEY)]);
    return { ok: false, message: "That email and password do not match." };
  }

  const token = randomBytes(32).toString("base64url");
  const expiresAt = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  await (await store()).setJSON(`auth/sessions/${sha256(token)}`, { createdAt: Date.now(), expiresAt, stamp: credentialStamp(config) });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expiresAt),
  });
  return { ok: true };
}

export async function signOut() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await (await store()).delete(`auth/sessions/${sha256(token)}`).catch(() => {});
  jar.delete(COOKIE);
}

/**
 * OWNER_SKIP_LOGIN=1 in .env.local opens the dashboard without signing in, to look at the pages while
 * working on them. It only ever works under `npm run dev`: a built site ignores it, whatever its settings.
 */
const loginSkipped = () => process.env.NODE_ENV === "development" && process.env.OWNER_SKIP_LOGIN === "1";

type Session = { createdAt: number; expiresAt: number; stamp: string };

/** The signed-in owner, or null. Checks the server-side session on every call. */
export async function currentOwner(): Promise<{ email: string } | null> {
  const config = ownerConfig();
  const token = (await cookies()).get(COOKIE)?.value;
  if (loginSkipped()) return { email: "no login (this computer only)" };
  if (!config || !token || token.length > 100) return null;
  const k = `auth/sessions/${sha256(token)}`;
  const s = await (await store()).getJSON<Session>(k);
  if (!s) return null;
  if (s.expiresAt < Date.now() || s.stamp !== credentialStamp(config)) {
    await (await store()).delete(k).catch(() => {});
    return null;
  }
  return { email: config.email };
}

/** For pages and server actions: sends anyone who is not signed in to the login page. */
export async function requireOwner() {
  const owner = await currentOwner();
  if (!owner) redirect("/owner/login");
  return owner;
}
