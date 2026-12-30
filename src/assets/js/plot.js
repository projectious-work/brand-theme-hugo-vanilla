/* Observable Plot rendering. Loaded by partials/plot-loader.html, only on pages
   with a plot. A file, not inline code, so a site can forbid inline scripts. */
(function () {
  const figures = document.querySelectorAll("[data-plot]");
  const token = (name, fallback) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim()
      || fallback;

  // Plot takes a column of colours as it is, also "url(...)", which would make
  // the browser contact the address. Values are safe if they call only functions
  // that name a colour; a backslash could hide another one. A long text is not a
  // colour and would take the check much time.
  const COLOR_FUNCTIONS = new Set(["var", "rgb", "rgba", "hsl", "hsla", "hwb",
    "lab", "lch", "oklab", "oklch", "color", "color-mix"]);
  const isHarmless = (value) => typeof value !== "string"
    || value.length <= 200 && !value.includes("\\")
    && [...value.matchAll(/([\w-]*)\s*\(/g)]
      .every(([, name]) => COLOR_FUNCTIONS.has(name.toLowerCase()));

  // A heat map without a colour column uses "value".
  const colorColumn = ({ dataset }) => dataset.color
    || (dataset.type === "heatmap" ? "value" : "");

  // Plot reads more than the column itself, for example the properties of a GeoJSON
  // feature. Its own function gives the values that it will draw.
  const colors = (figure, data) => {
    const column = colorColumn(figure);
    return column ? [...Plot.valueof(data, column)] : [];
  };

  // CSV has only text, JSON also numbers, booleans and null. d3.autoType finds the
  // type of text and fails on everything else, so that stays as it is.
  function typed(row) {
    for (const key in row) {
      if (typeof row[key] === "string") [row[key]] = d3.autoType([row[key]]);
    }
    return row;
  }

  function marks(figure, data, single) {
    const type = figure.dataset.type;
    const x = figure.dataset.x;
    const y = figure.dataset.y;
    // Other values are names of groups, which the scale turns into colours.
    const column = colorColumn(figure);
    const color = column && !colors(figure, data).every(isHarmless)
      ? { value: column, scale: "color" } : column;
    const fill = color || single;
    const tip = true;
    if (type === "bar") return [Plot.barY(data, { x, y, fill, tip })];
    if (type === "line") return [
      Plot.lineY(data, { x, y, stroke: fill, strokeWidth: 3, tip }),
      Plot.dot(data, { x, y, fill, r: 4, tip }),
    ];
    if (type === "area") return [
      Plot.areaY(data, { x, y, fill, fillOpacity: 0.22, tip }),
      Plot.lineY(data, { x, y, stroke: fill, strokeWidth: 2 }),
    ];
    if (type === "scatter") return [
      Plot.dot(data, { x, y, fill, stroke: "currentColor", r: 5, tip }),
    ];
    if (type === "histogram") return [
      Plot.rectY(data, Plot.binX({ y: "count" }, { x, fill, tip })),
      Plot.ruleY([0]),
    ];
    if (type === "heatmap") return [
      Plot.cell(data, { x, y, fill: color, inset: 1,
        stroke: token("--slate-4", "#dadce0"), tip }),
    ];
    return [Plot.boxY(data, { x, y, fill, tip })];
  }

  function render(figure) {
    const viewport = figure.querySelector(".plot__viewport");
    const raw = JSON.parse(figure.querySelector(".plot__data").textContent);
    // Plot would unpack an object, for example a GeoJSON collection, after the check
    // of the colours. Only a list of rows is drawn.
    const data = Array.isArray(raw) ? raw.map(typed) : [];
    const series = [
      token("--chart-1", "#1d3352"),
      token("--chart-2", "#e05232"),
      token("--chart-3", "#546a82"),
    ];
    const text = token("--color-text-primary", "#142438");
    // Numbers get the brand's scale of one family, from low to high; groups get
    // the chart series.
    const sample = colors(figure, data).find((value) => value != null);
    const range = typeof sample === "number" || sample instanceof Date
      ? [token("--midnight-3", "#e2e9f2"), token("--midnight-8", "#7490b2")]
      : series;
    const chart = Plot.plot({
      width: Math.max(520, viewport.clientWidth || 720),
      height: 380,
      marginLeft: 58,
      marginBottom: 52,
      grid: true,
      style: { background: "transparent", color: text },
      ariaLabel: figure.dataset.title || "Interactive chart",
      x: { label: figure.dataset.xLabel || figure.dataset.x || null },
      y: { label: figure.dataset.yLabel || figure.dataset.y || null },
      color: { legend: Boolean(figure.dataset.color), range },
      marks: marks(figure, data, series[0]),
    });
    viewport.replaceChildren(chart);
  }

  figures.forEach(render);
  let timer;
  addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => figures.forEach(render), 120);
  });
  document.addEventListener("pw:mode", () => figures.forEach(render));
}());
