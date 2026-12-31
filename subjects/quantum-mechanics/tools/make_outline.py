"""Write outline.js from the PDF bookmarks plus the foundations chapter."""
import json
from pathlib import Path

import fitz

ROOT = Path(__file__).resolve().parents[3]
FOUNDATIONS = [
    "Reading equations: symbols, sums, units and size",
    "Complex numbers and the turning arrow",
    "Vectors, inner products and bases",
    "Matrices, eigenvectors and operators",
    "Probability, averages and spread",
    "Calculus you will use",
    "Differential equations and waves",
    "Fourier transforms and the delta function",
    "Classical mechanics: momentum, energy and the Hamiltonian",
    "Rotation and angular momentum",
    "Electricity, magnetism and light",
    "The experiments that broke classical physics",
]
ABOUT = {
    "0": "The maths and physics the book assumes, taught from the start.",
    "1": "States are vectors, measurements are operators, and why that is forced on us by experiment.",
    "2": "How quantum states change with time, from the oscillator to path integrals.",
    "3": "Rotation, spin, atoms, entanglement and Bell's inequality.",
    "4": "What symmetry says before you solve anything: conservation, parity, crystals, time reversal.",
    "5": "Real problems cannot be solved exactly. How to get close, and why atoms absorb and emit light.",
    "6": "Learning what something is made of by throwing particles at it.",
    "7": "Why identical particles behave differently, and why matter is solid.",
    "8": "Quantum mechanics with special relativity: spin and antimatter come out.",
}
DRAFT_CHAPTERS = "5678"
STORY_CHAPTERS = "1234"
TITLE_FIXES = {"PartialWaves": "Partial Waves", "DecayWidth": "Decay Width"}


def fix_title(title):
    for wrong, right in TITLE_FIXES.items():
        title = title.replace(wrong, right)
    return title


def main():
    toc = fitz.open(ROOT / "jjsakurai.pdf").get_toc()
    chapters = [{
        "title": "Foundations", "about": ABOUT["0"],
        "lessons": [{"id": f"0-{i}", "number": f"0.{i}", "title": title} for i, title in enumerate(FOUNDATIONS, 1)],
    }]
    for i, (level, title, page) in enumerate(toc):
        if level == 1 and title[0].isdigit():
            chapters.append({"title": title.replace(" - ", ". ") + (" (unchecked drafts)" if title[0] in DRAFT_CHAPTERS else ""), "about": ABOUT[title[0]], "lessons": []})
        if level == 1 and title[0] in STORY_CHAPTERS:
            chapters[-1]["lessons"].append({"id": f"{title[0]}-0", "number": f"{title[0]}.0", "title": "The story of this chapter"})
        if level == 2 and title != "Problems":
            number, name = title.split(" ", 1)
            chapters[-1]["lessons"].append({
                "id": number.replace(".", "-"), "number": number, "title": fix_title(name),
                "pages": f"{page - 23} to {toc[i + 1][2] - 23}",
            })
    text = "window.OUTLINE = " + json.dumps(chapters, ensure_ascii=False, indent=1) + ";\n"
    (ROOT / "subjects" / "quantum-mechanics" / "outline.js").write_text(text, encoding="utf-8")
    print(sum(len(chapter["lessons"]) for chapter in chapters), "lessons")


if __name__ == "__main__":
    main()
