# Visual quantum mechanics

Learning quantum mechanics with as few words as possible: animations first, Japanese and English side by side.

It follows the order of *Modern Quantum Mechanics* (3rd ed.) by J. J. Sakurai and Jim Napolitano. The book itself is not here.
Equation and page numbers point to it, so you need your own copy to follow them.

## Open it

Download the repository and open `course/index.html` in a browser. It needs no server and no internet.
Start with 1.0, the story of chapter 1. The button at the top right switches between Japanese and English.

## What is inside

- **Story pages** (1.0 and so on): one chapter as a chain of problems and repairs, told in animated steps. なぜ？ draws the reasoning
  behind each conclusion.
- **Lessons** (one per section of the book, in English): the equations read symbol by symbol, derivations, numpy checks and exercises.

## State

Work in progress, written with Claude (an AI) for one learner. It has mistakes that nobody has found yet.

| Part | State |
| --- | --- |
| Foundations, chapters 1 to 4 | Written. The build checks the maths rendering and the numpy output, not the physics |
| Story of chapter 1 | Being revised while it is read |
| Stories of chapters 2 to 4 | Being written |
| Chapters 5 to 8 | Unchecked drafts, some lessons missing |

## Build

Edit `course/src/`, then run `node tools/build_course.mjs 1-0`. Check a story page with `node tools/check_story.mjs 1-0`.
Both use Chrome in its default Windows location. The format is described in `course/AUTHORING.md`.

This is an independent study project, not connected to the authors or the publisher of the book.
KaTeX (MIT) and the Literata font (OFL) are included; their licences are in `course/vendor/`.
