/* Mermaid rendering in the brand colours. Loaded by partials/mermaid-loader.html,
   only on pages with a diagram. A file, so a site can forbid inline scripts. */
(async function () {
  const root = document.documentElement;

  /* Mermaid replaces each <pre> with an SVG, so the definition is gone after the
     first render. Stash it before initialising. */
  const blocks = document.querySelectorAll("pre.mermaid");
  blocks.forEach((el) => { el.dataset.src = el.textContent; });

  const dark = () => root.getAttribute("data-theme") === "dark"
    || (!root.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);

  /* Read the tokens rather than hard-coding hexes, and pass background
     explicitly — without it Mermaid paints its own dark surface, which showed as
     a black rectangle on a light page. */
  const token = (name, fallback) => {
    const v = getComputedStyle(root).getPropertyValue(name).trim();
    return v || fallback;
  };

  const init = () => {
    const d = dark();
    const surface = token("--color-surface", d ? "#1a2b3e" : "#ffffff");
    const text = token("--color-text-primary", d ? "#e6edf6" : "#142438");
    const border = token("--color-border", d ? "#2e4b68" : "#cdd0d5");
    const subtle = token("--midnight-2", d ? "#1a2b3e" : "#f0f3f8");
    const secondary = token("--color-text-secondary", "#546a82");
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
      darkMode: d,
      themeVariables: {
        fontFamily: token("--font-body", "sans-serif"),
        fontSize: "14px",
        background: surface,
        mainBkg: subtle,
        secondBkg: surface,
        primaryColor: subtle,
        primaryTextColor: text,
        primaryBorderColor: border,
        secondaryColor: surface,
        secondaryTextColor: text,
        secondaryBorderColor: border,
        tertiaryColor: surface,
        tertiaryTextColor: text,
        tertiaryBorderColor: border,
        lineColor: secondary,
        textColor: text,
        nodeTextColor: text,
        titleColor: text,
        edgeLabelBackground: surface,
        clusterBkg: surface,
        clusterBorder: border,
        noteBkgColor: subtle,
        noteTextColor: text,
        noteBorderColor: border
      }
    });
  };

  const render = async () => {
    blocks.forEach((el) => {
      el.removeAttribute("data-processed");
      el.textContent = el.dataset.src;
    });
    init();
    await mermaid.run({ nodes: blocks });
  };

  await render();
  document.addEventListener("pw:mode", render);
}());
