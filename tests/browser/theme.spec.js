const { test, expect } = require("@playwright/test");

const contrast = (foreground, background) => {
  const luminance = (color) => {
    const channels = color.match(/[\d.]+/g).slice(0, 3).map(Number);
    const linear = channels.map((channel) => {
      const value = channel / 255;
      return value <= 0.03928
        ? value / 12.92
        : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  };
  const values = [luminance(foreground), luminance(background)].sort(
    (a, b) => b - a,
  );
  return (values[0] + 0.05) / (values[1] + 0.05);
};

// The footer shows the year of the build. The baselines show 2026.
const pinFooterYear = async (page) => {
  const notice = page.locator(".footer > span").first();
  await expect(notice).toHaveText(/^© \d{4} projectious\.work$/);
  await notice.evaluate((node) => {
    node.textContent = node.textContent.replace(/\d{4}/, "2026");
  });
};

test("landing page matches the approved theme", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("main")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-site-hook", "ready");
  // Lazy images below the fold would make the full-page image depend on timing.
  await page.locator("main img").evaluateAll((images) => Promise.all(
    images.map((image) => {
      image.loading = "eager";
      return image.decode();
    }),
  ));
  await pinFooterYear(page);
  await expect(page).toHaveScreenshot("landing.png", {
    fullPage: true,
    animations: "disabled",
  });
});

test("documentation page matches the approved theme", async ({ page }) => {
  await page.goto("docs/");
  await expect(page.locator("main")).toBeVisible();
  // The bundled fonts have no arrow, so its shape depends on the host's fonts.
  const sections = page.locator("main .card__title", { hasText: "→" });
  await expect(sections).toHaveCount(4);
  await sections.evaluateAll((titles) => titles.forEach((title) => {
    title.textContent = title.textContent.replace("→", "");
  }));
  await pinFooterYear(page);
  await expect(page).toHaveScreenshot("docs.png", {
    fullPage: true,
    animations: "disabled",
  });
});

test("dark surfaces keep selection readable and the header opaque", async ({ page }) => {
  await page.goto("docs/getting-started/");

  const resolvedChrome = () => page.locator(".prose p").first().evaluate((node) => {
    const selection = getComputedStyle(node, "::selection");
    const header = getComputedStyle(document.querySelector(".header"));
    return {
      selection: {
        background: selection.backgroundColor,
        color: selection.color,
      },
      header: header.backgroundColor,
    };
  });

  await page.evaluate(() => {
    document.documentElement.removeAttribute("data-surface");
    window.pwTheme.set("dark");
  });
  const deepDark = await resolvedChrome();
  expect(deepDark.selection).toEqual({
    background: "rgb(32, 53, 77)",
    color: "rgb(197, 218, 240)",
  });
  expect(contrast(deepDark.selection.color, deepDark.selection.background))
    .toBeGreaterThanOrEqual(4.5);
  expect(deepDark.header).toBe("rgb(19, 30, 43)");

  await page.evaluate(() => document.documentElement.dataset.surface = "navy");
  const navyDark = await resolvedChrome();
  expect(navyDark.selection).toEqual(deepDark.selection);
  expect(navyDark.header).toBe("rgb(26, 43, 62)");
});

test("explicit light resets every dark brand token", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("docs/getting-started/");
  await page.evaluate(() => window.pwTheme.set("light"));
  const tokens = await page.locator("html").evaluate((node) => {
    const style = getComputedStyle(node);
    return {
      header: style.getPropertyValue("--header-bg").trim(),
      logo: style.getPropertyValue("--logo-accent").trim(),
      menu: style.getPropertyValue("--elevated-2").trim(),
      shadow: style.getPropertyValue("--shadow-2").trim(),
    };
  });
  expect(tokens).toEqual({
    header: "#f8f9fb", logo: "#e05232", menu: "#ffffff",
    shadow: "0 4px 12px rgba(0,0,0,0.08)",
  });
  await expect(page.locator(".menu__panel").first())
    .toHaveCSS("background-color", "rgb(255, 255, 255)");
});

test("pinned CDN media, math and diagrams render", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));

  await page.goto("docs/features/diagrams/");
  await expect(page.locator('script[src*="mermaid@11.16.1/dist/mermaid.min.js"]'))
    .toHaveCount(1);
  await expect(page.locator(".mermaid svg")).toHaveCount(2);
  await expect(page.locator(".mermaid svg").first()).toBeVisible();
  await expect(page.locator(".mermaid svg .node")).not.toHaveCount(0);
  const diagramBox = await page.locator(".mermaid svg").first().evaluate((svg) => {
    const box = svg.getBoundingClientRect();
    const panel = svg.parentElement.getBoundingClientRect();
    return {
      width: box.width,
      height: box.height,
      availableWidth: panel.width - 42,
      leftInset: box.left - panel.left,
      rightInset: panel.right - box.right,
      viewBox: svg.getAttribute("viewBox"),
    };
  });
  expect(diagramBox.width).toBeGreaterThan(100);
  expect(diagramBox.height).toBeGreaterThan(40);
  expect(Math.abs(diagramBox.width - diagramBox.availableWidth)).toBeLessThan(2);
  expect(Math.abs(diagramBox.leftInset - diagramBox.rightInset)).toBeLessThan(2);
  expect(diagramBox.viewBox).not.toBe("-8 -8 16 16");
  await expect(page.locator(".chart--bar svg")).toBeVisible();
  await expect(page.locator(".chart--bar .chart__series rect")).toHaveCount(4);
  await expect(page.locator(".chart--line .chart__line")).toBeVisible();
  await expect(page.locator(".chart--line .chart__points circle")).toHaveCount(4);
  await expect(page.locator(".chart--dot .chart__points circle")).toHaveCount(4);
  await expect(page.locator('script[src*="d3@7.9.0/dist/d3.min.js"]'))
    .toHaveCount(1);
  await expect(page.locator(
    'script[src*="@observablehq/plot@0.6.17/dist/plot.umd.min.js"]',
  )).toHaveCount(1);
  await expect(page.locator(".plot__viewport > :is(svg, figure)")).toHaveCount(7);
  await expect(page.locator(
    ".plot[data-type='heatmap'] svg[aria-label='Requests by time slot']",
  )).toBeVisible();
  await expect(page.locator(".graphic--generated img")).toHaveCount(0);
  await expect(page.locator(".graphic--generated .graphic__media--inline > svg"))
    .toHaveCount(4);
  await expect(page.locator("[data-graphic-backend='d2'] svg text").first())
    .toBeVisible();
  await expect(page.locator(".toc a[href='#charts-from-csv']")).toBeVisible();
  await expect(page.locator('script[src*="jsxgraph@1.13.2"]')).toHaveCount(1);
  await expect(page.locator("[data-jsxgraph] svg")).toBeVisible();
  expect(await page.locator("[data-jsxgraph] svg circle, [data-jsxgraph] svg ellipse")
    .count()).toBeGreaterThan(4);
  await expect(page.locator(".highlight code").filter({ hasText: '"boundingBox"' }))
    .toBeVisible();
  await expect(page.locator('script[src*="wavedrom@3.6.2/wavedrom.min.js"]'))
    .toHaveCount(1);
  await expect(page.locator("[data-wavedrom] svg")).toBeVisible();
  await expect(page.locator(".highlight code").filter({ hasText: 'name: "clk"' }))
    .toBeVisible();
  await expect(page.locator('script[src*="smiles-drawer@2.4.1"]')).toHaveCount(1);
  await expect(page.locator("[data-smiles] svg")).toBeVisible();
  expect(await page.locator("[data-smiles] svg g").count()).toBeGreaterThan(1);
  await expect(page.locator(".highlight code.language-text").filter({
    hasText: "CC(=O)OC1=CC=CC=C1C(=O)O",
  })).toBeVisible();
  await expect(page.locator('script[src*="pseudocode@2.4.1"]')).toHaveCount(1);
  await expect(page.locator("[data-pseudocode] .ps-root")).toBeVisible();
  await expect(page.locator(".highlight code").filter({
    hasText: "\\begin{algorithm}",
  })).toBeVisible();
  const chartBox = await page.locator(".chart--bar svg").evaluate((svg) => {
    const box = svg.getBoundingClientRect();
    const panel = svg.parentElement.getBoundingClientRect();
    return { width: box.width, panelWidth: panel.width };
  });
  expect(chartBox.width).toBeGreaterThan(500);
  expect(chartBox.width).toBeLessThanOrEqual(chartBox.panelWidth);
  await page.evaluate(() => window.pwTheme.set("dark"));
  await expect(page.locator(".mermaid svg").first()).toBeVisible();
  await expect(page.locator(".chart--bar svg")).toBeVisible();

  await page.goto("docs/features/mathematics/");
  await expect(page.locator(".katex").first()).toBeVisible();

  await page.goto("docs/features/jupyter-notebooks/");
  await expect(page.locator(".notebook[data-notebook='theme-demo']")).toBeVisible();

  await page.goto("docs/guides/");
  await expect(page.locator(".terminal")).toContainText([
    "$ hugo --minify",
    "✓ Content validated",
    "✓ Search index generated",
    "⚠ Review two external links",
    "Build completed in 284 ms",
  ].join("\n"));

});

test("prose markers and adaptive technical panels follow colour mode", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("docs/maintenance/");
  await page.evaluate(() => window.pwTheme.set("light"));

  const listStyles = await page.locator("article.prose").evaluate((article) => {
    const ul = article.querySelector("ul");
    const ol = article.querySelector("ol");
    return {
      ul: getComputedStyle(ul).listStyleType,
      ol: getComputedStyle(ol).listStyleType,
    };
  });
  expect(listStyles).toEqual({ ul: "disc", ol: "decimal" });

  await page.goto("docs/features/file-trees/");
  const treeMarkers = await page.locator(".filetree").first().evaluate((tree) => ({
    list: getComputedStyle(tree.querySelector("ul")).listStyleType,
    marker: getComputedStyle(tree.querySelector("li"), "::marker").content,
  }));
  expect(treeMarkers.list).toBe("none");
  expect(["none", '""']).toContain(treeMarkers.marker);

  await page.goto("docs/guides/");
  const lightCode = await page.locator(".terminal").evaluate((node) =>
    getComputedStyle(node).backgroundColor,
  );
  expect(lightCode).toBe("rgb(244, 245, 247)");
  await page.evaluate(() => window.pwTheme.set("dark"));
  const darkCode = await page.locator(".terminal").evaluate((node) =>
    getComputedStyle(node).backgroundColor,
  );
  expect(darkCode).not.toBe(lightCode);

  await page.goto("docs/features/code-blocks/");
  const block = page.locator(".code").filter({ has: page.locator(".k") }).first();
  await block.locator(".chroma code.language-python").evaluate((code) => {
    const fixture = document.createElement("span");
    fixture.dataset.syntaxFixture = "";
    fixture.innerHTML = ["n", "o", "c1", "k", "kt", "nf", "s", "m", "nd", "err"]
      .map((role) => `<span class="${role}">${role}</span>`).join("");
    code.append(fixture);
  });
  const selectedText = await block.locator("[data-syntax-fixture] .k").evaluate((keyword) => {
    const range = document.createRange();
    range.selectNodeContents(keyword);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    return selection.toString();
  });
  expect(selectedText).toBe("k");
  const resolvedSyntax = async () => block.evaluate((node) => {
    const fixture = node.querySelector("[data-syntax-fixture]");
    const role = (name) => {
      const style = getComputedStyle(fixture.querySelector(`.${name}`));
      return { color: style.color, weight: style.fontWeight, style: style.fontStyle };
    };
    const panel = getComputedStyle(node);
    return {
      panel: { background: panel.backgroundColor, border: panel.borderColor },
      selection: (() => {
        const style = getComputedStyle(fixture.querySelector(".k"), "::selection");
        return { background: style.backgroundColor, color: style.color };
      })(),
      plain: role("n"), operator: role("o"), comment: role("c1"),
      keyword: role("k"), type: role("kt"), function: role("nf"),
      string: role("s"), number: role("m"), macro: role("nd"),
      invalid: role("err"),
    };
  });
  const faces = {
    plain: { weight: "400", style: "normal" },
    operator: { weight: "400", style: "normal" },
    comment: { weight: "400", style: "italic" },
    keyword: { weight: "700", style: "normal" },
    type: { weight: "600", style: "normal" },
    function: { weight: "500", style: "normal" },
    string: { weight: "400", style: "normal" },
    number: { weight: "400", style: "normal" },
    macro: { weight: "400", style: "italic" },
    invalid: { weight: "600", style: "normal" },
  };
  const expectSyntax = (actual, colors, panel, selection) => {
    expect(actual.panel).toEqual(panel);
    expect(actual.selection).toEqual(selection);
    expect(contrast(actual.selection.color, actual.selection.background))
      .toBeGreaterThanOrEqual(4.5);
    for (const [role, color] of Object.entries(colors)) {
      expect(actual[role]).toEqual({ color, ...faces[role] });
    }
  };

  await page.evaluate(() => window.pwTheme.set("light"));
  expectSyntax(await resolvedSyntax(), {
    plain: "rgb(15, 28, 46)", operator: "rgb(84, 105, 127)",
    comment: "rgb(94, 112, 130)", keyword: "rgb(194, 17, 127)",
    type: "rgb(8, 128, 78)", function: "rgb(22, 104, 216)",
    string: "rgb(201, 66, 8)", number: "rgb(148, 98, 10)",
    macro: "rgb(13, 125, 130)", invalid: "rgb(216, 20, 32)",
  }, { background: "rgb(244, 245, 247)", border: "rgb(205, 208, 213)" },
  { background: "rgb(218, 226, 236)", color: "rgb(20, 36, 56)" });

  const darkColors = {
    plain: "rgb(197, 218, 240)", operator: "rgb(151, 168, 184)",
    comment: "rgb(125, 144, 163)", keyword: "rgb(212, 145, 180)",
    type: "rgb(108, 192, 144)", function: "rgb(138, 172, 200)",
    string: "rgb(234, 117, 88)", number: "rgb(224, 169, 42)",
    macro: "rgb(116, 192, 201)", invalid: "rgb(229, 91, 91)",
  };
  const darkPanel = {
    background: "rgb(19, 30, 43)", border: "rgb(46, 75, 104)",
  };
  await page.evaluate(() => window.pwTheme.set("dark"));
  const darkSelection = {
    background: "rgb(32, 53, 77)", color: "rgb(197, 218, 240)",
  };
  expectSyntax(await resolvedSyntax(), darkColors, darkPanel, darkSelection);
  await page.evaluate(() => window.pwTheme.set("navy"));
  expectSyntax(await resolvedSyntax(), darkColors, darkPanel, darkSelection);

  const fontFaces = await page.evaluate(async () => {
    await Promise.all([
      document.fonts.load('italic 400 14px "IBM Plex Mono"'),
      document.fonts.load('normal 600 14px "IBM Plex Mono"'),
      document.fonts.load('normal 700 14px "IBM Plex Mono"'),
    ]);
    return {
      italic: document.fonts.check('italic 400 14px "IBM Plex Mono"'),
      semibold: document.fonts.check('normal 600 14px "IBM Plex Mono"'),
      bold: document.fonts.check('normal 700 14px "IBM Plex Mono"'),
    };
  });
  expect(fontFaces).toEqual({ italic: true, semibold: true, bold: true });
});

test("every documentation code panel follows all colour modes", async (
  { page }, testInfo,
) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  // It opens every documentation page, which takes long on a busy machine.
  test.setTimeout(120_000);
  await page.goto("docs/");
  const paths = await page
    .locator(".sidebar a[href*='/docs/']")
    .evaluateAll((links) => [...new Set(links.map((link) => link.href))]);
  expect(paths.length).toBeGreaterThan(10);

  const auditMode = async (mode, expectedToken) => {
    await page.evaluate((selected) => window.pwTheme.set(selected), mode);
    const result = await page.locator(".code").evaluateAll((panels, token) => {
      const probe = document.createElement("span");
      probe.style.backgroundColor = `var(${token})`;
      document.body.append(probe);
      const expected = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return panels.map((panel) => ({
        expected,
        panel: getComputedStyle(panel).backgroundColor,
        pre: getComputedStyle(panel.querySelector("pre")).backgroundColor,
      }));
    }, expectedToken);
    for (const block of result) {
      expect(block.panel).toBe(block.expected);
      expect(["rgba(0, 0, 0, 0)", block.panel]).toContain(block.pre);
    }
  };

  for (const path of paths) {
    await page.goto(path);
    if (await page.locator(".code").count() === 0) { continue; }
    await auditMode("light", "--code-panel-surface-light");
    await auditMode("navy", "--code-panel-surface");
    await auditMode("dark", "--code-panel-surface");
    await page.emulateMedia({ colorScheme: "dark" });
    await auditMode("system", "--code-panel-surface");
  }

  await page.emulateMedia({ colorScheme: "light" });
  await page.evaluate(() => window.pwTheme.set("system"));
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  for (const fixture of [
    ["docs/features/jupyter-notebooks/", ".notebook pre:not(.mermaid)",
      "--code-panel-surface"],
    ["docs/features/terminal-recordings/", ".cast", "--terminal-surface"],
  ]) {
    await page.goto(fixture[0]);
    await page.evaluate(() => window.pwTheme.set("system"));
    const colours = await page.locator(fixture[1]).first().evaluate((
      node, token,
    ) => {
      const probe = document.createElement("span");
      probe.style.backgroundColor = `var(${token})`;
      document.body.append(probe);
      const result = {
        actual: getComputedStyle(node).backgroundColor,
        expected: getComputedStyle(probe).backgroundColor,
      };
      probe.remove();
      return result;
    }, fixture[2]);
    expect(colours.actual).toBe(colours.expected);
  }
});

test("generated data, navigation and template contracts are valid", async ({ page, request }, testInfo) => {
  const response = await request.get("index.json");
  expect(response.ok()).toBeTruthy();
  const entries = await response.json();
  const headings = entries.flatMap((entry) => entry.headings);
  expect(headings.length).toBeGreaterThan(0);
  expect(headings.every((heading) => heading.id && heading.title)).toBeTruthy();

  await page.goto("./");
  const actions = await page.locator("[data-palette]").getAttribute("data-palette-actions");
  const parsedActions = JSON.parse(actions);
  expect(parsedActions.map(({ href }) => href)).not.toContain(
    "/brand-theme-hugo-vanilla/brand-theme-hugo-vanilla/docs/",
  );
  expect(parsedActions.map(({ label }) => label)).not.toContain("_Notebooks");
  await expect(page.locator(".header__nav")).not.toContainText("Tags");

  await page.goto("docs/getting-started/");
  await expect(page.locator(".code .highlight").first()).toBeVisible();

  await page.goto("docs/guides/template-authoring/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  if (testInfo.project.name.startsWith("desktop")) {
    const guidesGroup = page.locator(".sidebar details").filter({ hasText: "Guides" });
    await expect(guidesGroup.locator("summary")).toHaveText("Guides");
    await guidesGroup.locator("summary").click();
    await expect(guidesGroup.getByRole("link", { name: "Content authoring guide" })).toBeVisible();
    await expect(guidesGroup.getByRole("link", { name: "Template authoring guide" })).toBeVisible();
  }

  await page.goto("docs/guides/");
  await expect(
    page.locator("code.language-md").filter({ hasText: '```python {filename="report.py"' }),
  ).toBeVisible();
  await expect(
    page.locator("code.language-md").filter({ hasText: '```toml {filename="hugo.toml"' }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Code blocks feature guide" })).toBeVisible();

  await page.goto("docs/features/code-blocks/");
  await expect(page.getByRole("heading", { name: "Per-block options" })).toBeVisible();
  await expect(page.getByRole("cell", { name: "anchorlinenos=true" })).toBeVisible();

  await page.goto("docs/features/tokens/");
  await expect(page.getByRole("heading", { name: "Semantic tokens" })).toBeVisible();
  await expect(page.locator("[style*='background:var(--color-bg)']").first()).toBeVisible();

  await page.goto("docs/developer-guide/");
  await expect(page.getByRole("img", { name: "Rocket from Tabler Icons" })).toBeVisible();
});

test("sidebar, table of contents and all three colour modes keep their contracts", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("docs/guides/template-authoring/");

  const sidebarCurrent = page.locator('.sidebar a[aria-current="page"]');
  await expect(sidebarCurrent).toHaveCount(1);
  const currentHref = await sidebarCurrent.getAttribute("href");

  const tocLinks = page.locator('.toc a[href^="#"]');
  expect(await tocLinks.count()).toBeGreaterThan(2);
  await tocLinks.nth(1).click();
  await expect(tocLinks.nth(1)).toHaveAttribute("aria-current", "true");
  await expect(page.locator('.sidebar a[aria-current="page"]')).toHaveAttribute("href", currentHref);
  await expect(page.locator('.sidebar a[aria-current="true"]:not(.drawer__main a)')).toHaveCount(0);
  await expect(page.locator('[aria-current="false"]')).toHaveCount(0);

  const resolved = async () => page.locator("html").evaluate(() => {
    const css = getComputedStyle(document.documentElement);
    return {
      theme: document.documentElement.dataset.theme || "system",
      surface: document.documentElement.dataset.surface || "deep",
      page: css.getPropertyValue("--color-bg").trim(),
      raised: css.getPropertyValue("--color-surface").trim(),
      subtle: css.getPropertyValue("--surface-2").trim(),
      border: css.getPropertyValue("--color-border").trim(),
      strong: css.getPropertyValue("--border-strong").trim(),
      text: css.getPropertyValue("--color-text-primary").trim(),
    };
  });

  await page.evaluate(() => window.pwTheme.set("light"));
  expect(await resolved()).toEqual({
    theme: "light", surface: "navy", page: "#f8f9fb", raised: "#ffffff",
    subtle: "#f0f3f8", border: "#cdd0d5", strong: "#7490b2", text: "#142438",
  });

  await page.evaluate(() => window.pwTheme.set("dark"));
  expect(await resolved()).toEqual({
    theme: "dark", surface: "deep", page: "#0e1720", raised: "#131e2b",
    subtle: "#1a2b3e", border: "#263f5a", strong: "#627a92", text: "#c5daf0",
  });

  await page.evaluate(() => window.pwTheme.set("navy"));
  expect(await resolved()).toEqual({
    theme: "dark", surface: "navy", page: "#132440", raised: "#1a2b3e",
    subtle: "#20354d", border: "#2e4b68", strong: "#627a92", text: "#c5daf0",
  });
});

test("sidebar groups default closed and persist reader state", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("docs/guides/template-authoring/");
  const groups = page.locator(".sidebar details[data-sidebar-group]");
  expect(await groups.count()).toBeGreaterThan(2);
  await expect(page.locator(
    ".sidebar details[data-sidebar-group][open]",
  )).toHaveCount(0);

  // The state is stored in the asynchronous toggle event, so wait for it before
  // leaving the page.
  const expectStored = (keys) => expect.poll(() => page.evaluate(() => {
    const { sidebarStateKey } = document.querySelector(".sidebar").dataset;
    return JSON.parse(localStorage.getItem(sidebarStateKey));
  })).toEqual(keys);

  const toggle = page.locator("[data-sidebar-groups-toggle]");
  await expect(toggle).toHaveAttribute("aria-label", "Expand all");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-label", "Collapse all");
  expect(await groups.evaluateAll((items) => items.every((item) => item.open)))
    .toBeTruthy();

  const guides = groups.filter({ hasText: "Guides" });
  await guides.locator(":scope > summary").click();
  const before = await groups.evaluateAll((items) => items.map((item) => ({
    key: item.dataset.sidebarGroup,
    open: item.open,
  })));
  await expectStored(before.filter(({ open }) => open).map(({ key }) => key));
  await page.goto("docs/getting-started/");
  const after = await page
    .locator(".sidebar details[data-sidebar-group]")
    .evaluateAll((items) => items.map((item) => ({
      key: item.dataset.sidebarGroup,
      open: item.open,
    })));
  expect(after).toEqual(before);

  const restoredToggle = page.locator("[data-sidebar-groups-toggle]");
  await restoredToggle.click();
  await expect(restoredToggle).toHaveAttribute("aria-label", "Collapse all");
  await restoredToggle.click();
  expect(await page.locator(".sidebar details[open]").count()).toBe(0);
  await expectStored([]);
  await page.reload();
  expect(await page.locator(".sidebar details[open]").count()).toBe(0);
});

test("Examples use the showcase layouts without a Shortcodes section", async (
  { page },
) => {
  await page.goto("docs/");
  const labels = await page.locator(
    ".sidebar > a, .sidebar > details > summary",
  ).allTextContents();
  const examples = labels.findIndex((label) => label.includes("Examples"));
  expect(examples).toBeGreaterThanOrEqual(0);
  expect(labels.some((label) => label.includes("Shortcodes"))).toBeFalsy();

  await page.goto("docs/examples/");
  const cards = page.locator(".docs__main > .cards .card");
  await expect(cards).toHaveCount(8);
  const paths = await cards.evaluateAll((links) => links.map((link) => (
    new URL(link.href).pathname
  )));
  expect(paths).toEqual([
    "/brand-theme-hugo-vanilla/docs/examples/kitchen-sink/",
    "/brand-theme-hugo-vanilla/docs/examples/admin/",
    "/brand-theme-hugo-vanilla/docs/examples/dashboard/",
    "/brand-theme-hugo-vanilla/docs/examples/settings/",
    "/brand-theme-hugo-vanilla/docs/examples/pricing/",
    "/brand-theme-hugo-vanilla/docs/examples/run-state/",
    "/brand-theme-hugo-vanilla/docs/examples/article/",
    "/brand-theme-hugo-vanilla/docs/examples/changelog/",
  ]);

  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator("main.example-page")).toBeVisible();
    await expect(page.locator(".example-stage")).toBeVisible();
    await expect(page.locator(".docs, .sidebar, .toc")).toHaveCount(0);
    await expect(page.locator(".example-page__bar a")).toHaveAttribute(
      "href", "/brand-theme-hugo-vanilla/docs/examples/",
    );
  }

  for (const name of ["admin", "dashboard", "run-state"]) {
    await page.goto(`docs/examples/${name}/`);
    await expect(page.locator(".example-app__sidebar")).toBeVisible();
    await expect(page.locator(".example-app__navgroup [aria-current='page']"))
      .toHaveCount(1);
    const shell = await page.locator(".example-app").evaluate((node) => ({
      width: node.getBoundingClientRect().width,
      viewport: document.documentElement.clientWidth,
    }));
    expect(Math.abs(shell.width - shell.viewport)).toBeLessThan(2);
  }

  await page.goto("docs/examples/pricing/");
  await expect(page.locator(".example-app__sidebar")).toHaveCount(0);
});

test("Steps accept cards as structured content", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("docs/features/steps/");
  const choice = page.locator(".step", {
    hasText: "Choose a starting point",
  });
  await expect(choice.locator(".cards .card")).toHaveCount(2);
  await expect(choice.locator("pre")).toHaveCount(0);
});

test("Features renders image, recording and notebook examples", async (
  { page }, testInfo,
) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("docs/features/images/");
  await expect(page.locator(
    'figure img[src$="/img/sunrise-brand.svg"]',
  )).toBeVisible();
  await expect(page.locator(
    'figure img[src$="/img/documentation-desktop.png"]',
  )).toBeVisible();
  await page.goto("docs/features/data-driven-components/");
  const badgeGap = await page.locator(".prose > .badge + .code").evaluate(
    (code) => parseFloat(getComputedStyle(code).marginTop),
  );
  expect(badgeGap).toBeGreaterThanOrEqual(16);
  await expect(page.locator(".data-badges .badge")).toHaveCount(3);
  await expect(page.locator(".cards--stacked .card")).toHaveCount(2);
  await expect(page.locator(".tablewrap[aria-label='Theme releases'] tbody tr"))
    .toHaveCount(4);
  const enhancedTable = page.locator(".data-table--interactive");
  await expect(enhancedTable.locator("[data-table-controls]")).toBeVisible();
  await expect(enhancedTable.locator("tbody tr").first()).toContainText(
    "26 Aug 2026",
  );
  await expect(enhancedTable.locator("tbody tr").first()).toContainText(
    "2.6 MB",
  );
  await enhancedTable.locator("[data-table-search]").fill("v0.3.5");
  await expect(enhancedTable.locator("tbody tr:visible")).toHaveCount(1);
  await expect(enhancedTable.locator("[data-table-count]")).toHaveText(
    "1 of 4 rows",
  );
  await enhancedTable.locator("[data-table-clear]").click();
  await enhancedTable.locator('th[data-column="downloads"] [data-table-sort]')
    .click();
  await expect(enhancedTable.locator('tbody tr [data-column="downloads"]')
    .first()).toHaveAttribute("data-value", "0");
  await enhancedTable.locator('th[data-column="downloads"] [data-table-sort]')
    .click();
  await expect(enhancedTable.locator('tbody tr [data-column="downloads"]')
    .first()).toHaveAttribute("data-value", "18420");
  await enhancedTable.locator(
    '[data-table-filter="select"][data-column="status"] select',
  ).selectOption("archived");
  await expect(enhancedTable.locator("tbody tr:visible")).toHaveCount(2);
  await expect(enhancedTable.locator("tbody tr:visible"))
    .toHaveText([/Archived/, /Archived/]);
  await enhancedTable.locator("[data-table-clear]").click();
  await enhancedTable.locator(
    '[data-table-filter="range"][data-column="downloads"] [data-filter-min]',
  ).fill("10000");
  await expect(enhancedTable.locator("tbody tr:visible")).toHaveCount(2);
  await enhancedTable.locator("[data-table-clear]").click();
  await enhancedTable.locator(
    '[data-table-filter="date-range"][data-column="date"] [data-filter-min]',
  ).fill("2026-08-01");
  await expect(enhancedTable.locator("tbody tr:visible")).toHaveCount(3);
  await enhancedTable.locator("[data-table-clear]").click();
  await enhancedTable.locator(
    '[data-table-filter="boolean"][data-column="featured"] select',
  ).selectOption("false");
  await expect(enhancedTable.locator("tbody tr:visible")).toHaveCount(3);
  await enhancedTable.locator("[data-table-clear]").click();
  await enhancedTable.locator(
    '[data-table-filter="text"][data-column="version"] input',
  ).fill("0.3.4");
  await expect(enhancedTable.locator("tbody tr:visible")).toHaveCount(1);
  await enhancedTable.locator("[data-table-clear]").click();
  await expect(page.locator(".cards--stacked .card__link")).toHaveCount(2);
  const cardLinkAlignment = await page.locator(".cards--stacked .card").evaluateAll(
    (cards) => cards.every((card) => {
      const link = card.querySelector(".card__link");
      if (!link) return false;
      const style = getComputedStyle(link);
      return style.textAlign === "right" && parseFloat(style.marginLeft) > 0;
    }),
  );
  expect(cardLinkAlignment).toBe(true);
  await page.goto("docs/features/terminal-recordings/");
  await expect(page.locator(".cast[data-cast]")).toBeVisible();
  await expect(page.locator(".cast [data-cast-options]")).toHaveCount(1);
  await page.goto("docs/features/jupyter-notebooks/");
  await expect(page.locator(".notebook[data-notebook='theme-demo']"))
    .toBeVisible();
});

test("design-system component and token contracts are implemented", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("./");
  await page.evaluate(() => window.pwTheme.set("light"));

  const tokens = await page.locator("html").evaluate(() => {
    const css = getComputedStyle(document.documentElement);
    const value = (name) => css.getPropertyValue(name).trim();
    return {
      success: [value("--color-success"), value("--color-success-bg"),
        value("--color-success-fg")],
      warning: [value("--color-warning"), value("--color-warning-bg"),
        value("--color-warning-fg")],
      danger: [value("--color-danger"), value("--color-danger-bg"),
        value("--color-danger-fg")],
      info: [value("--color-info"), value("--color-info-bg"),
        value("--color-info-fg")],
      spacing: [1, 2, 3, 4, 5, 6, 7, 8, 9]
        .map((step) => value(`--space-${step}`)),
      radii: ["sm", "md", "lg", "xl", "full"]
        .map((step) => value(`--radius-${step}`)),
      type: [value("--type-display-size"), value("--type-h1-size"),
        value("--type-h2-size"), value("--type-h3-size"),
        value("--type-body-size"), value("--type-caption-size"),
        value("--type-overline-size"), value("--type-code-size")],
      layout: [value("--container-max"), value("--grid-gutter"),
        value("--touch-target"), value("--measure")],
      motion: [value("--duration-micro"), value("--duration-standard"),
        value("--duration-expand"), value("--duration-page")],
    };
  });
  expect(tokens).toEqual({
    success: ["#17945f", "#d1ebe0", "#17734c"],
    warning: ["#ef8b0b", "#fff1e0", "#b3520c"],
    danger: ["#d92d20", "#fce8e8", "#b3261e"],
    info: ["#2563c9", "#dae2ec", "#2f5fa8"],
    spacing: ["4px", "8px", "12px", "16px", "24px", "32px", "48px",
      "64px", "96px"],
    radii: ["3px", "6px", "9px", "13px", "9999px"],
    type: ["calc(48px * 1)", "calc(36px * 1)", "calc(28px * 1)",
      "calc(24px * 1)", "calc(16px * 1)", "calc(13px * 1)",
      "calc(12px * 1)", "calc(14px * 1)"],
    layout: ["1100px", "16px", "44px", "65ch"],
    motion: ["100ms", "200ms", "300ms", "400ms"],
  });

  const components = await page.locator("main").evaluate((main) => {
    const style = (selector) => getComputedStyle(main.querySelector(selector));
    const hero = style(".hero--landing");
    const card = style(".card");
    const button = style(".btn--primary");
    const icon = style(".card .ico svg");
    return {
      hero: { background: hero.backgroundColor, radius: hero.borderRadius },
      heroTitle: style(".hero--landing h1").color,
      card: { padding: card.padding, radius: card.borderRadius },
      button: { minHeight: button.minHeight, radius: button.borderRadius,
        family: button.fontFamily },
      icon: { width: icon.width, stroke: icon.strokeWidth },
    };
  });
  expect(components).toEqual({
    hero: { background: "rgb(248, 249, 251)", radius: "13px" },
    heroTitle: "rgb(20, 36, 56)",
    card: { padding: "16px 24px", radius: "9px" },
    button: { minHeight: "44px", radius: "6px",
      family: '"Plus Jakarta Sans", system-ui, sans-serif' },
    icon: { width: "24px", stroke: "1.5px" },
  });
  await expect(page.locator(".header__mark--light")).toBeVisible();
  await expect(page.locator(".header__mark--dark")).toBeHidden();

  await page.evaluate(() => window.pwTheme.set("dark"));
  await expect(page.locator(".header__mark--light")).toBeHidden();
  await expect(page.locator(".header__mark--dark")).toBeVisible();
  await expect(page.locator(".hero--landing")).toHaveCSS(
    "background-color", "rgb(19, 30, 43)",
  );
});

test("landing and wide documentation rails align", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.setViewportSize({ width: 1600, height: 900 });

  await page.goto("./");
  const heroX = await page.locator(".hero > :first-child").evaluate((node) =>
    node.getBoundingClientRect().x,
  );
  const contentX = await page.locator("main > .shell .prose > :first-child").evaluate((node) =>
    node.getBoundingClientRect().x,
  );
  expect(Math.abs(heroX - contentX)).toBeLessThanOrEqual(1);

  await page.goto("docs/getting-started/");
  const brandX = await page.locator(".header__brand").evaluate((node) =>
    node.getBoundingClientRect().x,
  );
  const sidebarX = await page.locator(".sidebar").evaluate((node) =>
    node.getBoundingClientRect().x,
  );
  expect(Math.abs(brandX - sidebarX)).toBeLessThanOrEqual(1);
});

test("documentation section guides expose heading navigation", async ({ page }, testInfo) => {
  await page.goto("docs/guides/");
  if (testInfo.project.name.startsWith("desktop")) {
    await expect(page.locator(".toc")).toBeVisible();
    await expect(page.locator('.toc a[href="#create-and-order-pages"]')).toBeVisible();
  } else {
    await expect(page.locator(".toc-mobile")).toBeVisible();
    await expect(page.locator('.toc-mobile a[href="#create-and-order-pages"]')).toBeAttached();
  }
});

test("strong focus is visibly distinct", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("docs/getting-started/");
  await page.getByLabel("Accessibility options").click();
  await page.getByRole("menuitemcheckbox", { name: "Strong focus" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-focus", "strong");
  // The brand's ring: midnight-9 in light, midnight-12 in dark, never the accent.
  for (const [mode, color] of [
    ["light", "rgb(29, 51, 82)"],
    ["dark", "rgb(197, 218, 240)"],
    ["navy", "rgb(197, 218, 240)"],
  ]) {
    await page.evaluate((value) => window.pwTheme.set(value), mode);
    for (const selector of [".searchbox input", ".sidebar__filter input", ".header__brand"]) {
      const target = page.locator(selector);
      await target.focus();
      await page.keyboard.press("Shift");
      expect(await target.evaluate((node) => {
        const computed = getComputedStyle(node);
        return {
          color: computed.outlineColor,
          style: computed.outlineStyle,
          width: computed.outlineWidth,
          offset: computed.outlineOffset,
        };
      }), `${mode} ${selector}`).toEqual({
        color, style: "solid", width: "2px", offset: "2px",
      });
    }
  }
  await page.evaluate(() => window.pwTheme.set("light"));

  await page.evaluate(() => window.pwTheme.setA11y("data-contrast", "high"));
  const decoration = await page.locator("article.prose a").first().evaluate((node) =>
    getComputedStyle(node).textDecorationLine,
  );
  expect(decoration).not.toContain("underline");
});

test("configuration hierarchy and generated feature overview stay complete", async ({ page }, testInfo) => {
  await page.goto("docs/configuration/");
  await expect(page.locator(".card__title")).toHaveText([
    "Site-wide configuration", "Page configuration (front matter)",
  ]);

  await page.goto("docs/features/");
  await expect(page.locator(".card__title")).toHaveText([
    "Accessibility", "Buttons and badges", "Callouts", "Cards", "Code blocks",
    "Collapsible details", "Data-driven components", "Diagrams and Charts",
    "Editing and feedback", "File trees",
    "Header and navigation", "Icons", "Images", "Internationalization",
    "Jupyter notebooks", "Links", "Mathematics", "Search", "Steps", "Tabs",
    "Tags", "Tailwind and design tokens", "Terminal output",
    "Terminal recordings", "Terminology", "Tokens and public API",
    "Typst Graphics and CeTZ", "Versioned documentation",
  ]);

  await page.goto("docs/features/tokens/");
  if (testInfo.project.name.startsWith("desktop")) {
    await expect(page.locator(".sidebar")).toBeVisible();
    await expect(page.locator('.toc a[href="#semantic-tokens"]')).toBeVisible();
  } else {
    await expect(page.locator(".sidebar")).toBeAttached();
    await expect(page.locator('.toc a[href="#semantic-tokens"]')).toBeAttached();
  }
});

test("German and French documentation are complete language sites", async ({ page }) => {
  for (const path of ["de/docs/features/", "fr/docs/features/"]) {
    await page.goto(path);
    await expect(page.locator("main h1")).toBeVisible();
    await expect(page.locator(".sidebar")).toContainText(/Konfiguration|Configuration/);
    await expect(page.locator("[data-palette]")).not.toHaveAttribute(
      "data-palette-actions",
      /_Notebooks|brand-theme-hugo-vanilla\/brand-theme-hugo-vanilla/,
    );
  }
});

test("release notes are ordered newest first in every language", async ({ page }) => {
  for (const path of ["changelog/", "de/changelog/", "fr/changelog/"]) {
    await page.goto(path);
    const releases = await page.locator(".example-changelog h2").allTextContents();
    expect(releases.slice(0, 8).map((title) => title.trim().slice(0, 6)))
      .toEqual([
        "v0.7.0", "v0.6.1", "v0.6.0", "v0.5.1", "v0.5.0", "v0.4.1", "v0.4.0",
        "v0.3.6",
      ]);
    await expect(page.locator(".timeline")).toBeVisible();
  }
});

test("mobile navigation opens and closes", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("mobile"));
  await page.goto("docs/getting-started/");
  const toggle = page.locator("[data-sidebar-toggle]");
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.locator(".sidebar[data-open='true']")).toBeVisible();
  await expect(page).toHaveScreenshot("mobile-navigation.png", {
    fullPage: false,
    animations: "disabled",
  });
});

test("accent tags meet AA contrast in every colour mode", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("docs/features/buttons-badges/");
  for (const mode of ["light", "dark", "navy"]) {
    await page.evaluate((value) => window.pwTheme.set(value), mode);
    const colors = await page.locator(".badge--accent").first().evaluate((node) => {
      const computed = getComputedStyle(node);
      return [computed.color, computed.backgroundColor];
    });
    expect(contrast(...colors), mode).toBeGreaterThanOrEqual(4.5);
  }
});

test("links, accent and status text use the brand's text colours", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("docs/examples/kitchen-sink/");
  const link = page.locator(".example-sink p > a:not([class])").first();
  const button = page.locator("a.btn--primary").first();
  const dark = {
    link: "rgb(147, 191, 228)", accent: "rgb(251, 163, 124)",
    success: "rgb(126, 200, 157)", warning: "rgb(238, 171, 87)",
    error: "rgb(251, 160, 160)", info: "rgb(147, 191, 228)",
  };
  for (const [mode, expected] of Object.entries({
    light: {
      link: "rgb(58, 90, 130)", accent: "rgb(192, 68, 36)",
      success: "rgb(23, 115, 76)", warning: "rgb(179, 82, 12)",
      error: "rgb(179, 38, 30)", info: "rgb(47, 95, 168)",
    },
    navy: dark,
    dark,
  })) {
    await page.evaluate((value) => window.pwTheme.set(value), mode);
    await page.mouse.move(0, 0);
    await expect(link, mode).toHaveCSS("color", expected.link);
    await link.hover();
    await expect(link, mode).toHaveCSS("color", expected.accent);
    for (const status of ["success", "warning", "error", "info"]) {
      await expect(page.locator(`.callout--${status}`).first(), `${mode} ${status}`)
        .toHaveCSS("color", expected[status]);
    }
    await button.hover();
    await expect(button, mode).toHaveCSS("color", "rgb(255, 255, 255)");
  }

  // High contrast has its own, stronger values.
  await page.evaluate(() => window.pwTheme.setA11y("data-contrast", "high"));
  await page.mouse.move(0, 0);
  await expect(link).toHaveCSS("color", "rgb(197, 218, 240)");
  await page.evaluate(() => window.pwTheme.setA11y("data-contrast", null));

  await page.goto("docs/getting-started/");
  for (const mode of ["navy", "dark"]) {
    await page.evaluate((value) => window.pwTheme.set(value), mode);
    await expect(page.locator('.sidebar a[aria-current="page"]'), mode)
      .toHaveCSS("color", dark.accent);
  }
});

test("main menu is reachable from the header at 390px on every page", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("mobile"));
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of [
    "./", "changelog/", "search/", "docs/getting-started/", "docs/examples/article/", "de/",
  ]) {
    await page.goto(path);
    const toggle = page.locator("[data-sidebar-toggle]");
    const menu = page.locator(".drawer__main");
    const expected = await page.locator(".header__nav a").evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")));
    expect(expected.length, path).toBeGreaterThan(1);
    await expect(menu, path).toHaveCount(1);
    await expect(menu, path).toBeHidden();

    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle, path).toHaveAttribute("aria-expanded", "true");
    await expect(menu, path).toBeVisible();
    await expect(menu.locator(".drawer__github"), path).toBeVisible();
    // The drawer never covers the button that closes it.
    expect(await page.evaluate(() => {
      const button = document.querySelector("[data-sidebar-toggle]");
      const box = button.getBoundingClientRect();
      return button.contains(document.elementFromPoint(
        box.x + box.width / 2, box.y + box.height / 2));
    }), path).toBe(true);
    const links = menu.locator("a:not(.drawer__github)");
    expect(await links.evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("href"))), path).toEqual(expected);
    for (const box of await links.evaluateAll((nodes) =>
      nodes.map((node) => node.getBoundingClientRect().height))) {
      expect(box, path).toBeGreaterThanOrEqual(44);
    }
    await page.keyboard.press("Tab");
    await page.keyboard.press("Escape");
    await expect(menu, path).toBeHidden();
    await expect(toggle, path).toHaveAttribute("aria-expanded", "false");
    await expect(toggle, path).toBeFocused();
    expect(await page.evaluate(() =>
      document.documentElement.scrollWidth <= window.innerWidth), path).toBe(true);
  }

  await page.goto("./");
  await page.locator("[data-sidebar-toggle]").tap();
  await page.locator(".drawer__main a").first().tap();
  await expect(page).toHaveURL(/\/docs\/$/);
});

test("page numbers and inline code wrap on narrow screens", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("mobile"));
  const overflow = () => page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth);
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("changelog/");
    // A longer list than the example site has.
    const rows = await page.locator(".pagination").evaluate((list) => {
      for (let number = 3; number < 9; number += 1) {
        const item = list.children[3].cloneNode(true);
        item.firstElementChild.textContent = number;
        list.insertBefore(item, list.children[list.children.length - 2]);
      }
      const boxes = [...list.querySelectorAll(".page-link")]
        .map((link) => link.getBoundingClientRect());
      return [...new Set(boxes.map((box) => box.top))]
        .map((top) => ({ top, bottom: boxes.find((box) => box.top === top).bottom }));
    });
    expect(rows.length, `${width}px`).toBeGreaterThan(1);
    for (let row = 1; row < rows.length; row += 1) {
      expect(rows[row].top, `${width}px`).toBeGreaterThan(rows[row - 1].bottom);
    }
    expect(await overflow(), `changelog at ${width}px`).toBe(0);

    await page.goto("docs/features/editing-feedback/");
    expect(await overflow(), `inline code at ${width}px`).toBe(0);

    // Tables scroll in their own box, so a short name in a cell stays in one line.
    await page.goto("docs/configuration/page-configuration/");
    expect(await page.locator("td > code").evaluateAll((nodes) => nodes
      .find((node) => node.textContent === "description").getClientRects().length),
    `table at ${width}px`).toBe(1);
  }
});

test("page titles and pagers fit narrow screens in every language", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("mobile"));
  await page.setViewportSize({ width: 320, height: 844 });
  for (const path of [
    "./", "de/", "fr/", "docs/examples/article/", "docs/features/internationalization/",
    "de/changelog/", "de/changelog/release-v0-3-5/",
    "de/docs/features/internationalization/", "de/docs/maintenance/",
    "fr/docs/features/jupyter-notebooks/",
  ]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth
      - document.documentElement.clientWidth), path).toBe(0);
  }
  // "Internationalization" stays in one piece.
  await page.goto("docs/features/internationalization/");
  expect(await page.locator("h1").evaluate((title) => {
    const range = document.createRange();
    range.selectNodeContents(title.firstChild);
    return range.getClientRects().length;
  })).toBe(1);
});

test("header controls fit narrow screens", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("mobile"));
  for (const width of [320, 360, 390, 500, 640, 768, 1000]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("./");
    for (const box of await page.locator(
      ".header > *:visible, .header__tools > *:visible, .header .ico:visible, .header__brand img:visible",
    ).evaluateAll((nodes) => nodes.map((node) => {
      const rect = node.getBoundingClientRect();
      return { left: rect.left, right: rect.right, width: rect.width };
    }))) {
      expect(box.width, `${width}px`).toBeGreaterThan(12);
      expect(box.left, `${width}px`).toBeGreaterThanOrEqual(0);
      expect(box.right, `${width}px`).toBeLessThanOrEqual(width);
    }
  }
});

test("the sidebar filter leaves the main menu in the drawer alone", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("mobile"));
  await page.goto("docs/getting-started/");
  await page.locator("[data-sidebar-toggle]").click();
  const filter = page.locator("[data-sidebar-filter]");
  await filter.fill("no such page");
  await expect(page.locator("[data-sidebar-empty]")).toBeVisible();
  await expect(page.locator(".drawer__main a").first()).toBeVisible();
  await filter.press("Escape");
  await expect(filter).toHaveValue("");
  await expect(page.locator(".sidebar")).toBeVisible();
});

test("wide screens keep the drawer menu out of the page", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  for (const path of ["./", "docs/getting-started/"]) {
    await page.goto(path);
    await expect(page.locator(".header__nav")).toBeVisible();
    await expect(page.locator(".drawer__main")).toBeHidden();
    await expect(page.locator("[data-sidebar-toggle]")).toBeHidden();
  }
});

test("neutral tags use the brand pair in every colour mode", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("docs/features/buttons-badges/");
  for (const [mode, surface, foreground, background] of [
    ["light", "navy", "rgb(29, 51, 82)", "rgb(218, 226, 236)"],
    ["navy", "navy", "rgb(197, 218, 240)", "rgb(32, 53, 77)"],
    ["dark", "deep", "rgb(197, 218, 240)", "rgb(26, 43, 62)"],
  ]) {
    await page.evaluate((value) => window.pwTheme.set(value), mode);
    await expect(page.locator("html")).toHaveAttribute("data-surface", surface);
    const badge = page.locator(".badge:not(.badge--accent)").first();
    await expect(badge).toHaveCSS("color", foreground);
    await expect(badge).toHaveCSS("background-color", background);
  }
});

test("control borders and chart series are visible in every colour mode", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  const inputs = [
    ".searchbox input", ".data-table__controls input", ".data-table__controls select",
  ];
  const appearances = {
    light: { border: "rgb(116, 144, 178)",
      series: ["rgb(29, 51, 82)", "rgb(224, 82, 50)", "rgb(84, 106, 130)"] },
    navy: { border: "rgb(98, 122, 146)",
      series: ["rgb(197, 218, 240)", "rgb(224, 82, 50)", "rgb(98, 122, 146)"] },
  };
  appearances.dark = appearances.navy;

  await page.goto("docs/features/data-driven-components/");
  for (const [mode, { border }] of Object.entries(appearances)) {
    await page.evaluate((value) => window.pwTheme.set(value), mode);
    for (const selector of inputs) {
      const control = page.locator(selector).first();
      await expect(control, `${mode} ${selector}`).toHaveCSS("border-top-color", border);
      const background = await control.evaluate((node) => getComputedStyle(node).backgroundColor);
      expect(contrast(border, background), `${mode} ${selector}`).toBeGreaterThanOrEqual(3);
    }
  }

  await page.goto("docs/features/diagrams/");
  await expect(page.locator(".plot__viewport > :is(svg, figure)")).toHaveCount(7);
  for (const [mode, { series }] of Object.entries(appearances)) {
    await page.evaluate((value) => window.pwTheme.set(value), mode);
    for (const bar of await page.locator(".chart--bar rect").all()) {
      await expect(bar, mode).toHaveCSS("fill", series[0]);
    }
    await expect(page.locator(".chart--line .chart__line"), mode).toHaveCSS("stroke", series[0]);
    const surface = await page.locator(".chart__viewport").first()
      .evaluate((node) => getComputedStyle(node).backgroundColor);
    for (const color of series) {
      expect(contrast(color, surface), `${mode} ${color}`).toBeGreaterThanOrEqual(3);
    }
    // The scale sorts the teams: Core, Data, Edge. The file has Core, Edge, Data.
    const dots = await page.locator(".plot[data-type='scatter'] g[aria-label='dot'] circle")
      .evaluateAll((nodes) => [...new Set(nodes.map((node) => getComputedStyle(node).fill))]);
    expect(dots, mode).toEqual([series[0], series[2], series[1]]);
  }
});

test("a heat map of numbers keeps its scale without a colour column or first value", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("docs/features/diagrams/");
  const cells = page.locator(".plot[data-type='heatmap'] g[aria-label='cell'] rect");
  const fills = () => cells.evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).fill));
  await expect(cells).toHaveCount(9);
  const original = await fills();
  expect(new Set(original).size).toBe(9);
  // The file has its lowest value in the first row and its highest in the fifth.
  for (const [mode, low, high] of [
    ["navy", "rgb(32, 53, 77)", "rgb(77, 112, 152)"],
    ["dark", "rgb(26, 43, 62)", "rgb(77, 112, 152)"],
    ["light", "rgb(226, 233, 242)", "rgb(116, 144, 178)"],
  ]) {
    await page.evaluate((value) => window.pwTheme.set(value), mode);
    const colors = await fills();
    expect([colors[0], colors[4]], mode).toEqual([low, high]);
  }

  const change = (name) => page.locator(".plot[data-type='heatmap']").evaluate((figure, step) => {
    if (step === "no column") figure.dataset.color = "";
    else {
      const source = figure.querySelector(".plot__data");
      const rows = JSON.parse(source.textContent);
      rows[0].value = "";
      source.textContent = JSON.stringify(rows);
    }
    document.dispatchEvent(new Event("pw:mode"));
  }, name);
  await change("no column");
  expect(await fills()).toEqual(original);
  await change("no first value");
  expect(new Set(await fills()).size).toBeGreaterThan(3);
});

test("a plot draws numbers, booleans and gaps from JSON", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("docs/features/diagrams/");
  const draw = (step) => page.locator(".plot[data-type='scatter']").evaluate((figure, name) => {
    const source = figure.querySelector(".plot__data");
    const rows = JSON.parse(source.textContent);
    source.textContent = JSON.stringify(name === "numbers"
      ? rows.map((row) => ({ ...row, latency: Number(row.latency), throughput: Number(row.throughput) }))
      : rows.map((row, index) => ({ ...row, latency: index ? row.latency : null, team: index > 1 })));
    document.dispatchEvent(new Event("pw:mode"));
    return [...figure.querySelectorAll("g[aria-label='dot'] circle")]
      .map((dot) => [dot.getAttribute("cx"), dot.getAttribute("cy")].map(Number));
  }, step);
  const dots = page.locator(".plot[data-type='scatter'] g[aria-label='dot'] circle");
  await expect(dots.first()).toBeVisible();
  const original = await dots.evaluateAll((nodes) => nodes
    .map((dot) => [dot.getAttribute("cx"), dot.getAttribute("cy")].map(Number)));
  // The file is CSV, so the same values are text there.
  expect(await draw("numbers")).toEqual(original);
  expect(await draw("gaps")).toHaveLength(original.length - 1);
  expect(errors).toEqual([]);
});

test("the default focus ring uses the brand ring", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("docs/getting-started/");
  for (const [mode, color] of [
    ["light", "rgb(29, 51, 82)"],
    ["navy", "rgb(197, 218, 240)"],
    ["dark", "rgb(197, 218, 240)"],
  ]) {
    await page.evaluate((value) => window.pwTheme.set(value), mode);
    const brand = page.locator(".header__brand");
    await brand.focus();
    await page.keyboard.press("Shift");
    await expect(brand).toHaveCSS("outline-width", "2px");
    await expect(brand).toHaveCSS("outline-style", "solid");
    await expect(brand).toHaveCSS("outline-color", color);
    await expect(brand).toHaveCSS("outline-offset", "2px");
  }
});

test("dark appearances work without JavaScript", async ({ browser }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  const context = await browser.newContext({
    baseURL: testInfo.project.use.baseURL,
    colorScheme: "dark",
    javaScriptEnabled: false,
  });
  const page = await context.newPage();
  await page.goto("docs/");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(19, 36, 64)");
  await context.close();
});

test("images and recordings resolve in every language", async ({ page, request }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  for (const language of ["", "de/", "fr/"]) {
    for (const path of ["", "docs/features/images/", "docs/features/terminal-recordings/"]) {
      await page.goto(`${language}${path}`);
      const sources = await page.evaluate(() => [
        ...[...document.querySelectorAll("main img")].map((image) => image.src),
        ...[...document.querySelectorAll("[data-cast-options]")].map((node) =>
          new URL(JSON.parse(node.textContent).src, location.href).href),
      ]);
      for (const source of new Set(sources)) {
        expect((await request.get(source)).status(), `${language}${path} ${source}`).toBe(200);
      }
    }
  }
});

test("the command palette opens on a page with a recording", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("desktop"));
  await page.goto("docs/features/terminal-recordings/");
  await expect(page.locator(".cast .ap-player")).toBeVisible();
  await expect(page.locator(".cast .ap-player"))
    .toHaveCSS("background-color", "rgb(244, 245, 247)");
  await page.keyboard.press("Control+k");
  await expect(page.locator(".palette")).toHaveAttribute("data-open", "true");
});

for (const mode of ["light", "navy", "dark"]) {
  test(`kitchen sink renders every component in ${mode} under the policy`, async ({ page }) => {
    const violations = [];
    page.on("console", (message) => {
      if (message.type() === "error") violations.push(message.text());
    });
    page.on("pageerror", (error) => violations.push(error.message));
    await page.addInitScript(() => document.addEventListener(
      "securitypolicyviolation",
      (event) => console.error(`${event.violatedDirective} ${event.blockedURI}`),
    ));
    await page.goto("docs/examples/kitchen-sink/");
    await page.evaluate((value) => window.pwTheme.set(value), mode);
    await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveCount(1);
    expect(await page.locator(".example-appearance").evaluateAll((nodes) =>
      nodes.map((node) => getComputedStyle(node).backgroundColor)))
      .toEqual(["rgb(248, 249, 251)", "rgb(19, 36, 64)", "rgb(14, 23, 32)"]);
    for (const selector of [
      ".btn", ".badge", ".callout", ".card", ".tabs", ".steps", "details",
      ".filetree", ".chroma", ".terminal", ".ap-player", ".data-table", ".chart",
      ".plot svg", ".mermaid svg", ".graphic svg", ".katex", ".molecule svg text",
      ".jxgbox svg", ".ps-algorithm",
    ]) {
      await expect(page.locator(`.example-sink ${selector}`).first(), selector).toBeVisible();
    }
    // The timing diagram has four signals; an error message has none.
    await expect(page.locator(".wavedrom svg g[id^='wavelane_draw']")).toHaveCount(4);
    expect(await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
    expect(violations).toEqual([]);
  });
}

test("markup in the search address is not rendered", async ({ page }) => {
  await page.goto(`search/?q=${encodeURIComponent("theme <img src=x id=injected>")}`);
  await expect(page.locator("[data-search-count]")).not.toBeEmpty();
  await expect(page.locator("[data-search-page] input")).toHaveValue(/<img/);
  await expect(page.locator("#injected")).toHaveCount(0);
});

test("a repeated search term does not multiply the results", async ({ page }) => {
  await page.goto(`search/?q=${"a%20".repeat(30)}mark`);
  await expect(page.locator("[data-search-count]")).not.toBeEmpty();
  const results = page.locator("[data-search-page] .results");
  await expect(results.locator("mark").first()).toBeVisible();
  expect((await results.innerHTML()).length).toBeLessThan(200_000);
  expect(await results.locator("a *").evaluateAll((nodes) =>
    nodes.filter((node) => !["DIV", "SPAN", "MARK"].includes(node.tagName)).length)).toBe(0);
});

test("a malformed fragment does not stop the page scripts", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("docs/features/diagrams/#%");
  await expect(page.locator("[data-back-to-top]")).toHaveAttribute("data-visible", /true|false/);
  await page.evaluate(() => { location.hash = "#%E0%A4%A"; });
  await page.waitForTimeout(100);
  expect(errors).toEqual([]);
});

test("invalid stored settings neither run code nor stop the page", async ({ page }) => {
  for (const [stored, contrast] of [
    ["null", null], ["5", null], ['{"a b<":"1"}', null],
    ['{"onclick":"1","data-search-index":"data:,x","data-contrast":"high"}', "high"],
  ]) {
    await page.goto("");
    await page.evaluate((value) => localStorage.setItem("pw:a11y", value), stored);
    await page.reload();
    expect(await page.evaluate(() => ({
      ready: Boolean(window.pwTheme),
      click: document.documentElement.getAttribute("onclick"),
      index: document.documentElement.dataset.searchIndex.endsWith("/index.json"),
      contrast: document.documentElement.getAttribute("data-contrast"),
    })), stored).toEqual({ ready: true, click: null, index: true, contrast });
  }
});

test("a faulty JSXGraph source does not stop the other graphics", async ({ page }) => {
  // Deferred scripts run after "interactive".
  await page.addInitScript(() => document.addEventListener("readystatechange", () => {
    if (document.readyState !== "interactive") return;
    document.querySelector("[data-jsxgraph] script").textContent = "{";
  }));
  await page.goto("docs/examples/kitchen-sink/");
  await expect(page.locator(".wavedrom svg").first()).toBeVisible();
});

// The policy of this site would block these cases and hide a fault.
test.describe("without a policy", () => {
  test.use({ bypassCSP: true });

  test("a colour column of a plot cannot contact another host", async ({ page }, testInfo) => {
    test.skip(!testInfo.project.name.startsWith("desktop"));
    const requests = [];
    page.on("request", (request) => requests.push(request.url()));
    await page.goto("docs/features/diagrams/");
    const plot = page.locator(".plot[data-type='scatter']");
    const draw = (colors) => plot.evaluate((figure, values) => {
      const source = figure.querySelector(".plot__data");
      source.textContent = JSON.stringify(JSON.parse(source.textContent)
        .map((row, index) => ({ ...row, team: values[index % values.length] })));
      figure.dataset.color = "team";
      document.dispatchEvent(new Event("pw:mode"));
      return [...figure.querySelectorAll("g[aria-label='dot'] circle")]
        .map((node) => node.getAttribute("fill"));
    }, colors);

    for (const value of [
      "url(https://plot.invalid/a.svg#a)", "var(--x, url(https://plot.invalid/b.svg#a))",
      "var(--x, u\\72l(https://plot.invalid/c.svg#a))",
      "color-mix(in srgb, red, URL(https://plot.invalid/d.svg#a))",
    ]) {
      const fills = await draw([value]);
      expect(fills.length, value).toBeGreaterThan(0);
      expect(fills.filter((fill) => !/^(#|rgb)/.test(fill)), value).toEqual([]);
    }
    // A heat map without a colour column uses "value".
    const cells = await page.locator(".plot[data-type='heatmap']").evaluate((figure) => {
      const source = figure.querySelector(".plot__data");
      source.textContent = JSON.stringify(JSON.parse(source.textContent)
        .map((row) => ({ ...row, value: "url(https://plot.invalid/e.svg#a)" })));
      figure.dataset.color = "";
      document.dispatchEvent(new Event("pw:mode"));
      return figure.querySelector("g[aria-label='cell']").outerHTML;
    });
    expect(cells).not.toContain("plot.invalid");
    // Plot also reads the properties of a GeoJSON feature.
    const feature = await plot.evaluate((figure) => {
      const source = figure.querySelector(".plot__data");
      const original = source.textContent;
      source.textContent = JSON.stringify(JSON.parse(original).map(({ team, ...row }) => ({
        ...row, type: "Feature",
        properties: { team: `url(https://plot.invalid/${team}.svg#a)` },
      })));
      figure.dataset.color = "team";
      document.dispatchEvent(new Event("pw:mode"));
      const drawn = figure.querySelector("g[aria-label='dot']").outerHTML;
      source.textContent = original;
      return drawn;
    });
    expect(feature).toContain("<circle");
    expect(feature).not.toContain("plot.invalid");
    // It would unpack a collection after the check of the colours.
    const collection = await plot.evaluate((figure) => {
      const source = figure.querySelector(".plot__data");
      const original = source.textContent;
      source.textContent = JSON.stringify({ type: "FeatureCollection", features: [{
        type: "Feature", geometry: null, properties: {
          latency: 1, throughput: 2, team: "url(https://plot.invalid/f.svg#a)" },
      }] });
      document.dispatchEvent(new Event("pw:mode"));
      const drawn = figure.querySelector(".plot__viewport").innerHTML;
      source.textContent = original;
      return drawn;
    });
    expect(collection).toContain("<svg");
    expect(collection).not.toContain("plot.invalid");
    // The check of a long text takes no noticeable time.
    const started = Date.now();
    await draw(["a".repeat(100_000)]);
    expect(Date.now() - started).toBeLessThan(2000);
    // Real colours still work as they are.
    expect(new Set(await draw(["red", "#00ff00", "var(--chart-1)"])))
      .toEqual(new Set(["red", "#00ff00", "var(--chart-1)"]));
    await page.waitForTimeout(200);
    expect(requests.filter((url) => url.includes("plot.invalid"))).toEqual([]);
  });

  test("WaveDrom ignores an element of a drawing with its id", async ({ page }) => {
    await page.addInitScript(() => document.addEventListener("readystatechange", () => {
      if (document.readyState !== "interactive") return;
      // An expression is no JSON5, so WaveDrom evaluates the text of the element.
      document.querySelector("[data-wavedrom] script").textContent =
        '{signal:[{name:"a",wave:"p".repeat(3)}]}';
      document.body.insertAdjacentHTML("afterbegin", `<svg>
        <text id="InputJSON_0">(window.injected = 1, {signal:[]})</text>
        <text id="WaveDrom_Display_1"></text></svg>`);
    }));
    await page.goto("docs/examples/kitchen-sink/");
    await expect(page.locator("[data-wavedrom] #WaveDrom_Display_2 svg g[id^='wavelane_draw']"))
      .toHaveCount(1);
    expect(await page.evaluate(() => window.injected)).toBeUndefined();
  });
});

test("a changed CDN file does not run", async ({ page }) => {
  await page.route("**/d3.min.js", (route) => route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    contentType: "text/javascript",
    body: "window.injected = 1; window.d3 = {};",
  }));
  await page.goto("docs/features/diagrams/");
  await expect(page.locator(".mermaid svg").first()).toBeVisible();
  expect(await page.evaluate(() => [window.injected, typeof window.d3]))
    .toEqual([undefined, "undefined"]);
});
