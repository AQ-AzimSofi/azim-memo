// Read a text aloud into an mp3: node tools/speak.mjs <file.txt | file.md> [out.mp3] | --text "..." [out.mp3]   [--voice Sulafat] [--dry-run]
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const API = "https://generativelanguage.googleapis.com";
const MODEL = "gemini-3.8-flash-lite-tts";
const RATE = 24000;
const PAUSE_SECONDS = 0.7;
// Longer clips start to skip or repeat sentences.
const MAX_CLIP_CHARS = 300;
// Single calls answer at once but cost double and stop after some tens a day, so longer texts go through the Batch API.
const MAX_SINGLE_CALLS = 8;
const BATCH_CLIPS = 45;
const BATCH_POLL_MS = 15000;

const plainText = source => source
  .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
  .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
  .replace(/^[ \t]*(#+|>|[-*])[ \t]+/gm, "")
  .replace(/^[ \t]*\[\d+\][ \t]*/gm, "")
  .replace(/\*\*|`/g, "");

/** Joins pieces into groups of at most MAX_CLIP_CHARS. A longer piece stays alone. */
const packed = (pieces, separator) => pieces.reduce((groups, piece) => {
  const joined = [groups.at(-1), piece].filter(Boolean).join(separator);
  return groups.length > 0 && joined.length <= MAX_CLIP_CHARS ? [...groups.slice(0, -1), joined] : [...groups, piece];
}, []);
const sentencesOf = paragraph => paragraph.match(/[\s\S]*?(?:[。！？][」』）]*|[.!?](?=\s|$)|$)/g).filter(sentence => sentence.trim());
const clipsOf = text => packed(text.split(/\r?\n\s*\r?\n/).map(paragraph => paragraph.trim()).filter(Boolean).flatMap(paragraph =>
  paragraph.length > MAX_CLIP_CHARS ? packed(sentencesOf(paragraph), "") : [paragraph]), "\n");

const ffmpeg = (args, input) => {
  const { status, stdout, stderr, error } = spawnSync("ffmpeg", ["-y", "-loglevel", "error", ...args], { input, maxBuffer: 1 << 30 });
  if (status !== 0) throw new Error(`ffmpeg failed: ${error ?? stderr}`);
  return stdout;
};

const call = async (url, options = {}) => {
  const response = await fetch(url, { ...options, headers: { "x-goog-api-key": process.env.GEMINI_API_KEY_PAID, "Content-Type": "application/json", ...options.headers } });
  if (!response.ok) throw new Error(`Gemini answered ${response.status}: ${(await response.text()).slice(0, 400)}`);
  return response;
};
const post = (url, body, headers) => call(url, { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body), headers });

const requestFor = (text, voice) => ({
  contents: [{ role: "user", parts: [{ text }] }],
  generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } },
});

const saveClip = (file, answer) => {
  const data = answer?.candidates?.[0]?.content?.parts?.find(part => part.inlineData)?.inlineData.data;
  if (!data) throw new Error(`No audio came back: ${JSON.stringify(answer).slice(0, 300)}`);
  const audio = Buffer.from(data, "base64");
  const format = audio.subarray(0, 4).toString() === "RIFF" ? [] : ["-f", "s16le", "-ar", String(RATE), "-ac", "1"];
  writeFileSync(`${file}.part`, ffmpeg([...format, "-i", "-", "-f", "s16le", "-ar", String(RATE), "-ac", "1", "-"], audio));
  renameSync(`${file}.part`, file);
};

const startBatch = async (clips, voice) => {
  const lines = clips.map(({ key, text }) => JSON.stringify({ key, request: requestFor(text, voice) })).join("\n") + "\n";
  const start = await post(`${API}/upload/v1beta/files`, { file: { display_name: "speak" } }, {
    "X-Goog-Upload-Protocol": "resumable", "X-Goog-Upload-Command": "start",
    "X-Goog-Upload-Header-Content-Length": String(Buffer.byteLength(lines)), "X-Goog-Upload-Header-Content-Type": "application/jsonl",
  });
  const uploaded = await (await post(start.headers.get("x-goog-upload-url"), lines, { "X-Goog-Upload-Offset": "0", "X-Goog-Upload-Command": "upload, finalize" })).json();
  const batch = await post(`${API}/v1beta/models/${MODEL}:batchGenerateContent`, { batch: { display_name: "speak", input_config: { file_name: uploaded.file.name } } });
  return (await batch.json()).name;
};

const finishedBatch = async name => {
  while (true) {
    const status = await (await call(`${API}/v1beta/${name}`)).json();
    const state = status.metadata?.state ?? "";
    if (state.endsWith("SUCCEEDED")) return status.response?.responsesFile ?? status.metadata.output.responsesFile;
    if (/(FAILED|CANCELLED|EXPIRED)$/.test(state)) return null;
    await sleep(BATCH_POLL_MS);
  }
};

const speakInBatch = async (clips, voice) => {
  // The job's name is kept until its clips are saved, so a stopped run picks it up again instead of paying twice.
  const jobFile = path.join(path.dirname(clips[0].file), `${createHash("sha256").update(clips.map(clip => clip.key).join()).digest("hex").slice(0, 16)}.job`);
  if (!existsSync(jobFile)) writeFileSync(jobFile, await startBatch(clips, voice));
  console.log(`Waiting for ${clips.length} clips, usually 2 to 5 minutes. Stopping is safe: the same command continues.`);
  const results = await finishedBatch(readFileSync(jobFile, "utf-8"));
  if (results) {
    const rows = (await (await call(`${API}/download/v1beta/${results}:download?alt=media`)).text()).trim().split("\n").map(line => JSON.parse(line));
    rows.forEach(({ key, response, error }) => {
      try { saveClip(clips.find(clip => clip.key === key).file, response ?? error); }
      catch (failure) { console.error(failure.message); }
    });
  }
  rmSync(jobFile);
};

const { values: options, positionals } = parseArgs({ allowPositionals: true, options: { text: { type: "string" }, voice: { type: "string", default: "Sulafat" }, "dry-run": { type: "boolean" } } });
const source = options.text === undefined ? positionals[0] : undefined;
if (options.text === undefined && !source) {
  console.error('Usage: node tools/speak.mjs <file.txt | file.md> [out.mp3]\n       node tools/speak.mjs --text "..." [out.mp3]\nOptions: --voice Sulafat, --dry-run');
  process.exit(1);
}
const output = path.resolve((source ? positionals[1] : positionals[0]) ?? path.join(root, "audio", `${source ? path.parse(source).name : "speech"}.mp3`));
const texts = clipsOf(plainText(options.text ?? readFileSync(source, "utf-8")));
if (texts.length === 0) throw new Error("There is no text to read.");
console.log(`${texts.join("").length} characters in ${texts.length} clips`);
if (options["dry-run"]) {
  console.log(texts.join("\n---\n"));
  process.exit(0);
}

const envFile = path.join(root, ".env");
if (existsSync(envFile)) process.loadEnvFile(envFile);
if (!process.env.GEMINI_API_KEY_PAID) throw new Error("GEMINI_API_KEY_PAID is not set. Copy .env.example to .env and fill it in.");

const cache = path.join(root, "audio", ".clips");
mkdirSync(cache, { recursive: true });
const clips = texts.map(text => {
  const key = createHash("sha256").update([MODEL, options.voice, text].join("\n")).digest("hex").slice(0, 24);
  return { key, text, file: path.join(cache, `${key}.pcm`) };
});
const isMissing = clip => !existsSync(clip.file);
const missing = [...new Map(clips.filter(isMissing).map(clip => [clip.key, clip])).values()];
if (missing.length <= MAX_SINGLE_CALLS) {
  await Promise.all(missing.map(async ({ file, text }) => saveClip(file, await (await post(`${API}/v1beta/models/${MODEL}:generateContent`, requestFor(text, options.voice))).json())));
} else {
  for (let begin = 0; begin < missing.length; begin += BATCH_CLIPS) await speakInBatch(missing.slice(begin, begin + BATCH_CLIPS), options.voice);
}
const failed = clips.filter(isMissing);
if (failed.length > 0) throw new Error(`${failed.length} clips have no audio. Run the same command again to retry only those. First: ${failed[0].text.slice(0, 60)}`);

const pause = Buffer.alloc(Math.round(RATE * PAUSE_SECONDS) * 2);
mkdirSync(path.dirname(output), { recursive: true });
ffmpeg(["-f", "s16le", "-ar", String(RATE), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-18:TP=-2", "-ar", String(RATE), "-b:a", "64k", output], Buffer.concat(clips.flatMap(({ file }) => [readFileSync(file), pause])));
console.log(output);
