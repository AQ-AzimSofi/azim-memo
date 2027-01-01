// Compare every saved quotation and link with the research notes, which are not in this repository:
// node subjects/ai-driven-development/tools/check_sources.mjs <notes.md> [research notes file or folder ...]
// A quotation must match a "> " block of the first file, or a block of the research notes marked as verified against the raw page.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import path from "node:path";

const home = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [notesFile, ...researchPaths] = process.argv.slice(2);
if (!notesFile) throw new Error("Give the path of the notes file.");
const settings = { window: {} };
runInNewContext(readFileSync(path.join(home, "subject.js"), "utf-8"), settings);
const { sources, sourceKinds } = settings.window.SUBJECT;

const notes = readFileSync(notesFile, "utf-8");
// A quotation is a block of "> " lines: the words, then who and where, then what to reread it for.
const blocks = notes.split(/\r?\n(?!>)/).map(block => block.split(/\r?\n/).filter(line => line.startsWith(">")).map(line => line.slice(1).trim())).filter(lines => lines.length);
const linkIn = line => line.match(/https?:\/\/\S+/)?.[0];
// "Same source" has no link of its own: it takes the one of the block before.
const quotes = blocks.reduce((found, [words, by, ...rest]) => [...found, { words, url: linkIn(by) ?? found.at(-1)?.url, reread: rest.find(line => line.startsWith("Reread for: "))?.slice("Reread for: ".length) }], []);

const researchFiles = researchPaths.flatMap(each => statSync(each).isDirectory() ? readdirSync(each).filter(name => name.endsWith(".md")).map(name => path.join(each, name)) : [each]);
const researchText = researchFiles.map(file => readFileSync(file, "utf-8"));
const verified = researchText.flatMap(text => text.split(/\n(?=### |## |- \*\*)/)).filter(block => /verified against raw page/i.test(block));
const everyLink = new Set([notes, ...researchText].join("\n").match(/https?:\/\/[^\s)\]]+/g).map(link => link.replace(/[.,]$/, "")));
const isVerified = (quote, url) => verified.some(block => block.includes(`"${quote}"`) && block.includes(url));

const saved = Object.entries(sources);
const wrong = saved.flatMap(([id, { quote, url, reread, kind }]) => [
  ...(sourceKinds[kind] ? [] : [`${id}: unknown kind ${kind}`]),
  ...(quote && !quotes.some(each => each.words === quote && each.url === url && each.reread === reread[0]) && !isVerified(quote, url) ? [`${id}: quotation and link match no block of the notes`] : []),
  ...(!quote && !everyLink.has(url) ? [`${id}: link is not in the notes`] : []),
]);
const missing = quotes.filter(({ words }) => !saved.some(([, { quote }]) => quote === words)).map(({ words }) => `not saved: ${words}`);

const pages = readdirSync(path.join(home, "src")).filter(name => name.endsWith(".html")).map(name => readFileSync(path.join(home, "src", name), "utf-8"));
const library = readFileSync(path.join(home, "src/8-0.html"), "utf-8");
const listed = [...library.matchAll(/data-ids="([^"]*)"/g)].flatMap(([, ids]) => ids.split(" "));
const unlisted = saved.filter(([id]) => listed.filter(each => each === id).length !== 1).map(([id]) => `${id}: not exactly once in the library`);
const unknown = pages.flatMap(text => [...text.matchAll(/K\.sources\("#[^"]+", \[([^\]]*)\]/g)].flatMap(([, ids]) => JSON.parse(`[${ids}]`))).filter(id => !sources[id]).map(id => `${id}: a page shows a source that is not saved`);

const problems = [...wrong, ...missing, ...unlisted, ...unknown];
console.log(`${quotes.length} quotations in the notes, ${saved.filter(([, { quote }]) => quote).length} saved, ${saved.length} sources`);
console.log(`link only: ${saved.filter(([, { quote }]) => !quote).map(([id]) => id).join(", ") || "none"}`);
console.log(problems.length ? problems.join("\n") : "ok");
process.exit(problems.length ? 1 : 0);
