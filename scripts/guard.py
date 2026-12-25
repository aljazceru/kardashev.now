#!/usr/bin/env python3
"""Fail the build if internal research wording or internal pages reach the public site.

Usage: python3 scripts/guard.py dist
Checks visible text of every HTML page, the search index and deck scripts, and checks that
internal pages (logs, rules, schema, research order, index, raw, open questions) are not published.
"""
import html, re, sys
from pathlib import Path

PHRASES = [
    r"parent-checked", r"\bparent page\b", r"ranking unchanged", r"scan note", r"not fetched", r"this session",
    r"(?<!wikipedia\.org/)(?<!gem\.)wiki/", r"log/20", r"raw/", r"research-order", r"RULES\.md", r"SCHEMA\.md", r"INDEX\.md", r"AGENTS\.md",
    r"Three boundaries were on the sources", r"controllability screen", r"One row per parent", r"not-baseline",
    r"operator baseline", r"the rest of the research", r"the research uses", r"standing door", r"pages read",
    r"Deep-dive extract", r"extracted text reads", r"filled 20\d\d-", r"Still unknown", r"Open on this page",
    r"on this page", r"this page was missing", r"not corrected here", r"archived page", r"<del>",
    r"Charter-metric", r"research pages went into", r"(^|[.!?]\s)Do not (add|average|treat|read|mix|collapse|divide|rank|go)\b",
    r'href="/kb/read/', r'href="read/', r'href="measure/"', r"open-questions",
]
FORBIDDEN_DIRS = {"log", "rules", "schema", "research-order", "raw", "open-questions", "read", "archive"}
FORBIDDEN_FILES = {"rules.html", "schema.html", "research-order.html", "open-questions.html", "index.md"}


def main():
    dist = Path(sys.argv[1] if len(sys.argv) > 1 else "dist")
    problems = []
    for p in sorted(dist.rglob("*")):
        rel = p.relative_to(dist).as_posix()
        parts = rel.lower().split("/")
        if any(x in FORBIDDEN_DIRS for x in parts[:-1]) or parts[-1] in FORBIDDEN_FILES:
            problems.append(f"{rel}: internal path published")
        if not p.is_file() or p.suffix not in (".html", ".json", ".js"):
            continue
        t = p.read_text(errors="replace")
        if p.suffix == ".html":
            links = " ".join(re.findall(r'href="([^"]*)"', t))
            body = re.sub(r"<(script|style)\b[\s\S]*?</\1>", " ", t)
            text = html.unescape(re.sub(r"<[^>]+>", " ", body))
            scan = text + " LINKS: " + links + (" <del>" if "<del>" in t else "")
        else:
            scan = t
        for pat in PHRASES:
            if pat == r"<del>" and p.suffix != ".html":
                continue
            for m in re.finditer(pat, scan, 0 if pat == r"Still unknown" else re.I):
                snippet = scan[max(0, m.start() - 60):m.end() + 60].replace("\n", " ").strip()
                problems.append(f"{rel}: {pat!r}: ...{snippet}...")

    if problems:
        print(f"guard: {len(problems)} problem(s)")
        for x in problems[:80]:
            print("  " + x)
        sys.exit(1)
    print("guard: ok")


if __name__ == "__main__":
    main()
