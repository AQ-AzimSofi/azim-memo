"""Render PDF pages to PNG so equations and figures can be read exactly.

Usage: python subjects/quantum-mechanics/tools/render_page.py 31 [32 ...]   (PDF page numbers)
"""
import sys
from pathlib import Path

import fitz

ROOT = Path(__file__).resolve().parents[3]
PAGES_DIR = ROOT / "pages"


def main():
    PAGES_DIR.mkdir(exist_ok=True)
    doc = fitz.open(ROOT / "jjsakurai.pdf")
    for pdf_page in map(int, sys.argv[1:]):
        if not 1 <= pdf_page <= doc.page_count:
            sys.exit(f"PDF page must be 1-{doc.page_count}, got {pdf_page}")
        output_path = PAGES_DIR / f"p{pdf_page:03}.png"
        doc[pdf_page - 1].get_pixmap(dpi=130).save(output_path)
        print(output_path)


if __name__ == "__main__":
    main()
