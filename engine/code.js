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
  // A block in Python only gets the same frame, with a name instead of the choice.
  const frameSingle = program => {
    const block = document.createElement("div"), output = program.nextElementSibling;
    block.className = "code";
    program.before(block);
    block.append(program, ...(output?.matches("pre.out") ? [output] : []));
  };
  const open = main => {
    main.querySelectorAll("pre.py").forEach(program => { if (!program.closest(".code")) frameSingle(program); });
    main.querySelectorAll(".code").forEach(block => {
      const versions = [...block.querySelectorAll("pre.ts,pre.py")], programs = document.createElement("div");
      versions.forEach(version => { version.innerHTML = Highlight.highlight(version.textContent.trimEnd(), version.className); });
      programs.className = "programs";
      programs.append(...versions);
      block.prepend(programs);
      const tabs = versions.length > 1 ? versions.map(({ className }) => `<button type="button" data-code="${className}">${NAMES[className]}</button>`) : [`<span>${NAMES[versions[0].className]}</span>`];
      block.insertAdjacentHTML("afterbegin", `<div class="choice" role="group" aria-label="${versions.map(({ className }) => NAMES[className]).join(" / ")}">${tabs.join("")}</div>`);
      block.querySelectorAll(".choice button").forEach(button => { button.onclick = () => choose(button.dataset.code); });
    });
    paint();
  };
  return { open };
})();
