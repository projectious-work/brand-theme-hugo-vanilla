/* Observable Plot rendering. Loaded by partials/plot-loader.html, only on pages
   with a plot. A file, not inline code, so a site can forbid inline scripts. */
(function () {
  const figures = document.querySelectorAll("[data-plot]");
  const token = (name, fallback) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim()
      || fallback;

  function marks(figure, data, single) {
    const type = figure.dataset.type;
    const x = figure.dataset.x;
    const y = figure.dataset.y;
    const color = figure.dataset.color;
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
      Plot.cell(data, { x, y, fill: color || "value", inset: 1, tip }),
    ];
    return [Plot.boxY(data, { x, y, fill, tip })];
  }

  function render(figure) {
    const viewport = figure.querySelector(".plot__viewport");
    const raw = JSON.parse(figure.querySelector(".plot__data").textContent);
    const data = raw.map ? raw.map(d3.autoType) : raw;
    const series = [
      token("--chart-1", "#1d3352"),
      token("--chart-2", "#e05232"),
      token("--chart-3", "#546a82"),
    ];
    const text = token("--color-text-primary", "#142438");
    // Numbers get a scale between two colours, groups get the chart series.
    // A heat map without a colour column uses "value", as in marks().
    const column = figure.dataset.color
      || (figure.dataset.type === "heatmap" ? "value" : "");
    const sample = data.map((row) => row[column]).find((value) => value != null);
    const range = typeof sample === "number" || sample instanceof Date
      ? [token("--color-accent-solid", "#cc4528"), token("--color-border", "#cdd0d5")]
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
