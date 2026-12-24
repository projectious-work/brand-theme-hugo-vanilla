#!/usr/bin/env node
/* Write the software bill of materials (CycloneDX) of a release to standard
   output. `npm sbom` covers the packages in the lock file; this script adds
   what npm does not know: the files bundled in src/ and the browser runtimes
   that a page loads from the CDN.

     node scripts/build-sbom.mjs > sbom.cdx.json

   It needs an installed node_modules directory. */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path) => readFileSync(join(root, path), "utf8");

// npm package: licence. The versions are the pins in src/data/cdn.yaml.
const RUNTIMES = {
  katex: "MIT",
  mermaid: "MIT",
  d3: "ISC",
  "@observablehq/plot": "ISC",
  jsxgraph: "MIT",
  wavedrom: "MIT",
  "smiles-drawer": "MIT",
  pseudocode: "MIT",
  "asciinema-player": "Apache-2.0",
};

function component(name, licence, scope, version) {
  const encoded = name.replace("@", "%40");
  const purl = `pkg:npm/${encoded}${version ? `@${version}` : ""}`;
  return {
    "bom-ref": `${scope}:${name}`, type: "library", name,
    ...(version && { version }), purl,
    licenses: [{ license: { id: licence } }],
    properties: [{ name: "projectious:delivery", value: scope }],
  };
}

const pinned = new Map(
  [...read("src/data/cdn.yaml").matchAll(/\/npm\/(@?[^@"]+)@([\d.]+)/g)]
    .map(([, name, version]) => [name, version]),
);
const unlisted = [...pinned.keys()].filter((name) => !RUNTIMES[name]);
if (unlisted.length) {
  throw new Error(`no licence recorded for: ${unlisted.join(", ")}`);
}

const [, flexsearch] = /FlexSearch\.js v([\d.]+)/.exec(
  read("src/assets/js/vendor/flexsearch.bundle.min.js"),
);
const fonts = ["ibm-plex-mono", "plus-jakarta-sans", "source-sans-3"];

const sbom = JSON.parse(execFileSync(
  "npm", ["sbom", "--sbom-format", "cyclonedx"],
  { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
));
sbom.components.push(
  component("flexsearch", "Apache-2.0", "bundled", flexsearch),
  ...fonts.map((name) => component(`@fontsource/${name}`, "OFL-1.1", "bundled")),
  ...[...pinned].map(([name, version]) =>
    component(name, RUNTIMES[name], "cdn", version)),
);
console.log(JSON.stringify(sbom, null, 2));
