#!/usr/bin/env node
/* Check the licences of all npm packages in the lock file against the company
   table (SSC-007 to SSC-012). A licence outside the permissive row needs a
   recorded review in REVIEWED; every other one fails, and so does a missing
   one.

     node scripts/check-licences.mjs */
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

const PERMISSIVE = new Set([
  "0BSD", "Apache-2.0", "BSD-2-Clause", "BSD-3-Clause", "BSL-1.0", "CC0-1.0",
  "ISC", "MIT", "OFL-1.1", "PSF-2.0", "Unicode-3.0", "Zlib",
]);

// name pattern: [licence, review]
const REVIEWED = [
  [/^lightningcss(-|$)/, "MPL-2.0",
    "used by the Tailwind CLI at build time, unmodified, not distributed"],
  [/^(minimatch|@isaacs\/nonrecursive-glob-match)$/, "BlueOak-1.0.0",
    "permissive; used by ESLint, unmodified, not distributed"],
  [/^@bufbuild\/protobuf$/, "(Apache-2.0 AND BSD-3-Clause)",
    "both permissive; used by sass-embedded at build time, not distributed"],
];

const lock = JSON.parse(readFileSync(join(root, "package-lock.json"), "utf8"));
const packages = Object.entries(lock.packages).filter(([path]) => path);
const failures = packages.length ? [] : ["no packages were checked"];
for (const [path, { license }] of packages) {
  const name = path.slice(path.lastIndexOf("node_modules/") + 13);
  const reviewed = REVIEWED.some(([pattern, licence]) =>
    pattern.test(name) && licence === license);
  if (!PERMISSIVE.has(license) && !reviewed) {
    failures.push(`${name}: ${license ?? "no licence found"}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`${packages.length} packages have an allowed licence`);
