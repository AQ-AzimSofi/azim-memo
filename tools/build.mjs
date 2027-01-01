// Build and check lessons: node tools/build.mjs <subject> 1-2 [1-3 ...] | all   [--shot folder]
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdtempSync, mkdirSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { tmpdir } from "node:os";
import { runInNewContext } from "node:vm";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const katex = require("../engine/vendor/katex.min.js");
const [subject, ...args] = process.argv.slice(2);
const home = path.join(root, "subjects", subject ?? "");
if (!subject || !existsSync(path.join(home, "subject.js"))) {
  console.error(`Usage: node tools/build.mjs <subject> <ids | all>\nSubjects: ${readdirSync(path.join(root, "subjects")).join(", ")}`);
  process.exit(1);
}
const { TEX_MACROS } = require(path.join(home, "macros.js"));
const settings = { window: {} };
runInNewContext(readFileSync(path.join(home, "subject.js"), "utf-8"), settings);
const LESSON_PARTS = settings.window.SUBJECT.lessonParts ?? ['class="lead"', 'class="eq"', 'class="read"', 'class="derive"', "<figure", 'class="py"', 'class="ex"'];
const browser = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find(existsSync);

const decode = text => text.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

const checkMath = html => [...html.matchAll(/\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g)].flatMap(match => {
  const source = decode(match[1] ?? match[2]);
  try {
    katex.renderToString(source, { displayMode: match[1] !== undefined, macros: { ...TEX_MACROS }, strict: "ignore" });
    return [];
  } catch (error) { return [`math: ${source.trim().slice(0, 90)} -> ${error.message}`]; }
});

const tidy = text => text.trim().split(/\r?\n/).map(line => line.trimEnd()).join("\n");

const checkPython = html => [...html.matchAll(/<pre class="py">([\s\S]*?)<\/pre>(?:\s*<pre class="out">([\s\S]*?)<\/pre>)?/g)].flatMap(match => {
  const run = spawnSync("python", ["-"], { input: decode(match[1]), encoding: "utf-8", timeout: 60000, env: { ...process.env, PYTHONIOENCODING: "utf-8", MPLBACKEND: "Agg" } });
  if (run.status !== 0) return [`python failed: ${(run.stderr || "timeout").trim().split("\n").at(-1)}`];
  const printed = tidy(run.stdout), claimed = tidy(decode(match[2] ?? ""));
  return printed === claimed ? [] : [`python output differs.\n--- printed\n${printed}\n--- lesson says\n${claimed}`];
});

// Node runs TypeScript by removing the types. A Python version may stand between the code and the output that both must print.
const checkTypeScript = html => [...html.matchAll(/<pre class="ts">([\s\S]*?)<\/pre>(?:\s*<pre class="py">[\s\S]*?<\/pre>)?(?:\s*<pre class="out">([\s\S]*?)<\/pre>)?/g)].flatMap(match => {
  const run = spawnSync(process.execPath, ["--input-type=module-typescript", "-"], { input: decode(match[1]), encoding: "utf-8", timeout: 60000 });
  if (run.status !== 0) return [`typescript failed: ${(run.stderr || "timeout").trim().split("\n").find(line => /Error/.test(line)) ?? run.stderr}`];
  const printed = tidy(run.stdout), claimed = tidy(decode(match[2] ?? ""));
  return printed === claimed ? [] : [`typescript output differs.\n--- printed\n${printed}\n--- lesson says\n${claimed}`];
});

const checkBrowser = (id, shotFolder) => {
  const profile = mkdtempSync(path.join(tmpdir(), "qm-"));
  const url = `${pathToFileURL(path.join(home, "index.html"))}#${id}`;
  const common = ["--headless=new", "--disable-gpu", `--user-data-dir=${profile}`, "--window-size=1100,1400", "--virtual-time-budget=6000"];
  const run = spawnSync(browser, [...common, "--dump-dom", url], { encoding: "utf-8", maxBuffer: 1 << 28, timeout: 60000 });
  if (shotFolder) {
    const height = 22000;
    spawnSync(browser, [...common, `--window-size=1100,${height}`, `--screenshot=${path.join(shotFolder, id + ".png")}`, url], { timeout: 60000 });
  }
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 3 }); } catch { /* Chrome may still hold the folder; it is in the temp directory */ }
  const tag = (run.stdout || "").match(/<html[^>]*>/)?.[0] ?? "";
  const error = tag.match(/data-error="([^"]*)"/)?.[1];
  if (error) return [`browser: ${error}`];
  return tag.includes(`data-ready="${id}"`) ? [] : ["browser: lesson did not finish loading"];
};

// A translation file holds pairs of lines: "= English" and then the Japanese.
const readJapanese = id => {
  const file = path.join(home, `src/${id}.ja.txt`);
  if (!existsSync(file)) return null;
  return Object.fromEntries(readFileSync(file, "utf-8").trim().split(/\r?\n(?== )/).map(entry => entry.slice(2).split(/\r?\n/)));
};

const build = (id, shotFolder) => {
  const source = readFileSync(path.join(home, `src/${id}.html`), "utf-8");
  const japanese = readJapanese(id);
  const scripts = [...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => `{${match[1]}}`);
  const html = source.replace(/<script>[\s\S]*?<\/script>/g, "").trim();
  mkdirSync(path.join(home, "lessons"), { recursive: true });
  writeFileSync(path.join(home, `lessons/${id}.js`), `addLesson(${JSON.stringify(id)}, {\nhtml: ${JSON.stringify(html)},\n${japanese ? `ja: ${JSON.stringify(japanese)},\n` : ""}run(root, K) {\n${scripts.join("\n")}\n}});\n`);
  const isStory = /^[1-9]\d*-0$/.test(id);
  const required = isStory ? [] : LESSON_PARTS.filter(part => !html.includes(part)).map(part => `missing part: ${part}`);
  return [...required, ...checkMath(html), ...checkMath(Object.values(japanese ?? {}).join("\n")), ...checkPython(html), ...checkTypeScript(html), ...checkBrowser(id, shotFolder)];
};

// The headings of every page, so the contents list can link to them without loading the pages.
const writeSections = () => {
  const pages = readdirSync(path.join(home, "src")).filter(f => f.endsWith(".html")).map(f => f.slice(0, -5));
  const sections = Object.fromEntries(pages.map(id => {
    const japanese = readJapanese(id);
    const source = readFileSync(path.join(home, `src/${id}.html`), "utf-8").replace(/<script>[\s\S]*?<\/script>/g, "");
    return [id, [...source.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map(([, title]) => japanese?.[title.trim()] ? [title.trim(), japanese[title.trim()]] : [title.trim()])];
  }));
  writeFileSync(path.join(home, "sections.js"), `window.SECTIONS = ${JSON.stringify(sections, null, 1)};\n`);
};
writeSections();

const shotAt = args.indexOf("--shot");
const shotFolder = shotAt < 0 ? null : args[shotAt + 1];
const named = shotAt < 0 ? args : args.toSpliced(shotAt, 2);
const ids = named[0] === "all" ? readdirSync(path.join(home, "src")).filter(f => f.endsWith(".html")).map(f => f.slice(0, -5)) : named;
const failed = ids.filter(id => {
  const problems = build(id, shotFolder);
  console.log(problems.length ? `FAIL ${id}\n  ${problems.join("\n  ")}` : `ok   ${id}`);
  return problems.length;
});
process.exit(failed.length ? 1 : 0);
