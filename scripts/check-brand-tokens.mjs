/* Compares src/assets/css/brand-tokens.css with the pinned brand export in
   tests/fixtures/brand/variables.css, for light, system dark, navy and deep.
   Usage: node scripts/check-brand-tokens.mjs */
import { readFileSync } from "node:fs";

const root = new URL("..", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

const SYSTEM_DARK = "@media (prefers-color-scheme: dark)";
const NAVY = '[data-theme="dark"]';
const DEEP = '[data-theme="dark"][data-surface="deep"]';

/* Reviewed differences. The font stacks name a system font before the generic
   family, and `none` is not a valid item in the box-shadow lists of the theme. */
const DIFFERENCES = {
  "--font-heading": "'Plus Jakarta Sans',system-ui,sans-serif",
  "--font-body": "'Source Sans 3',system-ui,sans-serif",
  "--font-code": "'IBM Plex Mono',ui-monospace,monospace",
  "--rim-1": "0 0 0 0 rgba(0,0,0,0)",
  "--rim-2": "0 0 0 0 rgba(0,0,0,0)",
  "--rim-3": "0 0 0 0 rgba(0,0,0,0)",
};
/* The brand's elevation rules deepen the shadow in dark but give no value. */
const DARK_DIFFERENCES = {
  ...DIFFERENCES,
  "--shadow-1": "0 1px 3px rgba(0,0,0,0.40)",
  "--shadow-2": "0 4px 12px rgba(0,0,0,0.50)",
  "--shadow-3": "0 8px 24px rgba(0,0,0,0.60)",
};

/* Returns a map from selector (with its media query) to custom properties. */
function parse(css) {
  const blocks = new Map();
  const walk = (text, context) => {
    let position = 0;
    for (;;) {
      const open = text.indexOf("{", position);
      if (open < 0) return;
      const before = text.slice(position, open);
      const selector = before.slice(before.lastIndexOf(";") + 1)
        .trim().replace(/\s+/g, " ");
      let close = open + 1;
      for (let depth = 1; depth > 0; close += 1) {
        if (text[close] === "{") depth += 1;
        if (text[close] === "}") depth -= 1;
      }
      const body = text.slice(open + 1, close - 1);
      if (body.includes("{")) walk(body, `${selector} `);
      else {
        const key = context + selector;
        const properties = blocks.get(key) ?? {};
        for (const [, name, value] of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
          properties[name] = value.trim();
        }
        blocks.set(key, properties);
      }
      position = close;
    }
  };
  walk(css.replace(/\/\*[\s\S]*?\*\//g, ""), "");
  return blocks;
}

const normalize = (value) => value.replace(/\s*([,()])\s*/g, "$1")
  .replace(/\s+/g, " ").toLowerCase();

function resolve(value, properties) {
  const next = value.replace(/var\((--[\w-]+)\)/g, (match, name) =>
    properties[name] ?? match);
  return next === value ? normalize(value) : resolve(next, properties);
}

const brand = parse(read("tests/fixtures/brand/variables.css"));
const theme = parse(read("src/assets/css/brand-tokens.css"));

const appearances = {
  light: [":root"],
  "explicit light": [":root", 'html[data-theme="light"]'],
  "system dark": [":root", `${SYSTEM_DARK} :root`],
  navy: [":root", NAVY],
  deep: [":root", NAVY, DEEP],
};

const errors = [];
let compared = 0;
for (const [appearance, selectors] of Object.entries(appearances)) {
  const layers = (blocks, required) => Object.assign({}, ...selectors.map((selector) => {
    const block = blocks.get(selector);
    if (!block && required) throw new Error(`no block ${selector} in the token sheet`);
    return block;
  }));
  const actual = layers(theme, true);
  const expected = layers(brand, false);
  const reviewed = appearance.endsWith("light") ? DIFFERENCES : DARK_DIFFERENCES;
  for (const [name, value] of Object.entries(expected)) {
    compared += 1;
    const want = resolve(value, expected);
    const have = name in actual ? resolve(actual[name], actual) : "missing";
    if (have !== want && have !== normalize(reviewed[name] ?? want)) {
      errors.push(`${appearance}: ${name} is ${have}, the brand has ${want}`);
    }
  }
}
if (compared === 0) errors.push("no tokens were compared");
if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Brand tokens match: ${compared} values in ${
  Object.keys(appearances).length} appearances`);
