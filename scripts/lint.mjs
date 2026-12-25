#!/usr/bin/env node
/* Lint the JavaScript and report how many files were checked. A run without
   files fails.

     node scripts/lint.mjs
*/
import { ESLint } from "eslint";

const eslint = new ESLint();
const results = await eslint.lintFiles(["."]);
const formatter = await eslint.loadFormatter("stylish");
const output = await formatter.format(results);
if (output) console.error(output);
const problems = results.reduce(
  (sum, result) => sum + result.errorCount + result.warningCount, 0);
if (results.length === 0 || problems > 0) {
  console.error(`error: ${problems} problems in ${results.length} files`);
  process.exit(1);
}
console.log(`${results.length} JavaScript files linted`);
