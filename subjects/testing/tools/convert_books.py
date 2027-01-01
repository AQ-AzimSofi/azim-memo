"""Convert the four PDFs into Markdown, one file per chapter, with a PNG of every page that has a figure or table.

Usage: python -X utf8 subjects/testing/tools/convert_books.py
"""
import re
import shutil
import unicodedata
from concurrent.futures import ProcessPoolExecutor
from dataclasses import dataclass
from pathlib import Path

import fitz

HOME = Path(__file__).resolve().parents[1]
OUTPUT_DIR = HOME / "book"
IMAGE_DPI = 130
SAME_ROW_PT = 3
MAX_HEADING_ROWS = 4
MIN_FIGURE_LABELS = 1
LIGATURES = str.maketrans({"ﬁ": "fi", "ﬂ": "fl", "ﬀ": "ff", "ﬃ": "ffi", "ﬄ": "ffl", "\xa0": " ", "\xad": "-", "‐": "-"})
BULLET = re.compile(r"^[•■▪–☐\uf0a1\uf06e\uf0a7]\s*")
CAPTION = re.compile(r"^(Figure|Table) ([P\d]+[-.]\d+)")


@dataclass(frozen=True)
class Book:
    slug: str
    title: str
    pdf_prefix: str
    chapter_level: int
    chapter_titles: str
    code_fonts: str
    caption_fonts: str
    figure_fonts: str = r"^$"
    note_fonts: str = r"^$"
    side_tab_fonts: str = r"^$"
    heading_fonts: str = r"^$"
    header_bottom_pt: float = 0
    footer_top_pt: float = 9999
    # Printed page = PDF page - offset. None when the PDF has no printed numbers.
    page_offset: int | None = None
    # Pages whose picture has neither a caption nor a label.
    unlabelled_picture_pages: tuple[int, ...] = ()


BOOKS = [
    Book(
        slug="legacy-code", title="Working Effectively with Legacy Code (Michael Feathers)", pdf_prefix="Working Effectively",
        chapter_level=2, chapter_titles=r"Chapter \d+|Preface|Introduction|Appendix|Glossary",
        code_fonts=r"LucidaSans-Typ", caption_fonts=r"Sabon-Bold", figure_fonts=r"^Helvetica(-Bold)?$",
        side_tab_fonts=r"^Helvetica-Bold$", header_bottom_pt=60, footer_top_pt=630, page_offset=23,
        unlabelled_picture_pages=(29, 245, 246),
    ),
    Book(
        slug="unit-testing", title="Unit Testing: Principles, Practices, and Patterns (Vladimir Khorikov)", pdf_prefix="Unit Testing",
        chapter_level=2, chapter_titles=r"\d+ |preface",
        code_fonts=r"^Courier", caption_fonts=r"FranklinGothic-Demi$", figure_fonts=r"^ArialMT$",
        note_fonts=r"^Humanist", heading_fonts=r"FranklinGothic-Demi$",
        header_bottom_pt=42, footer_top_pt=640, page_offset=22,
    ),
    Book(
        slug="beyond-vibe-coding", title="Beyond Vibe Coding (Addy Osmani)", pdf_prefix="Beyond Vibe Coding",
        chapter_level=2, chapter_titles=r"Chapter \d+|Preface",
        code_fonts=r"^UbuntuMono", caption_fonts=r"MinionPro-It", heading_fonts=r"^MyriadPro-Semibold",
        footer_top_pt=605, page_offset=14,
    ),
    Book(
        slug="agentic-engineering", title="Agentic Engineering at Scale (Chris Ford), early release", pdf_prefix="Agentic Engineering",
        chapter_level=1, chapter_titles=r"\d+\. |Preface",
        code_fonts=r"^Type3", caption_fonts=r"LiberationSerif-Italic", heading_fonts=r"^LiberationSans-Bold",
    ),
]


def clean(text):
    return unicodedata.normalize("NFC", text.translate(LIGATURES))


def letters_only(text):
    return re.sub(r"[^a-z0-9]+", "", clean(text).lower())


def slugify(title):
    return re.sub(r"[^a-z0-9]+", "-", clean(title).lower().replace("’", "")).strip("-")[:60].strip("-")


def read_spans(page, book):
    spans = [
        span
        for block in page.get_text("dict")["blocks"]
        for line in block.get("lines", [])
        for span in line["spans"]
    ]

    def is_side_tab(span):
        return re.search(book.side_tab_fonts, span["font"]) and not 80 < span["origin"][0] < 385

    return [
        {
            "text": clean(span["text"]), "font": span["font"], "size": span["size"],
            "x": span["origin"][0], "right": span["bbox"][2], "baseline": span["origin"][1],
        }
        for span in spans
        if book.header_bottom_pt < span["origin"][1] < book.footer_top_pt and not is_side_tab(span)
    ]


def group_rows(spans):
    rows = []
    for span in sorted(spans, key=lambda span: span["baseline"]):
        if rows and abs(span["baseline"] - rows[-1][0]["baseline"]) < SAME_ROW_PT:
            rows[-1].append(span)
        else:
            rows.append([span])
    ordered = [sorted(row, key=lambda span: span["x"]) for row in rows]
    return [row for row in ordered if any(span["text"].strip() for span in row)]


def describe_row(row, book):
    visible = [span for span in row if span["text"].strip()]
    notes = [span for span in visible if re.search(book.note_fonts, span["font"])]
    body = [span for span in visible if span not in notes]
    code_chars = sum(len(span["text"].strip()) for span in body if re.search(book.code_fonts, span["font"]))
    all_chars = sum(len(span["text"].strip()) for span in body)
    first = (body or visible)[0]
    return {
        "spans": row, "notes": notes, "first": first, "x": first["x"], "baseline": first["baseline"],
        "size": max(span["size"] for span in visible), "text": join_spans(row, book),
        "is_code": not body or code_chars > 0.8 * all_chars,
        "is_only_note": not body,
    }


def join_spans(spans, book):
    """Prose text of a row, with inline code in backticks."""
    pieces = []
    for i, span in enumerate(spans):
        has_gap = i > 0 and span["x"] - spans[i - 1]["right"] > 0.18 * span["size"]
        is_code = re.search(book.code_fonts, span["font"]) and span["text"].strip()
        text = re.sub(r"^(\s*)(.*?)(\s*)$", r"\1`\2`\3", span["text"]) if is_code else span["text"]
        pieces.append((" " if has_gap else "") + text)
    return re.sub(r"\s+", " ", "".join(pieces).replace("``", "")).strip()


def match_heading(rows, start, pending):
    """Find a bookmark title that begins at this row: (entry, rows used)."""
    for count in range(1, MAX_HEADING_ROWS + 1):
        found = letters_only("".join(row["text"] for row in rows[start:start + count]))
        for entry in pending:
            wanted = letters_only(entry["title"])
            without_chapter = letters_only(re.sub(r"^(Chapter )?\d+[.:]? ", "", entry["title"]))
            if found in (wanted, without_chapter):
                return entry, count
    return None


def render_code(rows):
    code_rows = [row for row in rows if not row["is_only_note"]]
    left = min((row["x"] for row in code_rows), default=0)

    def line_text(row):
        code = [span for span in row["spans"] if span not in row["notes"] and span["text"]]
        note = " ".join(span["text"].strip() for span in row["notes"])
        if row["is_only_note"]:
            return f"    <-- {note}"
        widths = [(span["right"] - span["x"]) / len(span["text"]) for span in code if len(span["text"]) > 3]
        char_width = max(min(widths, default=0), 0.3 * row["size"])
        pieces = [" " * round((code[0]["x"] - left) / char_width)]
        for i, span in enumerate(code):
            gap = span["x"] - code[i - 1]["right"] if i else 0
            pieces.append(" " * round(max(gap, 0) / char_width) + span["text"])
        return "".join(pieces).rstrip() + (f"    <-- {note}" if note else "")

    return "```\n" + "\n".join(line_text(row) for row in rows) + "\n```"


def join_prose(texts):
    return re.sub(r"([a-z])- ([a-z])", r"\1\2", " ".join(texts))


def starts_paragraph(row, previous):
    gap = row["baseline"] - previous["baseline"]
    is_indented = 8 < row["x"] - previous["x"] < 20 and not BULLET.match(previous["text"])
    return gap > 1.55 * row["size"] or is_indented or bool(BULLET.match(row["text"]))


def render_page(rows, pending, book, image_name):
    parts = []
    run = []
    found = []

    def flush():
        if not run:
            return
        if run[0]["is_code"]:
            parts.append(render_code(run))
        else:
            parts.append(BULLET.sub("- ", join_prose([row["text"] for row in run])))
        run.clear()

    i = 0
    while i < len(rows):
        row = rows[i]
        remaining = [entry for entry in pending if entry not in found]
        heading = match_heading(rows, i, remaining)
        if heading:
            flush()
            entry, count = heading
            found.append(entry)
            parts.append(f"{'#' * min(entry['level'], 6)} {clean(entry['title'])}")
            i += count
            continue
        caption = CAPTION.match(row["text"])
        if caption and re.search(book.caption_fonts, row["first"]["font"]):
            flush()
            parts.append(f"![{caption.group(0)}](images/{image_name})")
        elif run and (row["is_code"] != run[-1]["is_code"] or (not row["is_code"] and starts_paragraph(row, run[-1]))):
            flush()
        is_minor_heading = (
            not caption and not row["is_code"] and re.search(book.heading_fonts, row["first"]["font"])
            and row["size"] >= 10.4 and len(row["text"]) > 2
        )
        if is_minor_heading:
            flush()
            parts.append(f"**{row['text']}**")
        else:
            run.append(row)
        i += 1
    flush()
    return parts, found


def has_picture(page, rows, spans, book):
    figure_labels = [span for span in spans if span["text"].strip() and re.search(book.figure_fonts, span["font"])]
    has_caption = any(
        CAPTION.match(row["text"]) and re.search(book.caption_fonts, row["first"]["font"]) for row in rows
    )
    has_large_image = any(
        rect.width > 60 and rect.height > 60
        for image in page.get_images() for rect in page.get_image_rects(image[0])
    )
    return has_caption or has_large_image or len(figure_labels) >= MIN_FIGURE_LABELS


def plan_chapters(toc, page_count, book):
    boundaries = [
        entry for entry in toc
        if entry["level"] == 1 or (entry["level"] <= book.chapter_level and re.match(book.chapter_titles, entry["title"]))
    ]
    ends = [entry["page"] - 1 for entry in boundaries[1:]] + [page_count]
    return [
        {**entry, "first": entry["page"], "last": max(end, entry["page"])}
        for entry, end in zip(boundaries, ends)
        if re.match(book.chapter_titles, entry["title"])
    ]


def chapter_file_name(title):
    number = re.match(r"(?:Chapter )?(\d+)[.:]? (.*)", title)
    return f"ch{int(number.group(1)):02}-{slugify(number.group(2))}.md" if number else f"{slugify(title)}.md"


def page_marker(pdf_page, book):
    printed = f" / book p.{pdf_page - book.page_offset}" if book.page_offset else ""
    return f"<!-- PDF p.{pdf_page}{printed} -->"


def convert_chapter(doc, chapter, toc, book):
    folder = OUTPUT_DIR / book.slug
    parts = [f"# {clean(chapter['title'])}"]
    image_count = 0
    missing = []
    for pdf_page in range(chapter["first"], chapter["last"] + 1):
        page = doc[pdf_page - 1]
        spans = read_spans(page, book)
        rows = [
            describe_row(row, book)
            for row in group_rows([span for span in spans if not re.search(book.figure_fonts, span["font"])])
        ]
        image_name = f"p{pdf_page:03}.png"
        pending = [entry for entry in toc if entry["page"] == pdf_page and entry is not chapter and entry["title"] != chapter["title"]]
        body, found = render_page(rows, pending, book, image_name)
        missing += [entry["title"] for entry in pending if entry not in found]
        parts.append(page_marker(pdf_page, book))
        if pdf_page in book.unlabelled_picture_pages or has_picture(page, rows, spans, book):
            page.get_pixmap(dpi=IMAGE_DPI).save(folder / "images" / image_name)
            image_count += 1
            if not any(image_name in part for part in body):
                body.append(f"![picture on this page](images/{image_name})")
        parts += body
    name = chapter_file_name(chapter["title"])
    text = "\n\n".join(parts) + "\n"
    (folder / name).write_text(text, encoding="utf-8")
    return {"name": name, "chars": len(text), "images": image_count, "missing": missing, **chapter}


def write_index(book, chapters):
    rows = [f"| [{clean(c['title'])}]({c['name']}) | {c['first']}-{c['last']} | {c['chars'] // 1000}k | {c['images']} |" for c in chapters]
    note = f"Printed page = PDF page - {book.page_offset}." if book.page_offset else "The PDF has no printed page numbers: cite chapter and section."
    lines = [f"# {book.title}", "", note, "", "| Chapter | PDF pages | Characters | Pages with a picture |", "| --- | --- | --- | --- |", *rows]
    (OUTPUT_DIR / book.slug / "index.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


def convert_book(book):
    pdf_path = next(HOME.glob(f"{book.pdf_prefix}*.pdf"))
    doc = fitz.open(pdf_path)
    (OUTPUT_DIR / book.slug / "images").mkdir(parents=True)
    toc = [{"level": level, "title": title.strip(), "page": page} for level, title, page in doc.get_toc()]
    chapters = [convert_chapter(doc, chapter, toc, book) for chapter in plan_chapters(toc, doc.page_count, book)]
    write_index(book, chapters)
    missing = [f"  heading not found on its page: {title}" for chapter in chapters for title in chapter["missing"]]
    return "\n".join([f"{book.slug}: {len(chapters)} files, {sum(c['images'] for c in chapters)} page images", *missing])


def main():
    for book in BOOKS:
        if (OUTPUT_DIR / book.slug).exists():
            shutil.rmtree(OUTPUT_DIR / book.slug)
    with ProcessPoolExecutor() as pool:
        print("\n".join(pool.map(convert_book, BOOKS)))


if __name__ == "__main__":
    main()
