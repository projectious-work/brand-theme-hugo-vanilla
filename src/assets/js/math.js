/* Renders mathematics once KaTeX and its auto-render extension are loaded. All
   three scripts are deferred, so they run in document order. */
if (typeof renderMathInElement === "function") {
  renderMathInElement(document.body, JSON.parse(
    document.getElementById("katex-options").textContent,
  ));
}
