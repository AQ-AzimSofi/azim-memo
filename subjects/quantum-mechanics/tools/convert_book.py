"""Convert jjsakurai.pdf into one Markdown file per section under book/.

Usage: python subjects/quantum-mechanics/tools/convert_book.py
"""
import re
import shutil
import sys
import unicodedata
from pathlib import Path

import fitz

ROOT = Path(__file__).resolve().parents[3]
PDF_PATH = ROOT / "jjsakurai.pdf"
BOOK_DIR = ROOT / "book"

BOOK_PAGE_OFFSET = 23
HEADER_BOTTOM_PT = 45
FIGURE_LABEL_MAX_PT = 7.5
FOOTNOTE_MAX_PT = 8.5
MIN_FILE_CHARS = 200
PROSE_INDENT_PT = 36
SAME_ROW_PT = 5
SKIPPED_CHAPTERS = {"Frontmatter", "Contents", "Bookmarked by @physlib"}
LIGATURES = str.maketrans({"ﬁ": "fi", "ﬂ": "fl", "ﬀ": "ff", "ﬃ": "ffi", "ﬄ": "ffl"})
EQUATION_NUMBER = re.compile(r"\(([1-8A-F]\.\d+[a-z]?)\)\s*$")


def slugify(title):
    ascii_title = title.replace("ö", "o").replace("’", "").replace("–", "-")
    return re.sub(r"[^a-z0-9.]+", "-", ascii_title.lower()).strip("-")


def clean(text):
    without_control_chars = re.sub(r"[\x00-\x1f]", " ", text.translate(LIGATURES))
    with_hbar = re.sub(r"¯\s?h", "ħ", without_control_chars)
    with_hats = re.sub(r"ˆ\s?(\w)", "\\1\u0302", with_hbar)
    with_umlauts = re.sub(r"¨\s?([aouAOU])", "\\1\u0308", with_hats)
    with_ket_spacing = re.sub(r"⟩(?=[a-z]{2})", "⟩ ", with_umlauts)
    return unicodedata.normalize("NFC", re.sub(r"\s+", " ", with_ket_spacing)).strip()


def read_lines(page):
    lines = []
    for block in page.get_text("dict")["blocks"]:
        for line in block.get("lines", []):
            spans = [span for span in line["spans"] if span["text"].strip()]
            if not spans or line["bbox"][1] < HEADER_BOTTOM_PT:
                continue
            lines.append({
                "text": clean("".join(span["text"] for span in line["spans"])),
                "x": line["bbox"][0],
                "baseline": spans[0]["origin"][1],
                "size": max(span["size"] for span in spans),
                "font": spans[0]["font"],
            })
    return [line for line in lines if line["text"]]


def heading_level(line):
    if "Cond" not in line["font"]:
        return None
    if 14 < line["size"] < 16:
        return 2
    if 12.5 < line["size"] <= 14:
        return 3
    return None


def left_margin(lines):
    prose_starts = [round(line["x"]) for line in lines if len(line["text"]) > 60]
    return min(prose_starts, default=123)


def classify(lines):
    """Label each line heading / caption / figure / prose / math."""
    margin = left_margin(lines)
    prose_baselines = [
        line["baseline"] for line in lines
        if line["x"] <= margin + PROSE_INDENT_PT and line["size"] > FIGURE_LABEL_MAX_PT
    ]

    last_body_baseline = max(
        (line["baseline"] for line in lines
         if line["size"] > FOOTNOTE_MAX_PT and len(line["text"]) > 60),
        default=0,
    )

    def kind(line):
        if heading_level(line):
            return "heading"
        if re.match(r"(Fig\.|Table) [\dA-F]", line["text"]) and "Cond" in line["font"]:
            return "caption"
        is_figure_font = "Times" not in line["font"] and "CM" not in line["font"]
        if line["size"] <= FIGURE_LABEL_MAX_PT and is_figure_font:
            return "figure"
        if line["size"] <= FOOTNOTE_MAX_PT and line["baseline"] > last_body_baseline:
            return "footnote"
        if any(abs(line["baseline"] - baseline) < SAME_ROW_PT for baseline in prose_baselines):
            return "prose"
        return "math"

    return [{**line, "kind": kind(line), "indent": line["x"] - margin} for line in lines]


def join_prose(texts):
    joined = " ".join(texts)
    return re.sub(r"([a-z])- ([a-z])", r"\1\2", joined)


def starts_paragraph(line, previous):
    is_new_row = abs(line["baseline"] - previous["baseline"]) > SAME_ROW_PT
    is_indented = 5 < line["indent"] < 14 and previous["indent"] < 5
    is_problem = re.match(r"\d\.\d+( |$)", line["text"]) and "Bold" in line["font"]
    return is_new_row and (is_indented or bool(is_problem))


def group_runs(lines):
    runs = []
    for line in lines:
        continues_run = (
            runs
            and runs[-1][-1]["kind"] == line["kind"]
            and heading_level(runs[-1][-1]) == heading_level(line)
            and not (line["kind"] == "footnote" and re.match(r"\d+ ", line["text"]))
            and not (line["kind"] == "prose" and starts_paragraph(line, runs[-1][-1]))
            and not (line["kind"] == "math" and EQUATION_NUMBER.search(runs[-1][-1]["text"]))
        )
        if continues_run:
            runs[-1].append(line)
        else:
            runs.append([line])
    return runs


def render_run(run, pdf_page):
    kind = run[0]["kind"]
    texts = [line["text"] for line in run]
    if kind == "figure":
        return f"[figure on PDF p.{pdf_page}]"
    if kind == "caption":
        return f"**{join_prose(texts)}**"
    if kind == "prose":
        return join_prose(texts)
    if kind == "footnote":
        return f"(Footnote {join_prose(texts)})"
    number = EQUATION_NUMBER.search(texts[-1])
    label = f"eq {number.group(1)}" if number else "math"
    return f"> [{label}, PDF p.{pdf_page}] `{' '.join(texts).replace('`', '')}`"


def drop_repeats(rendered):
    return [text for i, text in enumerate(rendered) if i == 0 or text != rendered[i - 1]]


def chapter_folder(title):
    return BOOK_DIR / re.sub(r"^(\d)-", r"ch\1-", slugify(title))


def opening_file(title):
    if title[0].isdigit():
        return chapter_folder(title) / "00-intro.md"
    return BOOK_DIR / f"{slugify(title)}.md"


def has_content(parts):
    body = [part for part in parts if not part.startswith(("#", "<!--"))]
    return len("".join(body)) >= MIN_FILE_CHARS


def convert(doc):
    chapter_by_page = {page: title for level, title, page in doc.get_toc() if level == 1}
    section_titles = {
        title.split()[0]: title for level, title, _ in doc.get_toc() if level == 2
    }
    files = {}
    chapter = None
    current = None
    for pdf_page in range(1, doc.page_count + 1):
        if pdf_page in chapter_by_page and pdf_page > 1:
            chapter = chapter_by_page[pdf_page]
            current = opening_file(chapter)
            files[current] = [f"# {chapter}"]
        if chapter is None or chapter in SKIPPED_CHAPTERS:
            continue
        marker = f"<!-- PDF p.{pdf_page} / book p.{pdf_page - BOOK_PAGE_OFFSET} -->"
        files[current].append(marker)
        for run in group_runs(classify(read_lines(doc[pdf_page - 1]))):
            title = " ".join(line["text"] for line in run)
            level = heading_level(run[0])
            if level == 2 and re.match(r"\d\.\d+ |Problems$", title):
                section_title = section_titles[title.split()[0]]
                current = chapter_folder(chapter) / f"{slugify(section_title)}.md"
                files[current] = [f"# {section_title}", marker]
                continue
            files[current].append(f"{'#' * level} {title}" if level else render_run(run, pdf_page))
    return {path: drop_repeats(parts) for path, parts in files.items() if has_content(parts)}


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    files = convert(fitz.open(PDF_PATH))
    if BOOK_DIR.exists():
        shutil.rmtree(BOOK_DIR)
    for path, parts in files.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text("\n\n".join(parts) + "\n", encoding="utf-8")
        print(f"{path.stat().st_size // 1024:>4} KB  {path.relative_to(ROOT).as_posix()}")


if __name__ == "__main__":
    main()
