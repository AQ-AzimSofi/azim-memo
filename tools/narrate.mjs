// Record the pages of a subject for the player: node tools/narrate.mjs <subject> <ids | all> [--check]
// Only texts without a recording are sent to Gemini. --check lists those texts and records nothing.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { runInNewContext } from "node:vm";
import { tmpdir } from "node:os";
import path from "node:path";
import { DEFAULT_VOICE, MAX_CLIP_CHARS, RATE, ffmpeg, recordClips } from "./voice.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const browser = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PAUSE_SECONDS = { heading: 0.8, quiz: 3, other: 0.5 };
// Below this, the recording probably skipped or repeated something.
const MIN_SCORE = 0.85;
// The speech model needs some context: it mishears a word that stands alone.
const MIN_JUDGED_CHARS = 10;
const ENCODERS = 8;

const { values: options, positionals: [subject, ...named] } = parseArgs({ allowPositionals: true, options: { check: { type: "boolean" } } });
const home = path.join(root, "subjects", subject ?? "");
if (!subject || named.length === 0 || !existsSync(path.join(home, "subject.js"))) {
  console.error("Usage: node tools/narrate.mjs <subject> <ids | all> [--check]");
  process.exit(1);
}
const folder = path.join(home, "narration");
const allIds = readdirSync(path.join(home, "src")).filter(file => file.endsWith(".html")).map(file => file.slice(0, -5));
const ids = named[0] === "all" ? allIds : named;

const collectTexts = () => {
  const collect = () => {
    const html = document.documentElement;
    if (!html.dataset.ready) { setTimeout(collect, 50); return; }
    const entries = Narration.entriesOf(document.getElementById("main")).map(({ text, spoken, isHeading }) => ({ text, spoken, isHeading: Boolean(isHeading) }));
    html.dataset.result = encodeURIComponent(JSON.stringify({ shown: html.dataset.ready, error: html.dataset.error ?? "", entries }));
  };
  addEventListener("load", collect);
};
const pageTexts = async id => {
  const page = path.join(home, `_narrate-${id}.html`), profile = mkdtempSync(path.join(tmpdir(), "narrate-")), chunks = [];
  writeFileSync(page, readFileSync(path.join(home, "index.html"), "utf-8").replace("</body>", `<script>(${collectTexts})()</script></body>`));
  const child = spawn(browser, ["--headless=new", "--disable-gpu", `--user-data-dir=${profile}`, "--virtual-time-budget=6000", "--dump-dom", `${pathToFileURL(page)}#${id}`]);
  child.stdout.on("data", chunk => chunks.push(chunk));
  await new Promise(resolve => child.on("close", resolve));
  unlinkSync(page);
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 3 }); } catch { /* Chrome may still hold the temp folder */ }
  const result = Buffer.concat(chunks).toString().match(/data-result="([^"]*)"/)?.[1];
  if (!result) throw new Error(`Page ${id} did not open. Build it first.`);
  const { shown, error, entries } = JSON.parse(decodeURIComponent(result));
  // A page that is broken or unknown would lose the recordings of the texts it does not show.
  if (shown !== id || error) throw new Error(`Page ${id} did not open correctly: ${error || "it is not in outline.js"}`);
  return entries;
};

const readManifest = id => {
  const file = path.join(folder, `${id}.js`), found = {};
  if (existsSync(file)) runInNewContext(readFileSync(file, "utf-8"), { addNarration: (_, clips) => Object.assign(found, clips) });
  return Object.fromEntries(Object.entries(found).filter(([, [recording]]) => existsSync(path.join(folder, recording))));
};

/** Neighbours are recorded together, so that the voice keeps its tone from one block to the next. */
const packsOf = entries => entries.reduce((packs, entry) => {
  const pack = packs.at(-1);
  const fits = pack && [...pack, entry].map(({ spoken }) => spoken).join("\n").length <= MAX_CLIP_CHARS;
  return fits ? [...packs.slice(0, -1), [...pack, entry]] : [...packs, [entry]];
}, []);

/** Each answer is kept beside its recording, so a stopped run continues. A change in align.py starts afresh. */
const alignPacks = jobs => {
  const script = path.join(root, "tools", "align.py");
  const version = createHash("sha256").update(readFileSync(script, "utf-8")).digest("hex").slice(0, 8);
  const wanted = jobs.map(job => ({ ...job, result: `${job.file}.${version}.json` }));
  const waiting = wanted.filter(({ result }) => !existsSync(result));
  if (waiting.length) {
    const work = mkdtempSync(path.join(tmpdir(), "align-")), list = path.join(work, "jobs.json");
    writeFileSync(list, JSON.stringify(waiting));
    const { status } = spawnSync("uv", ["run", script, list], { stdio: "inherit", env: { ...process.env, PYTHONUTF8: "1" } });
    rmSync(work, { recursive: true });
    if (status !== 0) throw new Error("tools/align.py failed. Run the same command again to continue.");
  }
  return wanted.map(({ result }) => JSON.parse(readFileSync(result, "utf-8")));
};

const encode = (file, sound) => new Promise((resolve, reject) => {
  const child = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "s16le", "-ar", String(RATE), "-ac", "1", "-i", "-", "-b:a", "48k", file], { stdio: ["pipe", "inherit", "inherit"] });
  child.on("error", reject);
  child.on("close", status => status === 0 ? resolve() : reject(new Error(`ffmpeg failed for ${file}`)));
  child.stdin.end(sound);
});
const pauseAfter = ({ text, isHeading }) => isHeading ? PAUSE_SECONDS.heading : /クイズです/.test(text) ? PAUSE_SECONDS.quiz : PAUSE_SECONDS.other;
const bytesAt = seconds => Math.round(seconds * RATE) * 2;

const record = async entries => {
  const packs = packsOf(entries);
  console.log(`Recording ${entries.length} texts, ${entries.map(({ text }) => text).join("").length} characters, in ${packs.length} clips.`);
  const clips = await recordClips(packs.map(pack => pack.map(({ spoken }) => spoken).join("\n")));
  const results = alignPacks(clips.map(({ file }, i) => ({ file, rate: RATE, texts: packs[i].map(({ text }) => text) })));
  const cuts = results.flatMap(({ score, heard, unsure, cues }, i) => {
    unsure.forEach(text_i => console.log(`check by ear: ${packs[i][text_i].text.slice(0, 60)}`));
    const isJudged = clips[i].text.length >= MIN_JUDGED_CHARS;
    if (score < MIN_SCORE && !isJudged) console.log(`check by ear: ${clips[i].text} (heard as ${heard})`);
    if (score < MIN_SCORE && isJudged) {
      console.log(`Recording ${clips[i].file} does not match its text (${score}).\n  text:  ${clips[i].text.replaceAll("\n", " / ")}\n  heard: ${heard}`);
      return [];
    }
    const sound = ffmpeg(["-f", "s16le", "-ar", String(RATE), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-18:TP=-2", "-f", "s16le", "-ar", String(RATE), "-"], readFileSync(clips[i].file));
    return packs[i].map((entry, j) => {
      const { start, end, marks } = cues[j];
      const file = `${createHash("sha256").update([DEFAULT_VOICE, clips[i].key, entry.text].join("\n")).digest("hex").slice(0, 16)}.mp3`;
      return { text: entry.text, file, marks, sound: Buffer.concat([sound.subarray(bytesAt(start), bytesAt(end)), Buffer.alloc(bytesAt(pauseAfter(entry)))]) };
    });
  });
  for (let begin = 0; begin < cuts.length; begin += ENCODERS) {
    await Promise.all(cuts.slice(begin, begin + ENCODERS).map(({ file, sound }) => encode(path.join(folder, file), sound)));
  }
  return Object.fromEntries(cuts.map(({ text, file, marks }) => [text, [file, marks]]));
};

const pages = await Promise.all(ids.map(async id => ({ id, entries: await pageTexts(id) })));
const recorded = Object.assign({}, ...allIds.map(readManifest));
const missing = pages.map(({ id, entries }) => ({ id, entries: [...new Map(entries.filter(({ text }) => !recorded[text]).map(entry => [entry.text, entry])).values()] })).filter(({ entries }) => entries.length);
if (options.check) {
  missing.forEach(({ id, entries }) => console.log(`${id}: ${entries.length} texts without a recording\n  ${entries.map(({ text }) => text).join("\n  ")}`));
  console.log(missing.length ? "FAIL" : `ok, ${pages.length} pages have all their recordings`);
  process.exit(missing.length ? 1 : 0);
}

mkdirSync(folder, { recursive: true });
const firstPage = new Map(missing.toReversed().flatMap(({ id, entries }) => entries.map(({ text }) => [text, id])));
const wanted = missing.flatMap(({ id, entries }) => entries.filter(({ text }) => firstPage.get(text) === id));
const clips = { ...recorded, ...(wanted.length ? await record(wanted) : {}) };
pages.forEach(({ id, entries }) => {
  const own = entries.filter(({ text }) => clips[text]).map(({ text }) => [text, clips[text]]);
  const rows = [...new Map(own)].map(([text, clip]) => `${JSON.stringify(text)}: ${JSON.stringify(clip)}`);
  writeFileSync(path.join(folder, `${id}.js`), `addNarration(${JSON.stringify(id)}, {\n${rows.join(",\n")}\n});\n`);
});
const used = new Set(allIds.flatMap(id => Object.values(readManifest(id)).map(([file]) => file)));
readdirSync(folder).filter(file => file.endsWith(".mp3") && !used.has(file)).forEach(file => unlinkSync(path.join(folder, file)));
const silent = wanted.filter(({ text }) => !clips[text]);
console.log(silent.length ? `${silent.length} texts have no recording. Delete the clips named above from audio/.clips and run again.` : `${pages.length} pages done, ${used.size} recordings in use`);
process.exitCode = silent.length ? 1 : 0;
