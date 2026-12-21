#!/usr/bin/env python3
"""Build data.js from the research wiki plus content.json.

Stdlib only. Point it at a checkout of the research repository:

  python3 build.py --research ../kardashev-research
  KARDASHEV_RESEARCH=../kardashev-research python3 build.py

What is generated (do not hand-edit in data.js):
  pages      frontmatter of every wiki/pages/*.md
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
# Research pages that have a public deeper page in this site (site/src/lib/topics.ts).
PUBLIC_PAGES = {
    "ai-compute", "approaches-cells", "approaches-enabling", "approaches-fission", "approaches-fusion",
    "approaches-other-throughput", "approaches-space-industry", "approaches-space-solar", "approaches-systems",
    "approaches-trajectory-risk", "baseline", "construction-robotics", "critical-path", "deep-dive-2026-12-03",
    "fission-factory-crew", "fission-lto-uprates", "fission-series-financing", "fusion-fuel-cycle",
    "fusion-worldwide", "geothermal", "grid-transmission", "growth-scenarios", "high-temp-materials",
    "hydro-remaining", "k-score", "launch-cadence", "licensing-cycle-times", "series-owners",
    "solar-decade-grid", "solar-storage", "space-solar-beamed", "synthesis", "trade-placements",
    "where-to-point-actions", "where-to-point-people",
}
PUBLIC_TITLES = {
    "ai-compute": "AI and compute", "approaches-cells": "Approaches map", "approaches-enabling": "Enabling technologies",
    "approaches-fission": "Fission survey", "approaches-fusion": "Fusion survey", "approaches-other-throughput": "Energy throughput survey",
    "approaches-space-industry": "Space industry survey", "approaches-space-solar": "Space solar survey", "approaches-systems": "Systems, cost and measurement",
    "approaches-trajectory-risk": "Trajectory risks", "baseline": "Energy baseline", "construction-robotics": "Construction robotics",
    "critical-path": "Critical path", "deep-dive-2026-12-03": "A closer look at the gaps", "fission-factory-crew": "Factory and crew ceiling",
    "fission-lto-uprates": "Life extension and uprates", "fission-series-financing": "Series financing", "fusion-fuel-cycle": "Fusion fuel cycle",
    "fusion-worldwide": "Fusion programmes worldwide", "geothermal": "Geothermal", "grid-transmission": "Grid and transmission",
    "growth-scenarios": "Growth scenarios", "high-temp-materials": "High-temperature materials", "hydro-remaining": "Remaining large hydro",
    "k-score": "K-score tracker", "launch-cadence": "Launch cadence", "licensing-cycle-times": "Licensing cycle times",
    "series-owners": "Who is contracting a batch", "solar-decade-grid": "A decade of solar and grid", "solar-storage": "Solar plus storage",
    "space-solar-beamed": "Space solar: beamed power", "synthesis": "What moves watts", "trade-placements": "Nuclear trade placements",
    "where-to-point-actions": "Actions for people and companies", "where-to-point-people": "Where to point effort",
}
MD_LINK = re.compile(r"\[([^\]]+)\]\([^)]+\)")


def plain(text):
    """Strip markdown links, bold and code marks to plain text."""
    text = MD_LINK.sub(r"\1", text)
    return re.sub(r"[*`]", "", text).strip()


def frontmatter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return {}, text
    meta = {}
    for line in m.group(1).splitlines():
        if ":" in line and not line.startswith(" "):
            k, v = line.split(":", 1)
            meta[k.strip()] = v.strip().strip('"')
    return meta, text[m.end():]


def read_pages():
    out = []
    for f in sorted((WIKI / "pages").glob("*.md")):
        meta, body = frontmatter(f.read_text())
        lead = next((plain(l) for l in body.splitlines()
                     if l and not l.startswith(("#", "|", "-", ">"))), "")
        out.append({"slug": f.stem, "title": meta.get("title", f.stem),
                    "status": meta.get("status", "seed"),
                    "updated": meta.get("updated", ""), "lead": lead[:240],
                    "page": f"wiki/pages/{f.name}"})
    return sorted(out, key=lambda p: p["updated"], reverse=True)


QUESTION_REWORD = [
    (r"^Grid careers pages that did not return: ([^.]+)\.(.*)$",
     r"Where are the grid careers pages for \1?\2"),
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
    data.update(public_titles=PUBLIC_TITLES, public_pages=sorted(PUBLIC_PAGES), pages=read_pages(), questions=read_questions(),
                kscore=read_kscore(), built=date.today().isoformat())
    if data["kscore"]:
        latest = data["kscore"][-1]
        data["headline"].update(tw=round(latest["tw"], 2), k=latest["k"], year=int(latest["year"]))
    js = "/* Generated by build.py. Edit content.json or the research wiki, then rebuild. */\n"
    js += "window.KDATA = " + json.dumps(data, indent=1, ensure_ascii=False) + ";\n"
    (SITE / "data.js").write_text(js)
    print(f"data.js: {len(data['pages'])} pages, "
          f"{len(data['questions'])} questions, {len(data['kscore'])} K rows", file=sys.stderr)


if __name__ == "__main__":
    main()
