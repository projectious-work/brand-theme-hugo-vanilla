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
// The font files that scripts/vendor-fonts.sh pins: name, version, package URL.
const FONTS = [
  ["ibm-plex-mono", "2.5.0", "pkg:npm/%40ibm/plex-mono@2.5.0"],
  ["plus-jakarta-sans", "2.071",
    "pkg:github/tokotype/plusjakartasans@18d1cd2f7ea10481919d2f05c1f7064b7307fc26"],
  ["source-sans-3", "3.052R", "pkg:github/adobe-fonts/source-sans@3.052R"],
];

const sbom = JSON.parse(execFileSync(
  "npm", ["sbom", "--sbom-format", "cyclonedx"],
  { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
));
sbom.components.push(
  component("flexsearch", "Apache-2.0", "bundled", flexsearch),
  ...FONTS.map(([name, version, purl]) =>
    ({ ...component(name, "OFL-1.1", "bundled", version), purl })),
  ...[...pinned].map(([name, version]) =>
    component(name, RUNTIMES[name], "cdn", version)),
);
console.log(JSON.stringify(sbom, null, 2));
