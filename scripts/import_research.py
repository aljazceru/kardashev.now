#!/usr/bin/env python3
"""Import kardashev-research into public entries.

1. Reads a read-only checkout of kardashev-research, named in KARDASHEV_RESEARCH.
2. Renders and scrubs each mapped wiki page with the parser and distiller in tools/mixlib.
3. Splits pages into entries as content/entry-map.yml says, rewrites wiki links to site URLs.
4. Applies content/fixes.yml (hand corrections that survive re-imports).
5. Writes content/entries/<slug>.json. Entries with origin: original are never overwritten.
"""
import json, os, re, subprocess, sys, html
from pathlib import Path
import yaml

ROOT = Path(__file__).resolve().parent.parent
if not os.environ.get("KARDASHEV_RESEARCH"):
    sys.exit("Set KARDASHEV_RESEARCH to a checkout of kardashev-research.")
RESEARCH = Path(os.environ["KARDASHEV_RESEARCH"]).resolve()
DUMP = ROOT / "build-cache" / "dump"
OUT = ROOT / "content" / "entries"

def render_research():
    DUMP.mkdir(parents=True, exist_ok=True)
    env = dict(os.environ, KB_RESEARCH=str(RESEARCH), KB_DUMP=str(DUMP))
    subprocess.run(["node", "--experimental-strip-types", str(ROOT / "tools" / "dump.ts")],
                   cwd=ROOT, env=env, check=True, stderr=subprocess.DEVNULL)

def text_of(h):
    return html.unescape(re.sub(r"<[^>]+>", "", h)).strip()

BLOCK = re.compile(r"<(h[1-4])\b[^>]*>[\s\S]*?</\1>|<ul>[\s\S]*?</ul>|<ol[^>]*>[\s\S]*?</ol>|<p>[\s\S]*?</p>|<div class=\"table-wrap\">[\s\S]*?</table></div>|<blockquote>[\s\S]*?</blockquote>|<pre>[\s\S]*?</pre>|<hr />")

def blocks(body):
    return [m.group(0) for m in BLOCK.finditer(body)]

def heading(b):
    m = re.match(r"<(h[1-4])\b[^>]*>([\s\S]*?)</\1>$", b)
    return (int(m.group(1)[1]), text_of(m.group(2))) if m else None

def select(body, entry):
    bs = blocks(body)
    if not entry.get("sections") and not entry.get("sections_h2"):
        return bs
    keep, out = False, []
    if entry.get("intro"):
        for b in bs:
            if heading(b):
                break
            out.append(b)
    want3 = set(entry.get("sections") or [])
    want2 = set(entry.get("sections_h2") or [])
    tail = set(entry.get("tail_sections") or [])
    for b in bs:
        h = heading(b)
        if h:
            depth, title = h
            if depth == 3 and want3:
                keep = title in want3
            elif depth == 2:
                if title in want2 or title in tail:
                    keep = True
                elif want2 or want3:
                    keep = False
        if keep:
            out.append(b)
    return out

HEADINGS = yaml.safe_load((ROOT / "content" / "headings.yml").read_text())

def tidy_headings(h):
    """Rename slug headings, drop research-only sections, merge repeated finding headings."""
    bs = blocks(h)
    out, skip_depth, last_head = [], None, None
    for b in bs:
        hd = heading(b)
        if hd:
            depth, title = hd
            if skip_depth is not None and depth <= skip_depth:
                skip_depth = None
            title2 = HEADINGS["rename"].get(title, title)
            if skip_depth is None and title2 in HEADINGS["drop_sections"]:
                skip_depth = depth
                continue
            if skip_depth is not None:
                continue
            if title2 in HEADINGS["drop_headings"] or not title2.strip():
                continue
            if title2 == last_head:
                continue  # repeated finding heading: keep one
            last_head = title2
            b = re.sub(r"(<h[1-4]\b[^>]*>)[\s\S]*?(</h[1-4]>)", lambda m: m.group(1) + html.escape(title2, quote=False) + m.group(2), b)
            out.append(b)
            continue
        if skip_depth is not None:
            continue
        out.append(b)
    return "\n".join(out)

def apply_fix(s, find, repl):
    m = re.fullmatch(r"/(.*)/([gims]*)", find, re.S)
    if m:
        flags = re.I if "i" in m.group(2) else 0
        return re.sub(m.group(1), repl, s, flags=flags)
    return s.replace(find, repl)

def main():
    emap = yaml.safe_load((ROOT / "content" / "entry-map.yml").read_text())
    fixes = yaml.safe_load((ROOT / "content" / "fixes.yml").read_text())["fixes"]
    render_research()
    entries = emap["entries"]
    OUT.mkdir(parents=True, exist_ok=True)
    written, idle = 0, set(range(len(fixes)))
    for e in entries:
        if e["from"] == "site":
            continue  # written for the site, in content/more
        dest = OUT / f"{e['slug']}.json"
        if dest.exists():
            old = json.loads(dest.read_text())
            if old.get("origin") == "original":
                continue
        src = e["from"]
        body = (DUMP / f"{src}.html").read_text()
        meta = json.loads((DUMP / f"{src}.json").read_text())
        bs = select(body, e)
        h = "\n".join(bs)
        if e.get("sections"):
            h = re.sub(r"<(/?)h3\b", r"<\1h2", h)
            h = re.sub(r"<h2>Findings</h2>\n?", "", h)
        h, links = tidy_headings(h), list(meta["sources"])
        for i, f in enumerate(fixes):
            if f["slug"] in ("*", e["slug"]):
                was, h = h, apply_fix(h, f["find"], f["replace"])
                links = [apply_fix(x, f["find"], f["replace"]) for x in links]
                if h != was or links != meta["sources"]:
                    idle.discard(i)
        rec = {k: e[k] for k in e if k not in ("sections", "sections_h2", "tail_sections", "intro", "headings")}
        rec.update(origin="research", source=meta["rel"], updated=str(meta["updated"] or ""),
                   sources=links, html=h)
        dest.write_text(json.dumps(rec, ensure_ascii=False, indent=1))
        written += 1
    for i in sorted(idle):  # the research page has changed since the fix was written
        print(f"fixes.yml: nothing left to fix in {fixes[i]['slug']}: {fixes[i]['find'][:90]}")
    print(f"imported {written} entries from {RESEARCH}")

if __name__ == "__main__":
    main()
