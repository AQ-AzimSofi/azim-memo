# Visual learning

A template for learning hard material through animations, with as few words as possible, in Japanese and English.

| Subject | Follows | Language |
| --- | --- | --- |
| `quantum-mechanics` | *Modern Quantum Mechanics*, Sakurai and Napolitano | Japanese and English |
| `愛するということ` | *The Art of Loving* by Erich Fromm, in the Japanese translation by 鈴木晶 | Japanese |
| `ai-driven-development` | Public articles and studies, not a book | Japanese and English |
| `testing` | Four books: *Unit Testing* (Khorikov), *Working Effectively with Legacy Code* (Feathers), *Beyond Vibe Coding* (Osmani), *Agentic Engineering at Scale* (Ford, early release) | Japanese and English |

## Read

Download the repository and open `index.html` in a browser, then choose a subject. It needs no server and no internet. Start with the story of chapter 1. In every subject except 愛するということ, the button at the top right switches the language.

The contents list shows the sections of the open page. Every page and section has its own address, such as `index.html#2-3` or
`index.html#2-3/4` for its fourth section, so an ordinary browser bookmark brings you back to the same place.

## How it is organised

| Folder | What it holds | Reused by every subject |
| --- | --- | --- |
| `engine/` | The page player: scenes, なぜ？ panels, chapter map, notes, light and dark, language switch, plots, styles | yes |
| `engine/visuals/` | The pictures, in packs. Open `engine/gallery.html` to see them all | yes |
| `rules/` | How to teach (`teaching.md`) and how to write a page (`pages.md`) | yes |
| `tools/` | Builds a page, checks it and records it | yes |
| `subjects/` | One folder per subject: only its content and settings | no |

Pages use a picture by its name. Improve it once in `engine/visuals/`, and every page that uses it gets the better one.

## Start a new subject

1. Copy `subjects/_starter` to `subjects/<name>`, and set the title in `subject.js` and the chapters in `outline.js`.
2. Copy `rules/CLAUDE.example.md` to `CLAUDE.md` and describe the learner and the source.
3. Write `src/1-0.html`, and its Japanese in `src/1-0.ja.txt`.
4. Build and check it, then open `index.html`.

For a subject in Japanese only, set `language: "ja"` in `subject.js`. Write `src/1-0.html` in Japanese and leave out the `.ja.txt` file.
On the home page (`index.html`), put the subject under the category it belongs to.
`lessonParts` in `subject.js` replaces the list of parts the build demands from pages that are not stories.

```
node tools/build.mjs <name> 1-0
node tools/check.mjs <name> 1-0 --shot shots
```

The check presses every button, switches the language at three window widths, and reports anything that moved or has no Japanese.
The tools need Node 24, Python and Chrome in its default Windows location.

## Publish

The site is at https://azim-memo.click. It is a private S3 bucket behind CloudFront, described in `infra/site.yml`. The AWS profile is `personal` unless `AWS_PROFILE` is set.

```
aws cloudformation deploy --stack-name azim-memo --template-file infra/site.yml --profile personal --region ap-northeast-1 --parameter-overrides DomainName=<domain> CertificateArn=<arn> GitHubSubject=<sub> --capabilities CAPABILITY_IAM
node tools/deploy.mjs --dry-run
node tools/deploy.mjs
```

The first line is needed once, and again when `infra/site.yml` changes. The second lists the files that would be public. The third publishes them,
and only from `main` as it is on GitHub. Only the files matched by `PUBLIC_FILES` in `tools/deploy.mjs` are uploaded, so the books and private notes stay local.

The domain needs two more stacks. `infra/certificate.yml` goes in us-east-1 and waits for a DNS record. `infra/dns.yml` adds that record and
points the domain at the site, in the AWS account that owns the domain, which can be another one. An existing stack keeps its parameters, so later
updates can leave them out.

Usually nobody runs these by hand. `.github/workflows/site.yml` builds every page of a pull request and compares the result with the committed
`lessons/`. After a merge to `main` it does the same and then runs `tools/deploy.mjs`. GitHub signs in to AWS with a short-lived token through the role in
`infra/site.yml`, which only accepts `main` of this repository. `GitHubSubject` is
`repo:<owner>@<owner number>/<repository>@<repository number>:ref:refs/heads/main`, and the role's address is the repository secret `AWS_PUBLISH_ROLE`.
Changes in `infra/` are still deployed by hand.

## Read a text aloud

Turns a text or Markdown file into an mp3 in `audio/`, which git ignores.

```
cp .env.example .env
node tools/speak.mjs notes.txt
node tools/speak.mjs --text "愛は技術だろうか。" hello.mp3
node tools/speak.mjs notes.txt --dry-run
```

Put a Gemini API key with billing on in `.env` first. `--dry-run` shows what would be read, without calling Gemini. The voice is Sulafat unless
`--voice` names another Gemini voice. More than 8 clips of about 300 characters go through the Batch API, which costs half and takes a few minutes. Finished
clips are kept, so running the same command again only makes the ones that changed or failed. If a name is misread, write it in hiragana.
Equations are not read well. Needs ffmpeg.

## Listen to a page

Pages of 愛するということ can be read aloud. Press 朗読 at the top right to open the player, then press play or click the sentence to start from.

- The phrase being read is marked, the figures step along, and the next page starts by itself at the end
- 本文 reads what the page shows. なぜ？も also opens and reads the parts behind a click
- The keyboard button turns on the keys: ↑ play or pause, → next sentence, ← previous, ↓ again, Esc off. While paused, → and ← read one sentence and stop

The recordings are made once and committed, so the site needs no key:

```
node tools/narrate.mjs 愛するということ 1-0
node tools/narrate.mjs 愛するということ all --check
```

The first records the texts of a page that have no recording yet, cuts them into one mp3 per block in `narration/`, and removes recordings nobody uses. The
second lists texts without a recording. It needs the key from "Read a text aloud", ffmpeg and `uv`, which fetches the speech model for `tools/align.py` (Whisper
small, run on this computer). For another subject in Japanese only, set `narration: true` in `subject.js`. The recordings are public: only the
page's own words go in, never the book's.

## Add a picture

Add a function to a pack in `engine/visuals/`, with a line in `show` so that it appears in the gallery. For a new pack, add its name to
the list in `engine/load.js`. Keep a picture in its page until a second page needs it.

## State of the quantum mechanics subject

It follows the order of *Modern Quantum Mechanics* (3rd ed.) by J. J. Sakurai and Jim Napolitano. The book itself is not here. Equation
and page numbers point to it, so you need your own copy to follow them. This is an independent study project, not connected to the authors
or the publisher.

It is written with Claude (an AI) for one learner, and it has mistakes that nobody has found yet.

| Part | State |
| --- | --- |
| Foundations, chapters 1 to 4 | Written. The build checks the maths rendering and the numpy output, not the physics |
| Story of chapter 1 | Being revised while it is read |
| Stories of chapters 2 to 4 | Written and checked by a second AI pass. Not read by the learner yet |
| Chapters 5 to 8 | Unchecked drafts, some lessons missing |

## State of 愛するということ

All four chapters are written, in 14 pages. The learner has read chapter 1 only. No native Japanese reader has checked them. The text of the book is not
here: the pages explain it in their own words, so you need your own copy.

## State of AI-driven development

A personal study note about why the ways of developing with AI coding agents exist. It is written with Claude (an AI) from research notes on public articles and studies.

| Part | State |
| --- | --- |
| Stories of chapters 1 to 7, two pages each | Written with AI. The learner has seen the style; nobody has read the whole subject through |
| Quotation library | Every saved quotation, linked to the pages that explain it |

- `tools/check_sources.mjs` compares quotations and links with the notes and research notes. The notes are not in this repository, and the original web pages were not opened again.
- One source has no saved quotation, only a link. Numbers come from the notes, which mix measured results, practitioner reasoning, vendor claims and the researchers' own synthesis; the pages label them.
- The running examples, their numbers and the 95% per step in the error arithmetic are made up and labelled as examples.
- The guide for choosing methods (chapter 7) is the researchers' own synthesis and has not been tested.
- No native Japanese reader has checked the Japanese.

## State of testing

Chapters 1 to 11 are written. The cited pages were compared with the text of the books, but not with most of their figures. The learner has not read the course yet, and
no native Japanese reader has checked it. The books are not here: the pages explain them in our own
words and name the page. `subjects/testing/tools/convert_books.py` turns your own copies of the PDFs into Markdown and page images, which git ignores.

KaTeX (MIT) and the Literata font (OFL) are included. Their licences are in `engine/vendor/`.
