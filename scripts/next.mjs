// Runs the Next.js CLI. If the native SWC binary can't load (e.g. blocked by
// Windows Application Control), falls back to the WASM build of SWC, which
// needs webpack instead of Turbopack. On normal machines / CI this is a no-op.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const env = { ...process.env };

// --drafts: preview draft case studies (same as SHOW_DRAFTS=1), on any shell, Windows included
const drafts = args.indexOf("--drafts");
if (drafts !== -1) {
  args.splice(drafts, 1);
  env.SHOW_DRAFTS = "1";
}

function nativeSwcLoads() {
  const triple = `${process.platform}-${process.arch}${process.platform === "win32" ? "-msvc" : process.platform === "linux" ? "-gnu" : ""}`;
  try {
    const pkgDir = path.dirname(require.resolve(`@next/swc-${triple}/package.json`));
    require(path.join(pkgDir, `next-swc.${triple}.node`));
    return true;
  } catch {
    return process.platform !== "win32"; // only apply the fallback on Windows
  }
}

if (!nativeSwcLoads()) {
  const wasmDir = path.dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
  env.NEXT_TEST_WASM_DIR = wasmDir;
  if (["dev", "build"].includes(args[0]) && !args.includes("--webpack")) args.push("--webpack");
  console.log("› Native SWC blocked on this machine — using WASM SWC + webpack");
}

const bin = path.join(root, "node_modules", "next", "dist", "bin", "next");
const child = spawn(process.execPath, [bin, ...args], { stdio: "inherit", env, cwd: root });
child.on("exit", (code) => process.exit(code ?? 0));
