// Code shown in two programming languages. Both versions share one grid cell and only visibility changes, so switching never moves the page.
// <div class="code"><pre class="ts">...</pre><pre class="py">...</pre><pre class="out">...</pre></div>: the build runs both and compares them with the one output.
window.CodeBlocks = (() => {
  const NAMES = { ts: "TypeScript", py: "Python" }, KEY = "visual-learning-code", root = document.documentElement;
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const paint = () => document.querySelectorAll(".code .choice button").forEach(button => button.setAttribute("aria-pressed", button.dataset.code === root.dataset.code));
  const choose = code => {
    root.dataset.code = code;
    try { localStorage.setItem(KEY, code); } catch { /* storage may be blocked; the choice then lasts until reload */ }
    paint();
  };
  root.dataset.code = Object.hasOwn(NAMES, read() ?? "") ? read() : "ts";
  const open = main => {
    main.querySelectorAll(".code").forEach(block => {
      const programs = document.createElement("div");
      programs.className = "programs";
      programs.append(...block.querySelectorAll("pre.ts,pre.py"));
      block.prepend(programs);
      block.insertAdjacentHTML("afterbegin", `<div class="choice" role="group" aria-label="TypeScript / Python">${Object.entries(NAMES).map(([code, name]) => `<button type="button" data-code="${code}">${name}</button>`).join("")}</div>`);
      block.querySelectorAll(".choice button").forEach(button => { button.onclick = () => choose(button.dataset.code); });
    });
    paint();
  };
  return { open };
})();
