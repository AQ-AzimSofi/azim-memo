// Loads every page with stub drawing helpers, so that a script can read its steps without a browser.
import { readFileSync, readdirSync } from "node:fs";
import { runInNewContext } from "node:vm";

const home = new URL("..", import.meta.url);
const text = file => readFileSync(new URL(file, home), "utf-8");

const anything = () => {
  const proxy = new Proxy(function () {}, {
    get: (_, key) => key === Symbol.toPrimitive ? () => "" : key === Symbol.iterator ? undefined : anything(),
    apply: () => proxy,
  });
  return proxy;
};

const load = id => {
  const stories = [], cards = [], origins = [];
  const words = (_x, _y, said) => `‹${said}›`;
  const other = () => new Proxy(function () {}, { apply: () => "", get: () => other() });
  const draw = new Proxy({ words }, { get: (target, key) => target[key] ?? (/^[A-Z]+$/.test(key) ? anything() : other()) });
  const K = new Proxy({
    draw,
    story: (figure, { steps }) => stories.push({ figure, steps }),
    sources: (target, ids) => cards.push({ target, ids }),
    origin: (target, marks) => origins.push({ target, ...marks }),
  }, { get: (target, key) => target[key] ?? (() => anything()) });
  const lesson = {};
  runInNewContext(text(`lessons/${id}.js`), { addLesson: (_, made) => Object.assign(lesson, made), window: {}, Math, document: anything(), matchMedia: () => ({}), Lang: anything(), SUBJECT: anything(), setTimeout: () => 0 });
  lesson.run(anything(), K);
  return { id, html: lesson.html, ja: lesson.ja ?? {}, stories, cards, origins };
};

export const pages = () => readdirSync(new URL("src/", home)).filter(file => file.endsWith(".html")).map(file => load(file.slice(0, -5))).sort((a, b) => a.id.localeCompare(b.id));
