// Check a built story page: node tools/check.mjs <subject> 1-0 [--shot folder]
import { readFileSync, writeFileSync, unlinkSync, mkdtempSync, rmSync, mkdirSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { tmpdir } from "node:os";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [subject, id, , shotFolder] = process.argv.slice(2);
const home = path.join(root, "subjects", subject);
const browser = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const CELLS_PER_SHEET = 12;

const movementTest = () => addEventListener("load", () => setTimeout(() => {
  const html = document.documentElement, main = document.getElementById("main"), language = document.getElementById("lang");
  const places = () => [scrollY, html.scrollHeight, html.scrollWidth, ...[...document.querySelectorAll("main h1,main h2,main h3,main p,main figure,main svg,main button,main label,main input,main .eq,main summary,main li,#nav a,#memo,header *")].flatMap(element => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return [x, y, width, height].map(value => value.toFixed(2));
  })].join();
  const found = { switches: 0, steps: 0, answers: 0, reasons: 0, moved: [], cells: 0 };
  const check = where => {
    const before = places();
    language.click();
    const other = places();
    language.click();
    found.switches++;
    if (before !== other || before !== places()) found.moved.push(`language switch at ${where}`);
  };
  main.querySelectorAll(".panel").forEach(panel => {
    const isQuiz = /クイズです|Guess:|Quiz:/.test(panel.querySelector(".caption").textContent), answer = panel.nextElementSibling;
    if (isQuiz && answer?.matches(".panel:not(.covered)")) found.moved.push(`${panel.parentElement.id} shows the answer to step ${+panel.dataset.step + 1}`);
  });
  main.querySelectorAll("details").forEach(details => { details.open = true; });
  [0, 900, 2500, 5000, 8000].forEach(y => { scrollTo(0, y); check(`scroll ${y}`); });
  const pageHeight = html.scrollHeight;
  main.querySelectorAll(".story").forEach(figure => {
    figure.querySelectorAll(".cover>button").forEach((button, i) => {
      if (!button.parentElement.closest(".panel").matches(".covered.first")) return;
      button.click();
      found.answers++;
      check(`${figure.id} answer ${i + 1}`);
      if (html.scrollHeight !== pageHeight) found.moved.push(`page height at ${figure.id} answer ${i + 1}`);
    });
    if (figure.querySelector(".covered")) found.moved.push(`${figure.id} keeps an answer covered`);
    figure.querySelectorAll(".panel").forEach((panel, i) => {
      found.steps++;
      found.cells++;
      const ask = panel.querySelector(".ask");
      if (!ask) return;
      ask.click();
      found.cells += panel.querySelector(".reasons > svg") ? 2 : 0;
      found.reasons++;
      check(`${figure.id} step ${i + 1} reasons`);
      ask.click();
    });
  });
  main.querySelectorAll(".code .choice button").forEach(button => {
    const before = html.scrollHeight;
    button.click();
    check(`code in ${button.textContent}`);
    if (html.scrollHeight !== before) found.moved.push(`page height at code in ${button.textContent}`);
  });
  main.querySelectorAll("input[type=range]").forEach(input => [0, 0.25, 0.5, 0.75, 1].forEach(share => {
    input.value = +input.min + (input.max - input.min) * share;
    input.dispatchEvent(new Event("input"));
    check(`slider ${input.parentElement.textContent.slice(0, 20)}`);
  }));
  // Twice, so that a button is also pressed after the others have changed the picture.
  const isPlayer = button => button.closest(".story,.cover,.choice") || /Play|Pause/.test(button.textContent);
  [1, 2].forEach(() => [...main.querySelectorAll("figure button")].filter(button => !isPlayer(button) && !button.disabled).forEach(button => {
    button.click();
    check(`button ${button.textContent.slice(0, 20)}`);
  }));
  found.sidewaysScroll = html.scrollWidth > innerWidth;
  found.error = html.dataset.error || "";
  html.dataset.result = encodeURIComponent(JSON.stringify(found));
}, 1500));

const sheetPage = perSheet => {
  const sheet = +new URLSearchParams(location.search).get("sheet"), grid = document.getElementById("grid"), hidden = document.getElementById("hidden");
  const cells = [], overflow = [], unmarked = [];
  window.addLesson = (id, lesson) => {
    Lang.use(lesson.ja);
    hidden.innerHTML = lesson.html;
    const K = makeKit(hidden, () => {});
    K.story = (target, { steps, height = 280 }) => steps.forEach((step, i) => {
      const isMarked = ({ from, own, invented, plain } = {}) => Boolean(from?.length || own || invented || plain);
      if (SUBJECT.books && !isMarked(step)) unmarked.push(`${target} ${i + 1}: no from, own, invented or plain`);
      if (SUBJECT.books && step.why && !isMarked(step.whyOrigin)) unmarked.push(`${target} ${i + 1}: no whyOrigin`);
      cells.push([`${target} ${i + 1}`, step.say, step.draw, 1, height]);
      if (step.whyPicture) [0.5, 1].forEach(t => cells.push([`${target} ${i + 1} why ${t}`, "", step.whyPicture.draw, t, step.whyPicture.height]));
    });
    lesson.run(hidden, K);
    grid.innerHTML = cells.slice(sheet * perSheet, (sheet + 1) * perSheet).map(([name, say, draw, t, height]) => `<div style="border:1px solid gray"><small>${name}</small>${say && Lang.both(say)}<svg data-name="${name}" viewBox="0 0 640 ${height}" style="width:100%">${Lang.svg(draw(t))}</svg></div>`).join("");
    grid.querySelectorAll("svg").forEach(picture => picture.querySelectorAll("text").forEach(text => {
      const { x, y, width, height } = text.getBBox(), limit = picture.viewBox.baseVal;
      if (x < -1 || y < -3 || x + width > limit.width + 1 || y + height > limit.height + 5) overflow.push(`${picture.dataset.name}: ${text.textContent}`);
    }));
    document.documentElement.dataset.result = encodeURIComponent(JSON.stringify({ overflow, unmarked }));
  };
};

const pages = { movement: path.join(home, `_check-${id}.html`), sheet: path.join(home, `_sheet-${id}.html`) };
const shell = readFileSync(path.join(home, "index.html"), "utf-8");
writeFileSync(pages.movement, shell.replace("</body>", `<script>(${movementTest})()</script></body>`));
writeFileSync(pages.sheet, `<!DOCTYPE html><html><meta charset="utf-8"><link rel="stylesheet" href="../../engine/style.css"><body style="font-size:15px"><div id="grid" style="display:grid;grid-template-columns:repeat(3,480px);gap:10px;padding:10px"></div><div id="hidden" hidden></div><script src="../../engine/load.js" data-parts="kit"></script><script>(${sheetPage})(${CELLS_PER_SHEET})</script><script src="lessons/${id}.js"></script>`);

const chrome = (url, options) => new Promise(resolve => {
  const profile = mkdtempSync(path.join(tmpdir(), "qm-")), chunks = [];
  const child = spawn(browser, ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", `--user-data-dir=${profile}`, "--virtual-time-budget=9000", ...options, url]);
  child.stdout.on("data", chunk => chunks.push(chunk));
  child.on("close", () => {
    try { rmSync(profile, { recursive: true, force: true, maxRetries: 3 }); } catch { /* Chrome may still hold the temp folder */ }
    const result = Buffer.concat(chunks).toString().match(/data-result="([^"]*)"/)?.[1];
    resolve(result ? JSON.parse(decodeURIComponent(result)) : null);
  });
});

try {
  const movementUrl = `${pathToFileURL(pages.movement)}#${id}`, sheetUrl = pathToFileURL(pages.sheet);
  const widths = [1900, 1280, 820, 520, 360];
  const results = await Promise.all(widths.map(width => chrome(movementUrl, [`--window-size=${width},900`, "--dump-dom"])));
  results.forEach((result, i) => console.log(`width ${widths[i]}:`, result ? JSON.stringify({ ...result, moved: result.moved.slice(0, 8) }) : "NO RESULT, the page crashed"));
  const sheets = Array.from({ length: Math.ceil((results[0]?.cells ?? 0) / CELLS_PER_SHEET) }, (_, i) => i);
  const sheetResults = await Promise.all(sheets.map(i => chrome(`${sheetUrl}?sheet=${i}`, ["--window-size=1500,1500", "--dump-dom"])));
  const overflow = sheetResults.flatMap(result => result?.overflow ?? ["sheet crashed"]), unmarked = sheetResults[0]?.unmarked ?? [];
  if (unmarked.length) console.log("steps that do not say where they come from:", unmarked);
  console.log("text outside its picture:", overflow.length ? overflow : "none");
  if (shotFolder) {
    mkdirSync(shotFolder, { recursive: true });
    await Promise.all(sheets.map(i => chrome(`${sheetUrl}?sheet=${i}`, ["--window-size=1500,1500", `--screenshot=${path.join(path.resolve(shotFolder), `${id}-sheet${i}.png`)}`])));
    console.log(`${sheets.length} sheets saved in ${shotFolder}`);
  }
  const passed = results.every(result => result && !result.moved.length && !result.error && !result.sidewaysScroll) && !overflow.length && !unmarked.length;
  console.log(passed ? "PASS" : "FAIL");
  process.exitCode = passed ? 0 : 1;
} finally {
  Object.values(pages).forEach(file => unlinkSync(file));
}
