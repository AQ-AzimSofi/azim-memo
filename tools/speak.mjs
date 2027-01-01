// Read a text aloud into an mp3: node tools/speak.mjs <file.txt | file.md> [out.mp3] | --text "..." [out.mp3]   [--voice Sulafat] [--dry-run]
import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import path from "node:path";
import { DEFAULT_VOICE, MAX_CLIP_CHARS, RATE, ffmpeg, packed, recordClips } from "./voice.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAUSE_SECONDS = 0.7;

const plainText = source => source
  .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
  .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
  .replace(/^[ \t]*(#+|>|[-*])[ \t]+/gm, "")
  .replace(/^[ \t]*\[\d+\][ \t]*/gm, "")
  .replace(/\*\*|`/g, "");

const sentencesOf = paragraph => paragraph.match(/[\s\S]*?(?:[。！？][」』）]*|[.!?](?=\s|$)|$)/g).filter(sentence => sentence.trim());
const clipsOf = text => packed(text.split(/\r?\n\s*\r?\n/).map(paragraph => paragraph.trim()).filter(Boolean).flatMap(paragraph =>
  paragraph.length > MAX_CLIP_CHARS ? packed(sentencesOf(paragraph), "") : [paragraph]), "\n");

const { values: options, positionals } = parseArgs({ allowPositionals: true, options: { text: { type: "string" }, voice: { type: "string", default: DEFAULT_VOICE }, "dry-run": { type: "boolean" } } });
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

const clips = await recordClips(texts, options.voice);
const pause = Buffer.alloc(Math.round(RATE * PAUSE_SECONDS) * 2);
mkdirSync(path.dirname(output), { recursive: true });
ffmpeg(["-f", "s16le", "-ar", String(RATE), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-18:TP=-2", "-ar", String(RATE), "-b:a", "64k", output], Buffer.concat(clips.flatMap(({ file }) => [readFileSync(file), pause])));
console.log(output);
