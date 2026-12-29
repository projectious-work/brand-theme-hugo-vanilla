(() => {
  function sourceText(element) {
    const source = element.textContent;
    try {
      const decoded = JSON.parse(source);
      return typeof decoded === "string" ? decoded : source;
    } catch {
      return source;
    }
  }

  // WaveDrom.eva() evaluates its source as code, which a Content Security
  // Policy forbids. Rewrite JSON5 as JSON instead: drop comments and trailing
  // commas, and put keys and single-quoted strings in double quotes.
  function parseJSON5(source) {
    const token = /"(?:\\[^]|[^"\\])*"|'(?:\\[^]|[^'\\])*'|\/\/.*|\/\*[^]*?\*\/|,(?=(?:\s|\/\/.*|\/\*[^]*?\*\/)*[}\]])|[A-Za-z_$][\w$]*(?=\s*:)/g;
    return JSON.parse(source.replace(token, (match) => {
      if (match[0] === '"') return match;
      if (match[0] === "'") {
        const body = match.slice(1, -1).replace(/\\[^]|"/g, (part) =>
          part === "\\'" ? "'" : part === '"' ? '\\"' : part);
        return `"${body}"`;
      }
      return match[0] === "/" || match[0] === "," ? "" : `"${match}"`;
    }));
  }

  function waveSource(source) {
    try {
      return parseJSON5(source.textContent);
    } catch {
      // Other JavaScript, for example an expression, still needs WaveDrom. A
      // source from another host may only be data.
      if (source.closest("[data-remote]")) {
        return { signal: [{ name: "Error: the source is not WaveJSON" }] };
      }
      return WaveDrom.eva(source.id);
    }
  }

  // JSXGraph writes texts and names as HTML. A space after "<" keeps
  // comparisons in formulas and leaves no tag.
  function withoutTags(value) {
    if (typeof value === "string") return value.replace(/<(?=[a-z/!?])/gi, "< ");
    if (Array.isArray(value)) return value.map(withoutTags);
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value)
        .map(([key, item]) => [key, withoutTags(item)]));
    }
    return value;
  }

  function renderJSXGraph(figure) {
    const host = figure.querySelector(".jxgbox");
    const config = withoutTags(JSON.parse(sourceText(
      figure.querySelector(".domain-graphic__source"),
    )));
    const board = JXG.JSXGraph.initBoard(host.id, {
      boundingbox: config.boundingBox || [-5, 5, 5, -5],
      axis: config.axis ?? true,
      showCopyright: false,
      showNavigation: config.navigation ?? false,
      ...(config.board || {}),
    });
    const elements = new Map();
    (config.elements || []).forEach((definition) => {
      const parents = (definition.parents || []).map((parent) =>
        typeof parent === "string" && elements.has(parent)
          ? elements.get(parent) : parent);
      const element = board.create(
        definition.type,
        parents,
        definition.attributes || {},
      );
      if (definition.id) elements.set(definition.id, element);
    });
  }

  function isDark() {
    const mode = document.documentElement.dataset.theme;
    return mode ? mode === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function renderSmiles(figure) {
    const svg = figure.querySelector("svg");
    svg.replaceChildren();
    const width = Math.max(320, figure.clientWidth || 640);
    svg.setAttribute("width", width);
    svg.setAttribute("height", figure.dataset.height || "320");
    SmilesDrawer.parse(figure.dataset.smiles, (tree) => {
      const drawer = new SmilesDrawer.SvgDrawer({ width, height: 320 });
      drawer.draw(tree, svg, isDark() ? "dark" : "light", false);
    }, (error) => {
      figure.dataset.renderError = error.message;
      console.error("SMILES rendering failed", error);
    });
  }

  document.querySelectorAll("[data-jsxgraph]").forEach(renderJSXGraph);
  // WaveDrom.ProcessAll scans every DOM element and assumes any `type`
  // property is a string. Inline SVG elements can expose SVGAnimatedString
  // values instead, so render only the theme-owned WaveDrom sources.
  if (window.WaveDrom) {
    document.querySelectorAll('[data-wavedrom] script[type="WaveDrom"]')
      .forEach((source, index) => {
        source.textContent = sourceText(source);
        source.id = `InputJSON_${index}`;
        const display = document.createElement("div");
        display.id = `WaveDrom_Display_${index}`;
        source.before(display);
        WaveDrom.RenderWaveForm(
          index,
          waveSource(source),
          "WaveDrom_Display_",
          false,
        );
      });
  }
  const molecules = document.querySelectorAll("[data-smiles]");
  molecules.forEach(renderSmiles);
  document.addEventListener("pw:mode", () => molecules.forEach(renderSmiles));
  document.querySelectorAll("[data-pseudocode]").forEach((figure) => {
    const source = figure.querySelector(".domain-graphic__source");
    source.textContent = sourceText(source);
    pseudocode.renderElement(source, {
      lineNumber: true,
    });
  });
})();
