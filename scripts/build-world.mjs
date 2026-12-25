/* build-world.mjs — dev tool (not part of the game).
   Joins src/world/*.js in name order into js/world.js (byte-exact,
   adds nothing between pieces), then runs node --check on the result. */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(ROOT, "src", "world");
const OUT = path.join(ROOT, "js", "world.js");

const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".js")).sort();
if (!files.length) { console.error("no pieces in src/world/"); process.exit(1); }

const out = files.map((f) => fs.readFileSync(path.join(DIR, f), "utf8")).join("");
fs.writeFileSync(OUT, out);

try {
  execFileSync(process.execPath, ["--check", OUT], { stdio: "inherit" });
  console.log(`built js/world.js from ${files.length} pieces — ${(Buffer.byteLength(out) / 1024).toFixed(1)} KB, node --check OK`);
} catch {
  console.error("node --check FAILED");
  process.exit(1);
}