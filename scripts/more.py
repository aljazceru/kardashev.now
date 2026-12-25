#!/usr/bin/env python3
"""The part of an entry that is written for the site: content/more/<slug>.md.

It surrounds the text imported from the research, or is the whole entry when the entry map says
`from: site`. The importer never touches it, so it survives every re-import.

  ---
  updated: 2026-12-24
  cut:                      # optional: headings of imported sections this text replaces
    - HALEU fuel supply
  ---
  ## A section             printed above the imported text
  %% research: Heading %%   the imported text goes here, under this heading (`%% research %%`: no heading)
  ## Another section       printed below it

Markdown, the parts an entry needs: ## and ### headings, paragraphs, - and 1. lists, | tables |
(---: aligns a column of numbers right), **bold**, [text](https://...), and links inside the site:
[text](entry:slug), [text](entry:slug#heading-id), [text](topic:id), [text](page:data/measure/).
A ```chart fence holds YAML: kind (lanes or columns), title, note, unit, rows, and source + url.

  python3 scripts/more.py content/more/coal.md ...   # check files without building the site
"""
import html
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
MORE = ROOT / "content" / "more"
MARK = re.compile(r"^%%\s*research(?::\s*(.+?))?\s*%%\s*$", re.M)
LINK = re.compile(r"\[([^\]]+)\]\(((?:https?://|entry:|topic:|page:)(?:[^()\s]|\([^()\s]*\))+)\)")


class Bad(Exception):
    pass


def inline(s, resolve):
    """Bold and links; everything else is escaped."""
    kept = []

    def hold(m):
        text, target = m.group(1), m.group(2)
        label = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", html.escape(text, quote=False))
        if target.startswith("http"):
            kept.append(f'<a class="ext" href="{html.escape(target)}" rel="noopener">{label}</a>')
        else:
            kept.append(f'<a class="in" href="{resolve(target)}">{label}</a>')
        return f"\x00{len(kept) - 1}\x00"

    s = LINK.sub(hold, s)
    if re.search(r"\]\(", s):
        raise Bad(f"a link that cannot be read: {s[max(0, s.index('](') - 40):][:120]}")
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", html.escape(s, quote=False))
    return re.sub(r"\x00(\d+)\x00", lambda m: kept[int(m.group(1))], s)


def cells(line):
    return [c.strip() for c in re.split(r"(?<!\\)\|", line.strip().strip("|"))]


def table(lines, resolve):
    head, rule, rows = cells(lines[0]), cells(lines[1]), [cells(l) for l in lines[2:]]
    if not all(re.fullmatch(r":?-+:?", c) for c in rule):
        raise Bad(f"a table without a |---| line: {lines[0][:80]}")
    for r in rows:
        if len(r) != len(head):
            raise Bad(f"a table row with {len(r)} cells under {len(head)} headings: {' | '.join(r)[:100]}")
    right = [c.endswith(":") for c in rule]

    def num(i, c):
        """Numbers go right; a bare number and its unit stay on one line."""
        if not right[i]:
            return ""
        return ' class="num nw"' if re.fullmatch(r"[−+$€£~]?[\d.,]+ ?[^\s\d]{1,4}", c.strip()) else ' class="num"'

    def row(tag, cs):
        return "<tr>" + "".join(f"<{tag}{num(i, c)}>{inline(c, resolve)}</{tag}>" for i, c in enumerate(cs)) + "</tr>"
    return ('<div class="table-wrap"><table><thead>' + row("th", head) + "</thead><tbody>"
            + "".join(row("td", r) for r in rows) + "</tbody></table></div>")


def chart(src, draw):
    c = yaml.safe_load(src)
    missing = {"kind", "title", "rows", "url", "source"} - set(c)
    if missing or c["kind"] not in ("lanes", "columns"):
        raise Bad(f"a chart needs kind (lanes or columns), title, rows, source and url; missing: {', '.join(sorted(missing)) or 'a known kind'}")
    for r in c["rows"]:
        if len(r) != 2 or not isinstance(r[1], (int, float)) or r[1] < 0:
            raise Bad(f"a chart row is [label, number of zero or more]: {r}")
    return draw(c)


def render(md, resolve, draw):
    """Markdown to the HTML the entry pages style."""
    out, lines, i = [], md.strip("\n").split("\n"), 0
    while i < len(lines):
        l = lines[i]
        if not l.strip():
            i += 1
        elif l.startswith("```"):
            if l.strip() != "```chart":
                raise Bad(f"only ```chart fences are known: {l}")
            j = next((k for k in range(i + 1, len(lines)) if lines[k].strip() == "```"), None)
            if j is None:
                raise Bad("a chart fence that never closes")
            out.append(chart("\n".join(lines[i + 1:j]), draw))
            i = j + 1
        elif m := re.match(r"(#{1,6}) (.+)", l):
            if len(m.group(1)) not in (2, 3):
                raise Bad(f"headings are ## or ###: {l}")
            out.append(f"<h{len(m.group(1))}>{inline(m.group(2).strip(), resolve)}</h{len(m.group(1))}>")
            i += 1
        elif l.lstrip().startswith("|"):
            j = i
            while j < len(lines) and lines[j].lstrip().startswith("|"):
                j += 1
            if j - i < 3:
                raise Bad(f"a table needs a heading, a |---| line and a row: {l[:80]}")
            out.append(table(lines[i:j], resolve))
            i = j
        elif m := re.match(r"(- |\d+\. )", l):
            kind, items = ("ul", r"- ") if m.group(1) == "- " else ("ol", r"\d+\. ")
            found = []
            while i < len(lines) and lines[i].strip():
                if re.match(items, lines[i]):
                    found.append(re.sub("^" + items, "", lines[i]))
                elif lines[i].startswith("  "):
                    found[-1] += " " + lines[i].strip()
                else:
                    break
                i += 1
            out.append(f"<{kind}>" + "".join(f"<li>{inline(x, resolve)}</li>" for x in found) + f"</{kind}>")
        else:
            para = []
            while i < len(lines) and lines[i].strip() and not re.match(r"(#{1,6} |- |\d+\. |\||```)", lines[i]):
                para.append(lines[i].strip())
                i += 1
            out.append(f"<p>{inline(' '.join(para), resolve)}</p>")
    return "\n".join(out)


def split(path):
    """Front matter, the text above the imported part, its heading, the text below. No mark: all above."""
    m = re.match(r"---\n([\s\S]*?)\n---\n([\s\S]*)$", path.read_text())
    if not m:
        raise Bad("the file starts with --- front matter ---")
    meta, body = yaml.safe_load(m.group(1)) or {}, m.group(2)
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(meta.get("updated", ""))):
        raise Bad("front matter needs updated: YYYY-MM-DD")
    unknown = set(meta) - {"updated", "cut"}
    if unknown:
        raise Bad(f"unknown front matter: {', '.join(sorted(unknown))}")
    at = MARK.search(body)
    if not at:
        return meta, body, None, ""
    return meta, body[:at.start()], at.group(1) or "", body[at.end():]


def lint(path):
    """What a reader would trip over: numbers without a source, research wording, broken links in the text."""
    sys.path.insert(0, str(ROOT / "scripts"))
    from guard import PHRASES
    known = {e["slug"] for e in yaml.safe_load((ROOT / "content" / "entry-map.yml").read_text())["entries"]}
    topics = {h["id"] for h in yaml.safe_load((ROOT / "content" / "entry-map.yml").read_text())["hubs"]}
    said = []

    def resolve(t):
        kind, _, rest = t.partition(":")
        slug = rest.partition("#")[0]
        if kind == "entry" and slug not in known:
            said.append(f"no entry {slug}")
        if kind == "topic" and slug not in topics:
            said.append(f"no topic {slug}")
        return "#"
    meta, above, _, below = split(path)
    page = "\n".join(render(part, resolve, lambda c: f'<p>{html.escape(c["title"])} {html.escape(c.get("note", ""))} <a class="ext" href="{c["url"]}">x</a></p>') for part in (above, below))
    text = html.unescape(re.sub(r"<[^>]+>", " ", page))
    for pat in PHRASES:
        for m in re.finditer(pat, text, 0 if pat == "Still unknown" else re.I):
            said.append(f"research wording {m.group(0)!r}: ...{text[max(0, m.start() - 40):m.end() + 40].strip()}...")
    for part in re.split(r"(?=<h2>)", page):
        head = html.unescape(re.sub(r"<[^>]+>", "", (re.search(r"<h2>([\s\S]*?)</h2>", part) or [0, "the opening"])[1]))
        for block in re.findall(r"<(?:p|li)>[\s\S]*?</(?:p|li)>", part):
            plain = html.unescape(re.sub(r"<[^>]+>", "", block))
            if re.search(r"\d", re.sub(r"\b(19|20)\d\d\b|Type [0I]+|10\^16", "", plain)) and "<a " not in block and "Derived" not in plain:
                said.append(f"a number without a source or 'Derived' in “{head}”: {plain[:110]}")
        if "<table>" in part and 'class="ext"' not in part:
            said.append(f"a table without a source in “{head}”")
    return said, len(text.split()), len(set(re.findall(r'class="ext" href="([^"]+)"', page)))


if __name__ == "__main__":
    bad = 0
    for name in sys.argv[1:] or sorted(MORE.glob("*.md")):
        try:
            said, words, sources = lint(Path(name))
        except (Bad, yaml.YAMLError) as e:
            said, words, sources = [str(e)], 0, 0
        bad += len(said)
        print(f"{Path(name).name}: {words} words, {sources} sources" + "".join(f"\n  - {s}" for s in said))
    sys.exit(1 if bad else 0)
