#!/usr/bin/env node
/* Check the browser libraries that npm audit does not see: the CDN runtimes in
   src/data/cdn.yaml and the bundled FlexSearch. The script installs the exact
   versions into a temporary directory, without running their scripts. It fails
   for a known vulnerability that is not in ACCEPTED, and when a hash in
   src/data/cdnIntegrity.yaml is not the one of the file in the npm package, from
   which jsDelivr serves it.

     node scripts/check-cdn.mjs           # check
     node scripts/check-cdn.mjs --write   # write the hashes after a new pin */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const hashFile = join(root, "src/data/cdnIntegrity.yaml");
const read = (path) => readFileSync(join(root, path), "utf8");

// advisory: why it may stay. Every other one fails.
const ACCEPTED = {
  "GHSA-238p-pmpm-9mq7": "low; in the KaTeX inside mermaid 11 and pseudocode.js "
    + "2.4.1, and only after another script changed Object.prototype",
};

const packages = {};
const files = [];
for (const entry of read("src/data/cdn.yaml").split(/\n(?=\w+:\n)/)) {
  const base = /^ {2}base: "(.*\/npm\/((?:@[^/]+\/)?[^@/]+)@([\d.]+)(.*))"$/m.exec(entry);
  if (!base) continue;
  const [, address, name, version, folder] = base;
  packages[name] = version;
  const list = entry.slice(entry.indexOf("\n  files:"));
  for (const [, key, file] of list.matchAll(/^ {4}(\w+): "(.*)"$/gm)) {
    if (key.endsWith("Local")) continue;
    files.push({ url: `${address}/${file}`, path: join(name, folder, file) });
  }
}
[, packages.flexsearch] = /FlexSearch\.js v([\d.]+)/.exec(
  read("src/assets/js/vendor/flexsearch.bundle.min.js"));
if (files.length === 0) throw new Error("no files found in src/data/cdn.yaml");

const work = mkdtempSync(join(tmpdir(), "check-cdn-"));
try {
  writeFileSync(join(work, "package.json"),
    JSON.stringify({ private: true, dependencies: packages }));
  const npm = (...args) => spawnSync("npm", args,
    { cwd: work, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  const install = npm("install", "--ignore-scripts", "--no-audit", "--no-fund");
  if (install.status !== 0) throw new Error(`npm install failed\n${install.stderr}`);

  const failures = [];
  const report = JSON.parse(npm("audit", "--json").stdout);
  if (!report.vulnerabilities) throw new Error("npm audit gave no report");
  const found = new Map();
  for (const { via } of Object.values(report.vulnerabilities)) {
    for (const advisory of via) {
      if (typeof advisory === "string") continue;
      const id = advisory.url.split("/").pop();
      found.set(id, `${advisory.name}: ${advisory.title} (${advisory.severity}, ${id})`);
    }
  }
  for (const [id, text] of found) if (!ACCEPTED[id]) failures.push(text);

  const lines = files.map(({ url, path }) => {
    const digest = createHash("sha384")
      .update(readFileSync(join(work, "node_modules", path))).digest("base64");
    return `"${url}": "sha384-${digest}"`;
  });
  if (process.argv.includes("--write")) {
    writeFileSync(hashFile, `# Subresource Integrity of the files in cdn.yaml, by exact address. Generated:
# run "node scripts/check-cdn.mjs --write" after a change of cdn.yaml.
${lines.join("\n")}\n`);
  }
  const recorded = readFileSync(hashFile, "utf8").split("\n")
    .filter((line) => line.startsWith('"'));
  for (const line of lines) {
    if (!recorded.includes(line)) failures.push(`missing or wrong hash: ${line}`);
  }
  for (const line of recorded) {
    if (!lines.includes(line)) failures.push(`hash without a file: ${line}`);
  }

  if (failures.length) {
    console.error(failures.join("\n"));
    process.exitCode = 1;
  } else {
    console.log(`${Object.keys(packages).length} browser libraries and `
      + `${files.length} hashes checked, ${found.size} accepted advisory`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
