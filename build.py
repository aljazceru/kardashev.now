#!/usr/bin/env python3
"""Build data.json, the figures of the briefing, from the research wiki plus content.json.

Stdlib only. Point it at a checkout of the research repository:

  python3 build.py --research ../kardashev-research
  KARDASHEV_RESEARCH=../kardashev-research python3 build.py

What is generated (do not hand-edit in data.json):
  questions  open questions by priority, struck ones marked answered
  kscore     rows of the table in wiki/pages/k-score.md
What is curated: everything in content.json.
"""
import argparse
import json
import os
import re
import sys
from datetime import date
from pathlib import Path

SITE = Path(__file__).resolve().parent
WIKI = None  # set in main() from --research
K_SOURCE = "https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf"
MD_LINK = re.compile(r"\[([^\]]+)\]\([^)]+\)")


def plain(text):
    """Strip markdown links, bold and code marks to plain text."""
    text = MD_LINK.sub(r"\1", text)
    return re.sub(r"[*`]", "", text).strip()


QUESTION_REWORD = [
    (r"^Grid careers pages that did not return: ([^.]+)\.(.*)$",
     r"Where are the grid careers pages for \1?\2"),
    (r"^Lunar and asteroid ISRU: mass actually extracted in situ\.",
     "How much mass has been extracted in place on the Moon or an asteroid?"),
    (r"^Institutional cycle times, interconnection half\.",
     "How long does a grid connection take, from request to operation?"),
    (r"^Launch licensing cycle time\.", "How long does a launch licence take?"),
    (r"\s+unofficial\.", "."),
]


def read_questions():
    out, prio = [], None
    for line in (WIKI / "open-questions.md").read_text().splitlines():
        if line.startswith("## "):
            prio = line[3:].strip()
        elif line.startswith("- ") and prio:
            text = line[2:]
            answered = text.startswith("~~")
            q = re.sub(r"~~(.*?)~~.*", r"\1", text) if answered else text
            q = plain(q)
            # Internal scheduling notes are not public questions.
            if re.search(r"research[- ]order|\boperator\b", q, re.I):
                continue
            # Public wording for questions phrased as research-process notes.
            for pat, rep in QUESTION_REWORD:
                q = re.sub(pat, rep, q)
            out.append({"p": prio, "q": q, "answered": answered})
    return out


def read_kscore():
    rows = []
    for line in (WIKI / "pages" / "k-score.md").read_text().splitlines():
        cells = [c.strip() for c in line.strip("|").split("|")]
        # Older tracker: Year | Series | EJ/year | Average TW | K | Growth | Source.
        # Tracker since 10 Dec 2026: Year | EJ/year | Average TW | K.
        if len(cells) == 7 and re.match(r"^\d{4}$", cells[0]):
            url = re.search(r"\((https?://[^)]+)\)", cells[6])
            rows.append({"year": cells[0], "series": cells[1], "ej": float(cells[2]),
                         "tw": float(cells[3]), "k": float(cells[4]),
                         "growth": cells[5], "url": url.group(1) if url else ""})
        elif len(cells) == 4 and re.match(r"^\d{4}$", cells[0]):
            rows.append({"year": cells[0], "series": "Energy Institute, total energy supply",
                         "ej": float(cells[1]), "tw": float(cells[2]), "k": float(cells[3]),
                         "growth": "", "url": K_SOURCE})
    return rows


def main():
    global WIKI
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--research", default=os.environ.get("KARDASHEV_RESEARCH", "../kardashev-research"),
                    help="path to a checkout of the research repository")
    research = Path(ap.parse_args().research).expanduser().resolve()
    WIKI = research / "wiki"
    if not (WIKI / "open-questions.md").exists():
        sys.exit(f"no research wiki at {WIKI}; pass --research PATH")
    data = json.loads((SITE / "content.json").read_text())
    data.pop("_note", None)
    data.update(questions=read_questions(), kscore=read_kscore(), built=date.today().isoformat())
    if data["kscore"]:
        latest = data["kscore"][-1]
        data["headline"].update(tw=round(latest["tw"], 2), k=latest["k"], year=int(latest["year"]))
    (SITE / "data.json").write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n")
    print(f"data.json: {len(data['questions'])} questions, {len(data['kscore'])} K rows", file=sys.stderr)


if __name__ == "__main__":
    main()
