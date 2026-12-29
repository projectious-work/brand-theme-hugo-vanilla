#!/usr/bin/env node
/* Check the browser libraries that npm audit does not see: the CDN runtimes in
   src/data/cdn.yaml, the bundled FlexSearch, and the DOMPurify inside mermaid.min.js. The script installs the exact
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
  // DOMPurify 3.4.0 inside mermaid 11.16.1. Mermaid only calls sanitize() on text
  // and has two hooks that read and set attributes; it uses none of these features.
  ...Object.fromEntries([
    // IN_PLACE
    "GHSA-hpcv-96wg-7vj8", "GHSA-r47g-fvhr-h676", "GHSA-rp9w-3fw7-7cwq",
    "GHSA-x4vx-rjvf-j5p4", "GHSA-55q2-fjhq-7xh7", "GHSA-6688-9rhm-gjv2",
    "GHSA-mrv2-3pqr-j5jr",
    // SAFE_FOR_TEMPLATES
    "GHSA-gvmj-g25r-r7wr", "GHSA-qm7q-q8h9-jg8q", "GHSA-hrxw-jjj6-2g2j",
    // setConfig(), clearConfig(), hooks that change the allowed lists
    "GHSA-cmwh-pvxp-8882", "GHSA-vxr8-fq34-vvx9", "GHSA-76mc-f452-cxcm",
    // CUSTOM_ELEMENT_HANDLING, PARSER_MEDIA_TYPE
    "GHSA-c2j3-45gr-mqc4", "GHSA-c6gr-qvv4-5v3f",
  ].map((id) => [id, "needs a feature of DOMPurify that mermaid does not use"])),
};

const packages = {};
const files = [];
for (const entry of read("src/data/cdn.yaml").split(/\n(?=\w+:\n)/)) {
  const base = /^ {2}base: "(.*\/npm\/((?:@[^/]+\/)?[^@/]+)@([\d.]+)(.*))"$/m.exec(entry);
  if (!base) {
    if (/^\w+:/m.test(entry)) throw new Error(`cdn.yaml: cannot read\n${entry}`);
    continue;
  }
  const [, address, name, version, folder] = base;
  packages[name] = version;
  const list = entry.slice(entry.indexOf("\n  files:")).split("\n").slice(2);
  for (const line of list) {
    if (/^\s*(#|$)/.test(line)) continue;
    const pair = /^ {4}(\w+): "([^"]+)"$/.exec(line);
    if (!pair) throw new Error(`cdn.yaml: cannot read "${line}"`);
    const [, key, file] = pair;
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

  // The minified file carries its own DOMPurify; npm resolves a newer one.
  const [, purify] = /\.version="(3\.\d+\.\d+)"/.exec(
    readFileSync(join(work, "node_modules/mermaid/dist/mermaid.min.js"), "utf8"));
  packages["dompurify-in-mermaid"] = purify;
  const alias = npm("install", "--package-lock-only", "--ignore-scripts", "--no-audit",
    `dompurify-in-mermaid@npm:dompurify@${purify}`);
  if (alias.status !== 0) throw new Error(`npm install failed\n${alias.stderr}`);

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
  const expected = `# Subresource Integrity of the files in cdn.yaml, by exact address. Generated:
# run "node scripts/check-cdn.mjs --write" after a change of cdn.yaml.
${lines.join("\n")}\n`;
  if (process.argv.includes("--write")) writeFileSync(hashFile, expected);
  // The whole file must match, because the secret scan leaves it out.
  if (readFileSync(hashFile, "utf8") !== expected) {
    failures.push("cdnIntegrity.yaml does not match cdn.yaml and the npm files; "
      + "after a new pin, run this script with --write");
  }

  if (failures.length) {
    console.error(failures.join("\n"));
    process.exitCode = 1;
  } else {
    console.log(`${Object.keys(packages).length} browser libraries and `
      + `${files.length} hashes checked, ${found.size} accepted advisories`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
