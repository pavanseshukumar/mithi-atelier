import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Where the dashboard keeps its data.
 *
 * - On Netlify: Netlify Blobs (a site-wide store, strongly consistent). Nothing to set up;
 *   the Netlify runtime provides the credentials.
 * - Locally: JSON files under `.data/` (gitignored), so `npm run dev` works offline.
 *
 * `STORAGE_DRIVER=netlify` or `STORAGE_DRIVER=file` overrides the detection.
 * Keys are internal (never taken from a visitor) and use "/" as a folder separator.
 */
export interface Store {
  getJSON<T>(key: string): Promise<T | null>;
  /** Returns false when `onlyIfNew` is set and the key already exists. */
  setJSON(key: string, value: unknown, opts?: { onlyIfNew?: boolean }): Promise<boolean>;
  getBinary(key: string): Promise<{ data: ArrayBuffer; metadata: Record<string, unknown> } | null>;
  setBinary(key: string, data: ArrayBuffer, metadata: Record<string, unknown>): Promise<void>;
  list(prefix: string): Promise<string[]>;
  delete(key: string): Promise<void>;
}

const STORE_NAME = "mithi-atelier";

function onNetlify() {
  const forced = process.env.STORAGE_DRIVER;
  if (forced === "netlify") return true;
  if (forced === "file") return false;
  return Boolean(
    (globalThis as { netlifyBlobsContext?: unknown }).netlifyBlobsContext || process.env.NETLIFY_BLOBS_CONTEXT || process.env.NETLIFY,
  );
}

/**
 * Next wraps fetch and hands out copies of each response. Netlify's client cancels the body of a "not found"
 * answer and waits for that, which on such a copy never ends: reading a missing record hung until the host
 * stopped the function. Passing a signal opts out of the copies, and an error's body is dropped here, so
 * there is nothing left to cancel. The signal also ends a request that stalls.
 */
const blobFetch: typeof fetch = async (input, init) => {
  const res = await fetch(input, { ...init, cache: "no-store", signal: AbortSignal.timeout(10_000) });
  if (res.ok) return res;
  void res.body?.cancel().catch(() => {});
  return new Response(null, { status: res.status, statusText: res.statusText, headers: res.headers });
};

async function netlifyStore(): Promise<Store> {
  const { getStore } = await import("@netlify/blobs");
  const s = getStore({ name: STORE_NAME, consistency: "strong", fetch: blobFetch });
  return {
    async getJSON<T>(key: string) {
      return ((await s.get(key, { type: "json" })) as T | null) ?? null;
    },
    async setJSON(key, value, opts) {
      if (opts?.onlyIfNew) return (await s.setJSON(key, value, { onlyIfNew: true })).modified;
      await s.setJSON(key, value);
      return true;
    },
    async getBinary(key) {
      const r = await s.getWithMetadata(key, { type: "arrayBuffer" });
      return r ? { data: r.data, metadata: r.metadata as Record<string, unknown> } : null;
    },
    async setBinary(key, data, metadata) {
      await s.set(key, data, { metadata });
    },
    async list(prefix) {
      const keys: string[] = [];
      for await (const page of s.list({ prefix, paginate: true })) keys.push(...page.blobs.map((b) => b.key));
      return keys;
    },
    async delete(key) {
      await s.delete(key);
    },
  };
}

function fileStore(): Store {
  const root = path.join(process.cwd(), ".data", STORE_NAME);
  const file = (key: string) => {
    if (!/^[\w\-./:@]+$/.test(key) || key.split("/").some((p) => p === ".." || p === ".")) throw new Error(`Bad store key: ${key}`);
    return path.join(root, ...key.split("/"));
  };
  const write = async (target: string, data: string | Uint8Array) => {
    await fs.mkdir(path.dirname(target), { recursive: true });
    const tmp = `${target}.${process.pid}.${Date.now()}.tmp`;
    await fs.writeFile(tmp, data);
    await fs.rename(tmp, target);
  };
  const read = async (target: string) => fs.readFile(target).catch((e: NodeJS.ErrnoException) => (e.code === "ENOENT" ? null : Promise.reject(e)));

  return {
    async getJSON<T>(key: string) {
      const buf = await read(file(key) + ".json");
      return buf ? (JSON.parse(buf.toString("utf8")) as T) : null;
    },
    async setJSON(key, value, opts) {
      const target = file(key) + ".json";
      if (opts?.onlyIfNew) {
        await fs.mkdir(path.dirname(target), { recursive: true });
        try {
          await fs.writeFile(target, JSON.stringify(value), { flag: "wx" });
          return true;
        } catch (e) {
          if ((e as NodeJS.ErrnoException).code === "EEXIST") return false;
          throw e;
        }
      }
      await write(target, JSON.stringify(value));
      return true;
    },
    async getBinary(key) {
      const [data, meta] = await Promise.all([read(file(key) + ".bin"), read(file(key) + ".meta.json")]);
      if (!data) return null;
      const ab = data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer;
      return { data: ab, metadata: meta ? JSON.parse(meta.toString("utf8")) : {} };
    },
    async setBinary(key, data, metadata) {
      await write(file(key) + ".bin", new Uint8Array(data));
      await write(file(key) + ".meta.json", JSON.stringify(metadata));
    },
    async list(prefix) {
      const out: string[] = [];
      const walk = async (dir: string, rel: string) => {
        const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => []);
        for (const e of entries) {
          const r = rel ? `${rel}/${e.name}` : e.name;
          if (e.isDirectory()) await walk(path.join(dir, e.name), r);
          else if (e.name.endsWith(".json") && !e.name.endsWith(".meta.json")) out.push(r.slice(0, -5));
          else if (e.name.endsWith(".bin")) out.push(r.slice(0, -4));
        }
      };
      await walk(root, "");
      return out.filter((k) => k.startsWith(prefix));
    },
    async delete(key) {
      await Promise.all([".json", ".bin", ".meta.json"].map((ext) => fs.rm(file(key) + ext, { force: true })));
    },
  };
}

let cached: Promise<Store> | null = null;

export function store(): Promise<Store> {
  return (cached ??= onNetlify() ? netlifyStore() : Promise.resolve(fileStore()));
}
