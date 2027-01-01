// Every claim shows where it comes from: node subjects/ai-driven-development/tools/check_origins.mjs
// A step is marked with from (source ids), invented (a made-up example), own (our synthesis) or plain (no claim).
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { pages } from "./load_pages.mjs";

const settings = { window: {} };
runInNewContext(readFileSync(new URL("../subject.js", import.meta.url), "utf-8"), settings);
const { sources } = settings.window.SUBJECT;
// What a step marked plain may not contain.
const CLAIM = /\d|\b(stud(y|ies)|trials?|compan(y|ies)|research|measured|survey|reports?|found|experiment|benchmark|METR|DORA|Google|Meta|Anthropic|OpenAI|AWS|Cognition|Willison|Karpathy|Feathers|CyberAgent)\b/;

const isMarked = ({ from, own, invented }) => Boolean(from?.length || own || invented);
const unknownIds = ({ from = [] }, where) => from.filter(id => !sources[id]).map(id => `${where}: unknown source ${id}`);

const count = { from: 0, invented: 0, own: 0, plain: 0, steps: 0, why: 0, blocks: 0 };
const problems = pages().flatMap(({ id, html, stories }) => {
  const inSteps = stories.flatMap(({ figure, steps }) => steps.flatMap((step, i) => {
    const where = `${id} ${figure} step ${i + 1}`;
    count.steps++;
    ["invented", "own", "plain"].forEach(mark => { count[mark] += step[mark] ? 1 : 0; });
    count.from += step.from?.length ? 1 : 0;
    const said = step.say.replace(/<[^>]+>/g, "");
    const captionProblems = isMarked(step) ? [] : !step.plain ? [`${where}: no source and no mark: ${said}`] : CLAIM.test(said) ? [`${where}: marked plain but states something: ${said}`] : [];
    if (!step.why) return [...captionProblems, ...unknownIds(step, where)];
    count.why++;
    const why = step.whyOrigin ?? {};
    return [...captionProblems, ...unknownIds(step, where), ...(isMarked(why) ? [] : [`${where}: the reasons have no whyOrigin`]), ...unknownIds(why, where)];
  }));
  const tags = [...html.matchAll(/<div class="method"[^>]*>/g)].map(([tag]) => tag);
  count.blocks += [...html.matchAll(/<[^>]+ data-(from|own|invented)\b[^>]*>/g)].length;
  const cards = tags.filter(tag => !/ data-(from|own)\b/.test(tag)).map(() => `${id}: a method card without data-from or data-own`);
  const blockIds = [...html.matchAll(/data-from="([^"]*)"/g)].flatMap(([, list]) => unknownIds({ from: list.split(" ") }, `${id} text`));
  return [...inSteps, ...cards, ...blockIds];
});

console.log(`${count.steps} steps: ${count.from} with a source, ${count.invented} made-up, ${count.own} own synthesis, ${count.plain} plain (a step can have several). ${count.why} reason panels, ${count.blocks} marked text blocks.`);
console.log(problems.length ? problems.join("\n") : "ok");
process.exit(problems.length ? 1 : 0);
