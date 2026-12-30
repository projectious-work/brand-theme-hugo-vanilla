/* Text from another host or from an author must not become active content in the
   generated page, and a private page must not be in a generated overview. Each test builds a small site with the theme.

     node --test tests/active-content.test.mjs */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";

const root = resolve(import.meta.dirname, "..");
const theme = "github.com/projectious-work/brand-theme-hugo-vanilla";
const config = `
baseURL = "https://example.org/"
[module]
  replacements = "${theme} -> ${root}"
  [[module.imports]]
    path = "${theme}"
  [[module.mounts]]
    source = "assets"
    target = "assets"
  [[module.mounts]]
    source = "${root}/node_modules/@tabler/icons/icons/outline"
    target = "assets/tabler-icons/outline"
[params.build]
  tailwind = false
`;

function build(t, body, files = {}, settings = "") {
  const site = mkdtempSync(join(tmpdir(), "active-content-"));
  t.after(() => rmSync(site, { recursive: true, force: true }));
  const all = {
    "hugo.toml": config + settings,
    "go.mod": "module example.org/site\n\ngo 1.22\n",
    "assets/.keep": "",
    "content/page.md": `---\ntitle: Page\n---\n${body}\n`,
    ...files,
  };
  for (const [name, text] of Object.entries(all)) {
    mkdirSync(dirname(join(site, name)), { recursive: true });
    writeFileSync(join(site, name), text);
  }
  const run = spawnSync(join(root, "scripts/hugo.sh"), ["--source", site],
    { encoding: "utf8" });
  const output = run.stdout + run.stderr;
  const html = () => {
    assert.equal(run.status, 0, output);
    return readFileSync(join(site, "public/page/index.html"), "utf8");
  };
  const file = (name) => readFileSync(join(site, "public", name), "utf8");
  return { status: run.status, output, html, file };
}

function diagram(t, svg) {
  const source = "a -> b";
  const digest = createHash("sha256").update(source).digest("hex");
  return build(t, '{{< diagram renderer="d2" src="a.d2" alt="A" >}}', {
    "assets/a.d2": source,
    [`static/_generated/graphics/${digest}.svg`]: svg,
  });
}

test("a graphics source cannot leave its script element", (t) => {
  for (const name of ["wavedrom", "jsxgraph"]) {
    const html = build(t,
      `{{< ${name} >}}{}</script><img src=x onerror=run(1)>{{< /${name} >}}`).html();
    assert.ok(html.includes("onerror=run(1)"), "the source is in the page");
    assert.ok(!html.includes("<img src=x onerror"), name);
  }
});

test("a WaveDrom or JSXGraph source from another host stops the build", (t) => {
  for (const name of ["wavedrom", "jsxgraph"]) {
    const { status, output } = build(t,
      `{{< ${name} url="https://example.org/a.json" >}}{{< /${name} >}}`);
    assert.notEqual(status, 0, name);
    assert.match(output, new RegExp(`${name} shortcode does not accept url.*use src`));
  }
});

test("a Markdown link cannot run a script", (t) => {
  const html = build(t,
    "[a](javascript:run(1)) [b](JaVaScRiPt:run(2)) [c](data:text/html,x) [d](tel:112)").html();
  assert.doesNotMatch(html, /href="?(javascript|data):/i);
  assert.match(html, /href="tel:112"/);
});

test("a generated diagram with active content stops the build", (t) => {
  const active = [
    "<svg><script>run(1)</script></svg>",
    '<svg><image href="x" onerror="run(1)"/></svg>',
    '<svg><g aria-label=">" onload="run(1)"/></svg>',
    '<svg><g a=x" onload=run(1) b=x"></g></svg>',
    '<svg><a xlink:href="javascript:run(1)"><text>x</text></a></svg>',
    '<svg><a href="java&#115;cript:run(1)"><text>x</text></a></svg>',
    '<svg><foreignObject><meta http-equiv="refresh" content="0;url=https://example.org/"/></foreignObject></svg>',
    '<svg><foreignObject><BASE href="https://example.org/"/></foreignObject></svg>',
    '<svg><foreignObject><link rel="stylesheet" href="https://example.org/"/></foreignObject></svg>',
    '<svg><foreignObject><form action="https://example.org/"></form></foreignObject></svg>',
    '<svg><foreignObject><div data-jsxgraph=""></div></foreignObject></svg>',
    '<svg><foreignObject><div title="a"data-plot></div></foreignObject></svg>',
    '<svg data-d2-version="1" data-cast=""></svg>',
    '<svg><foreignObject><iframe src="https://example.org/"/></foreignObject></svg>',
  ];
  for (const svg of active) {
    const { status, output } = diagram(t, svg);
    assert.notEqual(status, 0, svg);
    assert.match(output, /creates active content/, svg);
  }
  const html = diagram(t,
    '<svg data-d2-version="1"><a href="https://example.org/"><text>javascript: onload="x"</text></a></svg>').html();
  assert.match(html, /<svg data-d2-version="1"><a href="https:\/\/example\.org\/">/);
});

test("an address in Markdown is escaped once", (t) => {
  const html = build(t, `[a](https://example.com/?a=1&b=2) [b](/p/?a=1&b=2)
[c](https://example.com/?c=1&amp;d=2) [d](/p/?e=1&lt=2)

![i](/i.png?a=1&b=2)
`).html();
  for (const address of ["https://example.com/?a=1&amp;b=2", "/p/?a=1&amp;b=2",
    "https://example.com/?c=1&amp;d=2", "/p/?e=1&amp;lt=2"]) {
    assert.ok(html.includes(`href="${address}"`), address);
  }
  assert.ok(html.includes('src="/i.png?a=1&amp;b=2"'));
});

const graphics = `{{< pseudocode >}}\\begin{algorithm}\\end{algorithm}{{< /pseudocode >}}
{{< plot format="csv" x="a" y="b" >}}
a,b
1,2
{{< /plot >}}`;

test("every CDN file has the hash of its exact address", (t) => {
  const tags = (html) => html.match(/<(script|link)[^>]*cdn\.jsdelivr\.net[^>]*>/g);
  const pinned = tags(build(t, graphics).html());
  assert.equal(pinned.length, 5);
  for (const tag of pinned) {
    assert.match(tag, /crossorigin="anonymous" integrity="sha384-[\w+/]{64}"/);
  }
  const other = tags(build(t, graphics, {
    "data/cdn.yaml": 'd3:\n  base: "https://cdn.jsdelivr.net/npm/d3@7.8.5/dist"\n'
      + '  files:\n    js: "d3.min.js"\n',
  }).html()).filter((tag) => tag.includes("d3@7.8.5/dist/d3.min.js"));
  assert.equal(other.length, 1);
  assert.match(other[0], /crossorigin="anonymous"/);
  assert.doesNotMatch(other[0], /integrity/);
});

test("a site that hosts the runtimes contacts no other host", (t) => {
  const html = build(t, graphics, {}, "[params]\n  selfHostAssets = true\n").html();
  assert.match(html, /src="\/vendor\/pseudocode\/pseudocode\.min\.js"/);
  assert.doesNotMatch(html, /jsdelivr|cloudflare/);
  const [sheet] = html.match(/\/css\/vendor\/pseudocode[^"]*\.css/);
  assert.ok(sheet);
  assert.doesNotMatch(readFileSync(join(root, "src/assets/css/vendor/pseudocode.css"), "utf8"),
    /@import (url|")|https?:/);
});

test("a private page is not in llms.txt, a feed or a print view", (t) => {
  const page = (title, extra = "") => `---\ntitle: ${title}\n${extra}---\nText of ${title}\n`;
  const { status, output, file } = build(t, "", {
    "content/root-public.md": page("RootPublic"),
    "content/root-private.md": page("RootHidden", "private: true\n"),
    "content/docs/_index.md": page("Docs"),
    "content/docs/a.md": page("DocsPublic", "tags: [x]\n"),
    "content/docs/b.md": page("DocsHidden", "private: true\ntags: [x]\n"),
    "content/docs/deep/_index.md": page("DeepHidden", "private: true\n"),
    "content/docs/deep/c.md": page("DeepPublic"),
    "content/inside/_index.md": page("InsideHidden", "private: yes\n"),
    "content/inside/d.md": page("InsidePublic"),
    "content/inside/e.md": page("InnerHidden", "private: true\n"),
  }, `
[taxonomies]
  tag = "tags"
[outputFormats.Print]
  mediaType = "text/html"
  baseName = "print"
  isHTML = true
  permalinkable = true
[outputFormats.LLMS]
  mediaType = "text/plain"
  baseName = "llms"
  isPlainText = true
[outputs]
  home = ["HTML", "RSS", "LLMS"]
  section = ["HTML", "RSS", "Print"]
`);
  assert.equal(status, 0, output);
  for (const [name, included] of [
    ["llms.txt", ["RootPublic", "Docs", "DocsPublic", "DeepPublic", "InsidePublic"]],
    ["index.xml", ["RootPublic", "Docs"]],
    ["docs/index.xml", ["DocsPublic"]],
    ["tags/x/index.xml", ["DocsPublic"]],
    ["docs/print.html", ["DocsPublic", "DeepPublic"]],
    ["sitemap.xml", ["/docs/a/", "/inside/d/"]],
  ]) {
    const text = file(name);
    for (const title of included) assert.ok(text.includes(title), `${title} in ${name}`);
    assert.doesNotMatch(text, /Hidden|\/docs\/b\/|\/inside\/</, name);
  }
  // A page of a private section has its own setting.
  assert.match(file("llms.txt"), /## Optional\s[^]*InsidePublic/);
  assert.match(file("docs/print.html"), /&middot; 2 |· 2 /);
  assert.ok(file("docs/b/index.html").includes("DocsHidden"), "the page is published");
});
