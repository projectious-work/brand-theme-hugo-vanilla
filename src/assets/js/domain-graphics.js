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

  // Texts in WaveJSON can be elements with any attribute. Keep what WaveDrom draws
  // itself: no other element, event handler, or address outside the drawing.
  const waveElements = new Set(["svg", "g", "defs", "style", "path", "rect", "line",
    "text", "tspan", "use", "title"]);
  function cleanWave(svg) {
    if (svg.localName !== "svg") return new Text("Error: the source is not WaveJSON");
    [svg, ...svg.querySelectorAll("*")].forEach((element) => {
      if (element.namespaceURI !== "http://www.w3.org/2000/svg"
        || !waveElements.has(element.localName)
        || (element.localName === "style" && element.parentNode !== svg)) {
        element.remove();
        return;
      }
      [...element.attributes].forEach((attribute) => {
        const value = attribute.value.trim();
        if (/^on/i.test(attribute.localName)
          || (/^(href|src)$/i.test(attribute.localName) && !value.startsWith("#"))
          || /url\((?!\s*["']?#)|\\/i.test(value)) {
          element.removeAttributeNode(attribute);
        }
      });
    });
    return svg;
  }

  // JSXGraph writes texts and names as HTML. A space after "<" keeps
  // comparisons in formulas and leaves no tag. Its formulas can reach the
  // constructor of a function, and with it run any code, so a source from
  // another host has no index access and none of these names.
  const codeNames = /^(constructor|prototype|__proto__)$/;
  function safeConstruction(value, remote) {
    if (typeof value === "string") {
      const text = value.replace(/<(?=[a-z/!?])/gi, "< ");
      return remote ? text.replaceAll("[", "\uff3b")
        .replace(/constructor|prototype|__proto__/g, "_") : text;
    }
    if (Array.isArray(value)) return value.map((item) => safeConstruction(item, remote));
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value)
        .filter(([key]) => !codeNames.test(key))
        .map(([key, item]) => [key, safeConstruction(item, remote)]));
    }
    return value;
  }

  function renderJSXGraph(figure) {
    const host = figure.querySelector(".jxgbox");
    const config = safeConstruction(JSON.parse(sourceText(
      figure.querySelector(".domain-graphic__source"),
    )), "remote" in figure.dataset);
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

  document.querySelectorAll("[data-jsxgraph]").forEach((figure) => {
    // A faulty source must not stop the other graphics of the page.
    try {
      renderJSXGraph(figure);
    } catch (error) {
      console.error("JSXGraph rendering failed", error);
    }
  });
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
        if (source.closest("[data-remote]")) {
          // WaveDrom inserts its drawing with this method. Clean it before it is
          // part of the page, where images load and animations start.
          display.insertBefore = (svg) => display.appendChild(cleanWave(svg));
        }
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
