/* Linting and static security analysis for the theme's browser code, the
   scripts and the tests. The rules named below cover code that is built from
   strings, which is the injection risk of a static site. */
import js from "@eslint/js";
import globals from "globals";

const rules = {
  // Storage and clipboard can be blocked; the page then works without them.
  "no-empty": ["error", { allowEmptyCatch: true }],
  "no-unused-vars": ["error", { caughtErrors: "none" }],
  "no-eval": "error",
  "no-implied-eval": "error",
  "no-new-func": "error",
  "no-script-url": "error",
};

export default [
  { ignores: [
    "**/public/", "**/resources/", ".deploy/", "archive/", ".standards/",
    "src/assets/js/vendor/",
  ] },
  js.configs.recommended,
  { rules },
  {
    files: ["src/assets/js/*.js", "src/content/assets/js/*.js"],
    languageOptions: {
      sourceType: "script",
      globals: {
        ...globals.browser,
        // Runtimes from data/cdn.yaml, loaded only on pages that use them.
        AsciinemaPlayer: "readonly", FlexSearch: "readonly", JXG: "readonly",
        Plot: "readonly", SmilesDrawer: "readonly", WaveDrom: "readonly",
        d3: "readonly", mermaid: "readonly", pseudocode: "readonly",
        renderMathInElement: "readonly",
      },
    },
  },
  {
    files: ["scripts/**/*.{js,mjs}", "tests/**/*.js", "*.config.{js,mjs}"],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  { files: ["scripts/*.js", "tests/**/*.js", "playwright.config.js"],
    languageOptions: { sourceType: "commonjs" } },
];
