window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true
  },
  // Chinese webfont metrics can change while fonts load. Keep math size stable.
  chtml: {
    matchFontHeight: false,
    scale: 1.1
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  }
};

// Pages use full navigation. MathJax performs its initial typeset automatically;
// a second document$ pass would clear tracking of already-rendered equations.
