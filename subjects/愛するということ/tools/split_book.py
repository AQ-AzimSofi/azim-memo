"""Split text.txt into book/, one Markdown file per section, with numbered paragraphs."""
from pathlib import Path

HOME = Path(__file__).resolve().parent.parent
BOOK = HOME / "book"
SECTIONS = [
    ("0-0", "はじめに", "はじめに"),
    ("1-0", "愛は技術か", "第一章 愛は技術か"),
    ("2-1", "1 愛、それは人間の実存の問題にたいする答え", "第二章 1 愛、それは人間の実存の問題にたいする答え"),
    ("2-2", "2親子の愛", "第二章 2 親子の愛"),
    ("2-3", "3 愛の対象", "第二章 3 愛の対象、a 友愛"),
    ("2-4", "b 母性愛", "第二章 3b 母性愛"),
    ("2-5", "c 恋愛", "第二章 3c 恋愛"),
    ("2-6", "d 自己愛*13", "第二章 3d 自己愛"),
    ("2-7", "e神への愛", "第二章 3e 神への愛"),
    ("3-0", "愛と現代西洋社会におけるその崩壊", "第三章 愛と現代西洋社会におけるその崩壊"),
    ("4-0", "第四章愛の習練", "第四章 愛の習練"),
    ("9-0", "原註", "原註、訳者あとがき"),
]
SENTENCE_ENDS = tuple("。？！」』）*…0123456789")
# The table of contents repeats every heading, so the body is searched from here on.
BODY_BEGINS_AFTER = "傍註（★）"


def read_lines():
    raw = (HOME / "text.txt").read_text(encoding="utf-8")
    return [line.replace("\u3000", " ").strip() for line in raw.splitlines()]


def find_starts(lines):
    body_begin = next(i for i, line in enumerate(lines) if line.startswith(BODY_BEGINS_AFTER))
    starts = [lines.index("はじめに")]
    for _, heading, _ in SECTIONS[1:]:
        starts.append(lines.index(heading, max(body_begin, starts[-1] + 1)))
    return starts


def join_broken_lines(lines):
    paragraphs = []
    for line in lines:
        if line in ("", "---", "第一章", "第三章", "第二章愛の理論"):
            continue
        if paragraphs and not paragraphs[-1].endswith(SENTENCE_ENDS) and len(paragraphs[-1]) > 40:
            paragraphs[-1] += line
            continue
        paragraphs.append(line)
    return paragraphs


def main():
    BOOK.mkdir(exist_ok=True)
    lines = read_lines()
    starts = find_starts(lines)
    for (name, _, title), begin, end in zip(SECTIONS, starts, [*starts[1:], len(lines)]):
        paragraphs = join_broken_lines(lines[begin + 1:end])
        numbered = "\n\n".join(f"[{i}] {text}" for i, text in enumerate(paragraphs, 1))
        (BOOK / f"{name}.md").write_text(f"# {title}\n\n{numbered}\n", encoding="utf-8")
        print(f"{name}  {len(paragraphs):3} paragraphs  {sum(map(len, paragraphs)):6} characters  {title}")


main()
