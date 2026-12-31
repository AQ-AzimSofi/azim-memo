(function (scope) {
  scope.TEX_MACROS = {
    "\\ket": "\\left|#1\\right\\rangle",
    "\\bra": "\\left\\langle#1\\right|",
    "\\braket": "\\left\\langle#1\\middle|#2\\right\\rangle",
    "\\mel": "\\left\\langle#1\\middle|#2\\middle|#3\\right\\rangle",
    "\\ketbra": "\\left|#1\\right\\rangle\\!\\left\\langle#2\\right|",
    "\\avg": "\\left\\langle#1\\right\\rangle",
    "\\comm": "\\left[#1,\\,#2\\right]",
    "\\dd": "\\mathrm{d}",
    "\\pd": "\\frac{\\partial #1}{\\partial #2}",
    "\\dv": "\\frac{\\mathrm{d} #1}{\\mathrm{d} #2}",
    "\\vb": "\\mathbf{#1}",
    "\\tr": "\\operatorname{tr}",
    "\\dc": "\\overset{\\text{DC}}{\\leftrightarrow}",
  };
})(typeof window === "undefined" ? module.exports : window);
