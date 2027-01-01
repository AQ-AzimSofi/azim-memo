# Writing a page

Paths are inside `subjects/<subject>/`. Where this file says "book", it means the source the subject follows. The examples come from
the quantum mechanics subject.

One lesson per book section. Source: `src/<id>.html` (section 3.10 is `3-10`). Never edit `lessons/`, it is generated.
**Read `src/1-2.html` first: it is the standard for depth, tone and markup.** Titles and pages come from `outline.js`.

## The reader

A software engineer, not a physicist. Loves maths and equations, so show them in full. Knows complex numbers turn arrows,
and what derivatives and integrals mean; everything else is new. Codes well, so numpy is a good bridge.
Goal: read every key equation, follow the derivation, know what it stands for physically and how it touches experience,
and be able to explain it to someone. No physics or maths word may appear undefined. Chapter 0 lessons are available to link to.

## Accuracy

- `book/` text is only for reading prose. Its equations are broken. Render the pages (`python subjects/quantum-mechanics/tools/render_page.py <PDF page> ...`,
  PDF page = book page + 23) and read the images before you write any equation, number or figure reference.
- Quote equation numbers and book pages exactly. Use the book's symbols, signs and unit conventions.
- Cover every subsection of the section and every equation that later sections rely on.
- Explain in your own words; do not copy the book's paragraphs or redraw its figures one for one.
- Mark what the book does not say when it matters ("The book does not mention this:").
- If you find an error in the book, or are unsure of a claim, say so in the lesson and in your report. Never bluff.
- Experiments, dates and numbers must be real. If you cannot recall one with confidence, leave it out.

## Parts (the build fails if one is missing)

| Part | Markup |
| --- | --- |
| Bottom line, two or three sentences | `<p class="lead">` |
| What it needs, with links | `<aside><p>You need: <a href="#0-4">eigenvectors</a>` |
| Key equation | `<div class="eq"><div>\[ ... \]</div><small>(1.22), p. 12</small></div>` |
| Symbols | `<table>`: symbol, what it is, in a concrete case |
| Reading of the equation | `<dl class="read">` with `<dt>`: In words, Physically, Experiment, Everyday |
| Derivation | `<ol class="derive"><li>\[ step \]<span>why this step is allowed</span></li>` |
| Interactive picture, at least one | `<figure id="name">` + `<figcaption>` + `<script>` |
| numpy check | `<pre class="py">` then `<pre class="out">` with the exact output. numpy and matplotlib only, no scipy |
| Exercises, three to five, with full solutions | `<details class="ex"><summary>question</summary><p>solution` |
| Explain it back | last `<h2>`, one question to answer without symbols, then relevant book problem numbers |

- Every equation that carries the section gets the full treatment: symbols, reading, derivation. Minor ones can sit in the text.
- Derivations: one step per line, each with its reason. Never "it can be shown", "clearly", "it is easy to see". When a step uses
  algebra or calculus he may not know, spell it out.
- "Everyday": only links that are physically true. If it is an analogy, say where it breaks. If there is none, say so plainly.
- The interactive must show the mechanism, let him change something and see the consequence, and be correct (compute it, do not fake it).
- Use `<aside>` for a warning about a common misunderstanding.

## Style

Plain English, short sentences, "you". Headings state the point. No emojis, no slogans, no "Let's", no hype. Sentence case.
State things directly; do not write "not X but Y" for effect. HTML-escape `<` and `>` in text, maths and code (`&lt;`).

## Maths

KaTeX: `\( inline \)` and `\[ display \]`. Macros: `\ket{a} \bra{a} \braket{a}{b} \mel{a}{X}{b} \ketbra{a}{b} \avg{A} \comm{A}{B}
\dd \pd{f}{x} \dv{f}{x} \vb{x} \tr \dc`. The column is about 700px wide: break long equations with `aligned`.

## Lesson scripts

Each `<script>` runs after the lesson is shown, in its own scope, with `root` and `K` (see `engine/kit.js`):

- `K.plot("#fig", {x:[0,10], y:[-1,1], xlabel, ylabel, height})` returns a chainable plot: `.clear() .line(fnOrPoints, colour, width, dash)
  .area() .bars(points) .dots() .vline(x) .text(x, y, words, colour)`
- `K.slider("#fig", {label, min, max, step, value, format}, v => ...)`, with `.value` and `.set(v)`; `K.button("#fig", label, fn)`
- `K.svg("#fig", width, height, ariaLabel)` returns an svg element to fill; `K.arrow(x1, y1, x2, y2, colour, width)` returns markup
- `K.animate("#fig", seconds => ...)` with a Play/Pause button; `K.c` complex numbers as `[re, im]`: `add sub mul scale conj polar abs2`
- `K.tex(target, source)`

Colours: `var(--red)`, `var(--blue)`, `var(--gold)`, `var(--ink)`, `var(--soft)`, `var(--line)`. Label curves in the picture. Must work in
light and dark. `const` only, no alert, no network, no ids shared with other figures in the lesson. Put `<p class="readout">` in the figure for live numbers.

## Build and check

    node tools/build.mjs <subject> 1-2 [1-3 ...] [--shot <folder>]
    node tools/build.mjs <subject> all

It checks that all maths renders, runs every Python block and compares its output, and loads the lesson in headless Chrome.
`--shot` saves a tall screenshot: crop it with PyMuPDF and look at the figures of each lesson.

## Story pages

One per chapter: `src/<n>-0.html` and `<n>-0.ja.txt`. Read `teaching.md`, then `subjects/quantum-mechanics/src/1-0.html`.

- `K.story("#fig", { label, height, steps })`, each step `{ say, draw, secs, why, whyPicture }`. `draw(t)` returns svg markup for t from 0 to 1.
  The steps stand side by side, each with its own picture, so `draw(1)` must make sense as a still picture.
- A caption that asks (it ends with a question, or says クイズです) covers the steps after it until the reader opens the answer.
- An equation with its `aloud` and `symbols` lines after a story becomes one box, "What we found". An idea that the page rejects
  gets `class="aloud belief"` and stays outside it. An `<h3>` and the figure after it stay together.
- `why` is a list of `[question, answer]` ending with `["So", conclusion]`. `whyPicture` is `{ height, secs, draw }`: the same reasoning as an
  animation. When it exists, it is what opens, and the written chain sits under "In words".
- Order: opening scene with every object, then the scenes, then the chain of problems and repairs, then "explain it back".
- A subject with `books` in `subject.js` names the page under each step: `from: ["K 42-43"]`, `invented: true`, `own: true`, or `plain: true` for a step that claims nothing.
  Steps with `why` also need `whyOrigin`. The check fails without them.
- List the page in `outline.js`. Quantum mechanics generates that file: add the digit to `STORY_CHAPTERS` in its `tools/make_outline.py`.
- `K.draw` holds the shared look: colours, `part ease blend` for timing, `words dot stroke box fade many`, `pointer meter gauge ray sweep
  barMagnet`, and `cross` (an idea that fails) and `ring` (the conclusion). Destructure it at the top of the script. Open `engine/gallery.html` to see them all, or read `engine/visuals/`.
- Check: `node tools/check.mjs <subject> <n>-0 --shot <folder>`. It opens every answer and every reason, switches language at five widths, reports anything
  that moved, overflowed or has no Japanese, and saves sheets of every step. Look at every sheet.

## Code in two programming languages

Put both versions in one block, TypeScript first, with the one output that both must print:

```
<div class="code">
<pre class="ts">console.log(1);</pre>
<pre class="py">print(1)</pre>
<pre class="out">1</pre>
</div>
```

The page shows TypeScript, with a button for Python that switches every block and is remembered. `engine/highlight.js` colours the code as VS Code does, so write plain text
without markup. Format TypeScript as Prettier does (`npx prettier --check`, default settings). A `pre.py` outside `.code` gets the same editor frame. The build runs both versions. Comments in code are not translated,
so leave them out. Check that an idea holds in both languages: dividing by 0 stops Python, but gives `NaN` or `Infinity` in TypeScript.

## Subjects in Japanese only

With `language: "ja"` in `subject.js`, write the page itself in Japanese. There is no `.ja.txt`, and the language button is hidden. Furigana
still comes from `ruby`, in text and tables but not inside pictures, so keep labels to easy words. `source` in `outline.js` says which part of the book a page follows.

Scenes with people come from `engine/visuals/stage.js`: `me you ground under` for who stands where, `bubble card ask` for speech, labels and the
quiz mark, `loving loved` for the two arrows, and `views` for the closing table of common belief and answer.

## Recordings

With `narration: true` in `subject.js`, a page can be read aloud. Each recording is found by its exact text, so a changed sentence has no sound until
`node tools/narrate.mjs <subject> <id>` has run. Run it after the page is built and checked, and commit `narration/` with the page.
`--check` lists what is missing. Text that a script changes while the page runs, such as a readout, is not read.
If a word is misread, write it in hiragana in the page.
If the tool says a recording does not match its text, delete the file it names and run it again.

## Section list

`build.mjs` collects the `<h2>` headings of every page into `sections.js`, which fills the contents list and gives each section its address
(`#2-3/4`). Commit it with the page. Headings show up in the list before the page is read, so they must not give the answer away.

## Japanese

`src/<id>.ja.txt` holds pairs of lines: `= ` plus the exact English HTML of the element, caption or label, then the Japanese line.
Numbers that change while the page runs are written `#` in both. Once the file exists, the build fails on English it finds with no Japanese.
Furigana comes from `ruby` in `subject.js`. Words for one page only: an entry `= @ruby` followed by `語:よみ 語:よみ`. Run the Japanese through the yomiyasu skill.
In scripts, wrap changing text: `say.innerHTML = Lang.both(text)` and `picture.innerHTML = Lang.svg(markup)`; `K.story`, `K.slider`,
`K.button` and `K.plot` axis labels do it themselves. Both languages share one grid cell and only visibility changes, so the page cannot move.
