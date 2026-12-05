window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  }
};

// Material emits this event after a page is ready, including page navigation.
// Initial rendering is handled by MathJax itself if its CDN script loads later.
if (typeof document$ !== "undefined") {
  document$.subscribe(() => {
    const math = window.MathJax;
    if (!math.startup || !math.startup.promise) return;
    math.startup.promise = math.startup.promise
      .then(() => {
        math.typesetClear();
        math.texReset();
        return math.typesetPromise();
      })
      .catch((error) => console.error("MathJax rendering failed:", error));
  });
}
