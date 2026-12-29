#!/usr/bin/env python3
"""Build the site into dist/: the climb, the topics and every entry, from one set of parts.

  python3 scripts/build_site.py                  # serve dist/ at /
  SITE_BASE=/new/ python3 scripts/build_site.py  # serve dist/ under a subpath
  KARDASHEV_RESEARCH=../kardashev-research python3 scripts/build_site.py  # re-import the entries first

The build fails when a leading figure is no longer in its entry, when an internal link is broken,
or when the guard (scripts/guard.py) finds internal research wording.
"""
import json
import os
import re
import shutil
import subprocess
import sys
from urllib.parse import urlparse

import yaml

from parts import (BASE, D, EMAP, ENTRY, H, LIGHTS, PAGE_ENTRY, ROOT, SITE_URL, T1, absu, avoid, canvas, columns, entry_path, esc, ext, fmt_date, gauge,
                   ladder_of_power, lanes, lights, link, page, power, race, reading, roles, signal, text_of, trajectory, u)
from more import MORE, Bad, render, split
from story import CHAPTERS, spelled, story

DIST = ROOT / "dist"
CONTENT = ROOT / "content"


def load(name):
    return yaml.safe_load((CONTENT / name).read_text())


if os.environ.get("KARDASHEV_RESEARCH"):
    subprocess.run([sys.executable, str(ROOT / "scripts" / "import_research.py")], check=True)

HUBS = EMAP["hubs"]
HUB = {h["id"]: h for h in HUBS}
FIGURES = load("figures.yml")
search, problems = [], []


def load_entry(slug):
    """The imported text and what the map says about it. An entry written for the site has no imported text."""
    e, p = {"html": "", "sources": [], "updated": ""}, CONTENT / "entries" / f"{slug}.json"
    if ENTRY[slug]["from"] != "site":
        e.update(json.loads(p.read_text()))
    e.update(ENTRY[slug])
    return e


entries = {s: load_entry(s) for s in ENTRY}

# ---------- entry text ----------
LINK_TEXT = {
    "the actions page": "Where your effort counts", "The actions page": "Where your effort counts",
    "approaches-fission": "Fission: where the fleet stands", "approaches-fusion": "Fusion: worldwide survey",
    "approaches-space-solar": "Space solar survey", "approaches-other-throughput": "Where the added energy came from in 2025",
    "approaches-space-industry": "Space industry survey", "approaches-enabling": "Enabling technologies",
    "approaches-systems": "The Kardashev formula and how K is measured", "approaches-trajectory-risk": "Trajectory risks",
}
LADDER = ["theory", "research", "prototype", "production"]
STAGE = {"theory": "Idea", "research": "Research", "prototype": "Prototype", "production": "Running"}


def ladder(m, label=True):
    n = LADDER.index(m) + 1
    rungs = "<i class=on></i>" * n + "<i></i>" * (4 - n)
    return f'<span class="ladder {m}">{rungs}{f"<b>{STAGE[m]}</b>" if label else ""}</span>'


def host(url):
    return (urlparse(url).hostname or url).replace("www.", "")


def clean_links(h):
    def rep(m):
        attrs, slug, frag, inner = m.group(1), m.group(2), m.group(3) or "", m.group(4)
        target = PAGE_ENTRY.get(slug)
        label = LINK_TEXT.get(inner.strip(), inner)
        return f'<a class="in" href="{u(entry_path(target))}{frag}">{label}</a>' if target else label
    h = re.sub(r'<a ([^>]*)href="/kb/read/([^/"#]+)/?(#[^"]*)?"[^>]*>([\s\S]*?)</a>', rep, h)
    return re.sub(r"(<a [^>]*>)(https?://[^<]+)</a>", lambda m: f"{m.group(1)}{host(m.group(2))}</a>", h)  # a bare address reads as its site


def level(h):
    """A survey starts with its findings one level down; without a section above them they are sections."""
    first = h.find("<h2")
    head, rest = (h, "") if first < 0 else (h[:first], h[first:])
    return re.sub(r"<(/?)h3\b", r"<\1h2", head) + rest


def findings(h):
    """Survey pages list each finding as a bullet list: figure, facts, source. Set them as findings."""
    def rep(m):
        items = re.findall(r"<li>([\s\S]*?)</li>", m.group(3))
        if not re.fullmatch(r"<strong>[\s\S]*</strong>", items[0].strip()):
            return m.group(0)
        q, rest = items[0].strip()[8:-9], items[1:]
        src = [i for i in rest if 'class="src-label"' in i]
        body = "".join(f"<p>{i}</p>" for i in rest if i not in src)
        return f'<section class="finding">{m.group(1)}<p class="q">{q}</p>{body}{"".join(f"<p class=src>{i}</p>" for i in src)}</section>'
    return re.sub(r"(<h([23])[^>]*>(?:(?!</h[23]>)[\s\S])*</h\2>)\s*<ul>((?:(?!</?ul>)[\s\S])*)</ul>", rep, h)


def slugify(s):
    return re.sub(r"[\s_]+", "-", re.sub(r"[^\w\s-]", "", text_of(s)).strip().lower()) or "section"


def add_ids(h):
    seen, toc = {}, []
    def rep(m):
        depth, inner = m.group(1), m.group(3)
        i = slugify(inner)
        seen[i] = seen.get(i, 0) + 1
        if seen[i] > 1:
            i += f"-{seen[i]}"
        toc.append((int(depth), i, text_of(inner)))
        return f'<h{depth} id="{i}">{inner}</h{depth}>'
    return re.sub(r"<h([2-4])([^>]*)>([\s\S]*?)</h\1>", rep, h), toc


def cited(h, extra):
    """Every source once: its link text beside the figure, and its host."""
    out = {}
    for url, label in re.findall(r'<a class="ext" href="([^"]+)"[^>]*>([\s\S]*?)</a>', h):
        label = text_of(label)
        if url not in out or out[url] == host(url):
            out[url] = label
    for url in extra or []:
        if url.startswith("http") and "github.com/aljazceru" not in url:
            out.setdefault(esc(url), host(url))
    return out


def grade_tables(h):
    """In the approaches map, the maturity column starts with its rung on the ladder."""
    def rep(m):
        t = text_of(m.group(2)).lower()
        rung = next((r for r in LADDER if t.startswith(r)), None)
        return f"{m.group(1)}<td>{ladder(rung, False)} {m.group(2)}</td>" if rung else m.group(0)
    return re.sub(r"(<tr><td>[\s\S]*?</td>)<td>([\s\S]*?)</td>", rep, h)


def cut(h, titles, slug):
    """Leave out imported sections that the site's own text replaces."""
    for title in titles:
        heads = list(re.finditer(r"<h([23])[^>]*>([\s\S]*?)</h\1>", h))
        at = next((i for i, m in enumerate(heads) if text_of(m.group(2)) == title), None)
        if at is None:
            problems.append(f"content/more/{slug}.md: no imported section to cut: {title}")
            continue
        end = next((m.start() for m in heads[at + 1:] if m.group(1) <= heads[at].group(1)), len(h))
        h = h[:heads[at].start()] + h[end:]
    return h


def inside(target):
    """[text](entry:slug#id), (topic:id) and (page:path) in the site's own text."""
    kind, _, rest = target.partition(":")
    slug, _, frag = rest.partition("#")
    if kind == "entry" and slug not in ENTRY or kind == "topic" and slug not in HUB:
        raise Bad(f"no {kind} {slug}")
    path = entry_path(slug) if kind == "entry" else f"topics/{slug}/" if kind == "topic" else slug
    return u(path) + (f"#{frag}" if frag else "")


def draw(c):
    """A chart inside an entry, from the same parts as the ones on the topic pages."""
    bars = columns(c["rows"]) if c["kind"] == "columns" else lanes(c["rows"], c.get("unit", ""))
    note = f'<p class="sub">{esc(c["note"])}</p>' if c.get("note") else ""
    return (f'<figure class="chart is-{c["kind"]}"><figcaption>{esc(c["title"])}</figcaption>{note}{bars}'
            f'<div class="meta">{ext(c["url"], c["source"])}</div></figure>')


def compose(slug, e):
    """Imported text with the site's own text around it."""
    h, p = level(clean_links(e["html"])), MORE / f"{slug}.md"
    if not p.exists():
        if not h:
            problems.append(f"{slug}: written for the site, but content/more/{slug}.md is missing")
        return findings(h)
    try:
        meta, above, title, below = split(p)
        if title is None and h:
            problems.append(f"content/more/{slug}.md: say where the imported text goes, with %% research %%")
        h = findings(cut(h, meta.get("cut") or [], slug))
        e["updated"] = max(str(e["updated"]), str(meta["updated"]))
        head = f"<h2>{esc(title)}</h2>" if title and h.strip() else ""
        return "\n".join([render(above, inside, draw), head, h, render(below, inside, draw)])
    except Bad as x:
        problems.append(f"content/more/{slug}.md: {x}")
        return h


for slug, e in entries.items():
    h = compose(slug, e)
    text = text_of(h)
    if slug in FIGURES:
        e["figure"] = FIGURES[slug]
        if FIGURES[slug]["proof"] not in text:
            problems.append(f"figures.yml: {slug} no longer says: {FIGURES[slug]['proof']}")
    e["text"] = text
    h, e["toc"] = add_ids(h)
    e["body"] = re.sub(r"10\^(-?\d+)", r"10<sup>\1</sup>", h)
    e["cited"] = cited(h, e.get("sources"))
    e["minutes"] = max(1, round(len(text.split()) / 220))

for h in HUBS:
    for p in h["chart"].get("proof", []):
        slug, quote = (h["chart"]["entry"], p) if isinstance(p, str) else next(iter(p.items()))
        if quote not in entries[slug]["text"]:
            problems.append(f"entry-map.yml: chart of {h['id']}: {slug} no longer says: {quote}")

# The approaches map by maturity: every table of the page whose first column is headed Path.
PATHS = {r: [] for r in LADDER}
for table in re.findall(r"<table[\s\S]*?</table>", entries["approaches"]["body"]):
    if text_of(table).split()[0] != "Path":
        continue
    for name, stage in re.findall(r"<tr><td[^>]*>([\s\S]*?)</td><td[^>]*>([\s\S]*?)</td>", table):
        rung = next((r for r in LADDER if text_of(stage).lower().startswith(r)), None)
        if rung:
            PATHS[rung].append(text_of(name))
        else:
            problems.append(f"content/more/approaches.md: no stage for {text_of(name)}")
n_paths = sum(map(len, PATHS.values()))
entries["approaches"]["figure"] = {"value": str(n_paths), "label": "paths tracked, from idea to running plant"}
HUB["approaches"]["claim"] = HUB["approaches"]["claim"].replace("{paths}", str(n_paths))


# ---------- pages ----------
def write(path, content):
    p = DIST / path
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(content)


def index(title, dek, url, label, text="", aliases=(), headings=()):
    search.append({"title": title, "dek": dek, "url": url, "label": label, "aliases": list(aliases), "headings": list(headings), "text": text[:6000]})


def crumbs(*items, here=None):
    return ('<nav class="crumbs" aria-label="Breadcrumb">' + "".join(f'<a href="{u(p)}">{esc(n)}</a>' for n, p in items)
            + (f'<span aria-current="page">{esc(here)}</span>' if here else "") + "</nav>")


def tag(e):
    """Only what is not running yet is marked: a tag on every row would say nothing."""
    return "" if e["maturity"] == "production" else ladder(e["maturity"])


def row(slug):
    e = entries[slug]
    return (f'<li><a class="row" href="{u(entry_path(slug))}"><b class="fig">{power(e["figure"]["value"])}</b>'
            f'<span class="nm">{esc(e["title"])}<small>{esc(e["dek"])}</small></span><span class="ty">{tag(e)}{esc(e["type"])} · {e["minutes"]} min</span></a></li>')


def topics_grid(tag):
    out = ""
    for i, h in enumerate(HUBS, 1):
        rows = "".join(f'<li><a href="{u(entry_path(s))}"><b class="fig">{power(entries[s]["figure"]["value"])}</b><span>{esc(entries[s]["title"])}</span></a></li>'
                       for _, g in h["groups"] for s in g)
        out += (f'<section class="topic"><p class="n">{i:02d}</p><{tag}><a href="{u("topics/" + h["id"] + "/")}">{esc(h["title"])}</a></{tag}>'
                f'<p class="q">{esc(h["claim"])}</p><ul>{rows}</ul></section>')
    return f'<div class="topics">{out}</div>'


# the climb, with the topics index as its last chapter
body = story(topics_grid("h3"), len(entries))
write("index.html", page("Kardashev: the climb to Type I", body, "", "Every light was lit by someone. How humanity climbs from 19 terawatts to a Type I civilization, who is already doing it, and where you come in.", "is-story", path="", kind="website", crumbs=[("Climb", "")]))
IN_SCENE = {}
for cid, chunk in re.findall(r'<section class="scene [^"]*" id="(\w+)"([\s\S]*?)(?=<section class="scene|<section class="library)', body):
    for slug in ENTRY:
        if f'href="{u(entry_path(slug))}"' in chunk and cid in dict(CHAPTERS):
            IN_SCENE.setdefault(slug, []).append(cid)


def on_the_climb(ids):
    return "".join(f'<a class="in" href="{u("#" + c)}">{esc(dict(CHAPTERS)[c])}</a>' for c in ids)


# topics
def chart(h):
    c = h["chart"]
    kind = c["kind"]
    if kind == "clock":
        inner = trajectory()
    elif kind == "race":
        inner = race(every=True)
    elif kind == "roles":
        inner = roles() + avoid()
    elif kind == "table":
        inner = re.search(r'<div class="table-wrap">[\s\S]*?</table></div>', entries[c["entry"]]["body"]).group(0)
    elif kind == "board":
        inner = '<div class="board">' + "".join(
            f'<section><h3>{ladder(r)}<span>{len(PATHS[r])}</span></h3><ul>{"".join(f"<li>{esc(n)}</li>" for n in PATHS[r])}</ul></section>' for r in LADDER) + "</div>"
    else:
        inner = columns(c["rows"]) if kind == "columns" else lanes(c["rows"], c["unit"])
    note = f'<p class="sub">{esc(c["note"])}</p>' if c.get("note") else ""
    src = f'<div class="meta">{ext(c["url"]) if c.get("url") else ""}{link(c["entry"])}</div>' if c.get("entry") else ""
    more = (f'<section class="chart is-lights"><h2>Type I is {LIGHTS} of today\'s civilization</h2>'
            f'<p class="sub">Each light is everything humanity runs today. The growth rate above lights them.</p>{lights()}</section>') if kind == "clock" else ""
    return f'<section class="chart is-{kind}"><h2>{esc(c["title"])}</h2>{note}{inner}{src}</section>{more}'


GAUGES = {g["id"]: g for g in D["gauges"]}
counts = f"{len(PATHS['production'])} are running, {len(PATHS['prototype'])} are prototypes, {len(PATHS['research'])} are in research and {len(PATHS['theory'])} are still ideas."
for i, h in enumerate(HUBS, 1):
    first = gauge(GAUGES[h["gauge"]], tag="h2") if h.get("gauge") else reading(h.get("reading") or {"value": str(n_paths), "unit": "paths tracked, on Earth and in space", "note": counts})
    groups = "".join(f'<h2>{esc(n)}</h2><ul class="rows">{"".join(row(s) for s in g)}</ul>' for n, g in h["groups"])
    related = "".join(f'<li><a href="{u("topics/" + r + "/")}"><b>{esc(HUB[r]["title"])}</b><span>{esc(HUB[r]["claim"])}</span></a></li>' for r in h["related"])
    backed = f'<div class="meta">{signal("checked")}<span>{esc(h["claim_note"])}</span>{ext(h["claim_url"])}</div>' if h.get("claim_note") else ""
    body = f"""<main id="main" class="hub"><header class="hero">{canvas(h["pose"], h["id"])}<div class="hero-in"><div>{crumbs(("Topics", "topics/"), here=h["title"])}
<h1>{esc(h["claim"])}</h1>{backed}<p class="ask">{esc(h["question"])}</p><p class="lead">{esc(h["intro"])}</p>
<p class="back"><span>On the climb</span>{on_the_climb(h["scenes"])}</p></div>{first}</div><p class="place">{esc(h["place"])}</p></header>
<div class="wrap">{chart(h)}<section class="entries">{groups}</section>
<section class="related"><h2>Next to this topic</h2><ul>{related}</ul></section></div></main>"""
    topic_path = f"topics/{h['id']}/"
    write(f"{topic_path}index.html", page(h["title"], body, "topics/act/" if h["id"] == "act" else "topics/", f"{h['claim']} {h['question']}", path=topic_path,
                                        crumbs=[("Climb", ""), ("Topics", "topics/"), (h["title"], topic_path)]))
    index(h["title"], h["question"], topic_path, "Topic", h["intro"])

write("topics/index.html", page("Topics", f"""<main id="main" class="plain"><header class="head"><h1>Topics</h1>
<p class="lead">{len(entries)} entries in {len(HUBS)} topics, each led by the number it is about. Every figure links to its primary source.</p></header>{topics_grid("h2")}</main>""", "topics/", f"{len(entries)} entries in {len(HUBS)} topics, each led by the number it is about. Every figure links to its primary source.", path="topics/", crumbs=[("Climb", ""), ("Topics", "topics/")]))
index("Topics", f"All {len(HUBS)} topics and their entries.", "topics/", "Page")


# entries
def entry_page(slug):
    e, h = entries[slug], HUB[entries[slug]["hub"]]
    order = [s for _, g in h["groups"] for s in g]
    nxt = order[(order.index(slug) + 1) % len(order)]
    heads = [t for t in e["toc"] if t[0] == 2]
    if len(heads) < 4:
        heads = [t for t in e["toc"] if t[0] <= 3]
    toc = "".join(f'<li{" class=sub" if d == 3 else ""}><a href="#{i}">{esc(t)}</a></li>' for d, i, t in heads)
    sources = "".join(f'<li><a class="ext" href="{url}" rel="noopener">{esc(label)}</a>{f"<span>{esc(host(url))}</span>" if label != host(url) else ""}</li>' for url, label in e["cited"].items())
    seen = f'<div><dt>On the climb</dt><dd>{on_the_climb(IN_SCENE[slug])}</dd></div>' if slug in IN_SCENE else ""
    stage = f'<div><dt>Stage</dt><dd>{ladder(e["maturity"])}</dd></div>' if e["kind"] == "kb" and h["id"] not in ("scale", "act") else ""
    top, prose = "", e["body"]
    if slug == "k-score":
        rows = [[k["year"], round(k["tw"], 1)] for k in D["kscore"]]
        top = f'<section class="chart is-columns"><h2>Ten years of climbing</h2><p class="sub">Average world power in terawatts. On this chart the bar for Type I would be {round(H["type1_w"] / H["tw"] / 1e12)} times as tall as the last one.</p>{columns(rows)}</section>'
    if slug == "approaches":
        prose = grade_tables(prose)
    body = f"""<main id="main" class="entry" style="--still:url({u(f"assets/earth/{h['id']}.webp")})">
<header class="head">{crumbs(("Topics", "topics/"), (h["title"], f"topics/{h['id']}/"))}<h1>{esc(e["title"])}</h1><p class="lead">{esc(e["dek"])}</p></header>
<div class="cols"><nav class="toc" aria-label="Contents"><p>Contents</p><ol>{toc}</ol></nav>
<article>{top}<div class="prose">{prose}</div>
{f'<section class="sources" id="sources"><h2>Sources</h2><ol>{sources}</ol></section>' if sources else ""}
<p class="next"><span>Next in {esc(h["title"])}</span><a href="{u(entry_path(nxt))}"><b class="fig">{power(entries[nxt]["figure"]["value"])}</b>{esc(entries[nxt]["title"])}</a></p></article>
<aside class="glance"><p class="fig">{power(e["figure"]["value"])}</p><p class="fig-l">{esc(e["figure"]["label"])}</p>
<dl>{stage}<div><dt>Type</dt><dd>{esc(e["type"])}, {e["minutes"]} min</dd></div><div><dt>Updated</dt><dd>{fmt_date(e["updated"], True)}</dd></div>
{f'<div><dt>Sources</dt><dd><a class="in" href="#sources">{len(e["cited"])} linked</a></dd></div>' if sources else ""}{seen}</dl></aside></div></main>"""
    entry_url = entry_path(slug)
    doc_title = "Approaches map: every path" if slug == "approaches" else e["title"]
    write(entry_url + "index.html", page(doc_title, body, "topics/act/" if h["id"] == "act" else "topics/", e["dek"], path=entry_url, kind="article", updated=e["updated"],
                                        crumbs=[("Climb", ""), ("Topics", "topics/"), (h["title"], f"topics/{h['id']}/"), (e["title"], entry_url)]))
    index(e["title"], e["dek"], entry_url, e["type"], text_of(e["body"]), e.get("aliases", []), [t for _, _, t in e["toc"]])


for slug in entries:
    entry_page(slug)


def plain(path, title, lead, inner, current=None, cls="", crumb=(), description=None, kind="website"):
    seo_path = path[: -len("index.html")] if path.endswith("index.html") else path
    trail = [("Climb", "")] + [(n, p) for n, p in crumb] + [(title, seo_path)]
    write(path, page(title, f'<main id="main" class="plain {cls}"><header class="head">{crumbs(*crumb) if crumb else ""}<h1>{esc(title)}</h1><p class="lead">{lead}</p></header>{inner}</main>', current, description or text_of(lead), path=seo_path, kind=kind, crumbs=trail))


# how we measure
bounds = [["Primary energy, IEA", 670, 21.23, 0.733], ["Total energy supply, Energy Institute", 600.31, 19.02, 0.728], ["Final energy, IEA", 470, 14.89, 0.717], ["Useful energy, IEA", 275, 8.71, 0.694]]
table = "".join(f'<tr{" class=on" if b[1] == 600.31 else ""}><td>{b[0]}</td><td>{b[1]}</td><td>{b[2]}</td><td>{b[3]}</td></tr>' for b in bounds)
rungs = "".join(f'<tr><td>{esc(s["name"])}</td><td>{esc(s["line"])}</td><td>{power(s["how"])} {" ".join(ext(href, name) for name, href in s["sources"])}</td><td>{watts / 1e12:,.{0 if watts >= T1 else 2}f}</td></tr>'
                for s, watts in ladder_of_power())
plain("data/measure/index.html", "One number, in watts.", "How the Kardashev number is reached, and which watts count.", f"""<div class="prose">
<p class="formula">K = (log<sub>10</sub> W − 6) / 10</p>
<p>W is the power in use, in watts. We take humanity's total energy supply for the latest year and average it into continuous power.</p>
<p>In 2025 that supply was 600.31 exajoules, or 19.023 terawatts. On the scale, K is 0.7279. {ext(H["source"], "Energy Institute, Statistical Review 2026")}</p>
<p>Type I on this scale is about 10<sup>16</sup> W. At 1.4% a year it is about 451 years away. That is arithmetic from the recent growth rate, not a prediction of what we will do.</p>
<p>A step of 0.01 on the scale is about +4.9 terawatts, or +155 exajoules a year. Electricity, counted on its own, averaged 3.67 terawatts in 2025 and grows 2.8% a year.</p>
<h2>Which watts count</h2><p>The same year can be counted in more than one way. The site uses the Energy Institute's total energy supply, because it is free, yearly and covers every large country up to 2025. It leaves out firewood and other fuel that people gather themselves. That would add about 1.2 terawatts and lift K to 0.731. {link("bioenergy", "How that is counted")}</p>
<div class="table-wrap"><table class="nums"><thead><tr><th>Boundary, 2025</th><th>EJ</th><th>TW</th><th>K</th></tr></thead><tbody>{table}</tbody></table></div>
<p>{link("four-questions", "Which watts is the K-score?")} {link("kardashev-formula")} {link("k-score")}</p>
<h2 id="what-the-power-is-for">What the power is for</h2><p>The {spelled(len(D["steps"])).lower()} steps on the climb are arithmetic. Each step keeps the ones before it running, so the last column is a running total that starts at today's {H["tw"]} TW. The year beside a step is the year in which growth at the chosen rate reaches that total, counted from {H["year"]}. It says when there is enough power. It does not say that the power goes there.</p></div>
<div class="table-wrap rungs"><table><thead><tr><th>Step</th><th>What it does</th><th>How it is worked out</th><th>Total, TW</th></tr></thead><tbody>{rungs}</tbody></table></div>""", "topics/", crumb=[("Topics", "topics/"), (HUB["scale"]["title"], "topics/scale/")],
         description="How the Kardashev number is reached from world energy supply, which watts count, and what each step of power is for.")
index("How we measure", "How the Kardashev number is reached, and which watts count.", "data/measure/", "Data", "K = (log10 W − 6) / 10 watts boundary primary final useful energy", ["measure", "formula"], ["Which watts count", "What the power is for"])

# what's new, with the open questions
log = ""
for it in sorted(load("whats-new.yml")["items"], key=lambda x: str(x["date"]), reverse=True):
    log += f'<li><time datetime="{it["date"]}">{fmt_date(it["date"], True)}</time><div><p>{esc(it["text"])}</p><div class="meta">{ext(it["url"], it["source"])}{link(it["entry"])}</div></div></li>'
asked = load("questions.yml")
for q in asked["open"] + asked["answered"]:
    if q["entry"] not in ENTRY:
        problems.append(f"questions.yml: no entry {q['entry']}")


def question(q, text):
    return f'<li><p>{esc(q["q"])}</p><p class="note">{esc(text)}</p><div class="meta">{link(q["entry"])}</div></li>'


def asks(group):
    return "".join(question(q, q["settle"]) for q in asked["open"] if q["group"] == group)


n_asks = len(asked["open"])
plain("whats-new/index.html", "What's new", "Dated movements on the climb, newest first.", f"""<ul class="log">{log}</ul>
<section id="questions"><h2>{n_asks} open questions</h2><p class="lead">Nobody has published an answer that we could find. Find the primary source and the page changes.</p>
<h3>These could change which path comes first</h3><ul class="qlist">{asks("plan")}</ul>
<h3>These would sharpen a number</h3><ul class="qlist">{asks("number")}</ul></section>
<section id="answered"><h2>Settled lately</h2><ul class="qlist">{"".join(question(q, q["a"]) for q in asked["answered"])}</ul></section>""", "whats-new/",
         description="Dated movements on the climb, newest first, with the open questions nobody has settled and the ones this site has answered.")
index("What's new", "Dated movements on the climb, newest first.", "whats-new/", "Page", text_of(log), ["changelog", "news"])
index("Open questions", f"{n_asks} questions nobody has settled, and what would settle them.", "whats-new/#questions", "Page", " ".join(q["q"] for q in asked["open"]))
index("Settled questions", "Questions this site has answered, with where to read more.", "whats-new/#answered", "Page", " ".join(q["q"] + " " + q["a"] for q in asked["answered"]))

# glossary
terms = ""
for t in sorted(load("glossary.yml")["terms"], key=lambda x: x["term"].lower()):
    i = slugify(t["term"])
    terms += f'<div id="{i}"><dt>{esc(t["term"])}</dt><dd>{power(t["def"])} {link(t["see"], "Read more") if t.get("see") else ""}</dd></div>'
    index(t["term"], t["def"], f"glossary/#{i}", "Term")
plain("glossary/index.html", "Glossary", "The terms used on the climb and in the topics, from watts and the K-score to fusion, grids and launch.", f'<dl class="glossary">{terms}</dl>')
index("Glossary", "The terms used on the climb and in the topics.", "glossary/", "Page")

# sources, by site
by_host = {}
for slug, e in entries.items():
    for url in e["cited"]:
        by_host.setdefault(host(url), set()).add(slug)
hosts = "".join(f'<li><b>{esc(k)}</b>{"".join(link(s) for s in sorted(v))}</li>' for k, v in sorted(by_host.items(), key=lambda x: (-len(x[1]), x[0])))
plain("sources/index.html", "Sources", f"{len(by_host)} source sites are cited, the most used first. Each entry lists its own sources with direct links.", f'<ul class="hosts">{hosts}</ul>')
index("Sources", "Every source site cited, and where.", "sources/", "Page")

plain("about/index.html", "More power. Faster.", "This site shows where humanity stands on the Kardashev scale, and the work that moves us up.", f"""<div class="prose">
<p>The aim is a higher growth rate of controllable, usable power, in watts. Using less energy is not the goal. Adding power is.</p>
<p>Every number is measured, links to its primary source and shows how far it has been checked. <a class="in" href="{u("data/measure/")}">How we measure</a> explains the scale.</p>
<p>The Earth behind the pages is lit by data too. Its city lights come from NASA's Black Marble composite of 2016 and its land and sea from Blue Marble, both served by {ext("https://www.earthdata.nasa.gov/gibs", "NASA GIBS")}. When the planet shows more power than today, the extra light and the ring around it are an illustration.</p>
<p>Start with <a class="in" href="{u()}">the climb</a>, look through <a class="in" href="{u("topics/")}">the topics</a>, or find <a class="in" href="{u("topics/act/")}">where you can act</a>.</p></div>""", kind="about")
index("About", "Where humanity stands on the Kardashev scale, and the work that moves us up.", "about/", "Page")
write("404.html", page("Not found", f'<main id="main" class="plain"><header class="head"><h1>This page is not here.</h1><p class="lead">Try <a class="in" href="{u("topics/")}">the topics</a>, or search with the button above.</p></header></main>',
                      description="This address is not a page on Kardashev. Open the topics, or search the site.", path="404.html", noindex=True))

# ---------- assets, crawler files and checks ----------
shutil.copytree(ROOT / "assets", DIST / "assets", dirs_exist_ok=True)
shutil.copy(ROOT / "favicon.svg", DIST / "favicon.svg")
(DIST / "assets" / "search.json").write_text(json.dumps(search, ensure_ascii=False))


def public_path(rel):
    if rel == "index.html":
        return ""
    if rel.endswith("/index.html"):
        return rel[: -len("index.html")]
    return rel


def write_crawler_files():
    urls = []
    for p in sorted(DIST.rglob("*.html")):
        rel = p.relative_to(DIST).as_posix()
        if rel == "404.html":
            continue
        urls.append(absu(public_path(rel)))
    lastmod = D["built"]
    sitemap = ['<?xml version="1.0" encoding="UTF-8"?>',
               '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    sitemap += [f"  <url><loc>{esc(url)}</loc><lastmod>{lastmod}</lastmod></url>" for url in urls]
    sitemap.append("</urlset>\n")
    write("sitemap.xml", "\n".join(sitemap))
    write("robots.txt", f"User-agent: *\nAllow: /\nSitemap: {absu('sitemap.xml')}\n")
    topics = "\n".join(f"- [{h['title']}]({absu('topics/' + h['id'] + '/')}): {h['question']}" for h in HUBS)
    write("llms.txt", f"""# Kardashev

> A public site on where humanity stands on the Kardashev scale, what more power is for, who is already adding it, what holds the climb back, and where one person can move it.

Base URL: {SITE_URL}/

Humanity's total energy supply in {H["year"]} was {H["tw"]} terawatts, a Kardashev score of {H["k"]}. Type I on this scale is about 10^16 watts. Every figure links to its primary source and shows how far it has been checked. The Earth behind the pages uses NASA Black Marble and Blue Marble; light above today's power is an illustration.

The climb is the story. Topics group {len(entries)} entries. Each entry is written for reading, with contents, sources and one leading number.

## Key pages

- [The climb]({absu()}): Eight chapters from the first fire to Type I, then the index of every topic and entry.
- [Topics]({absu("topics/")}): All {len(HUBS)} topics and their entries.
- [How we measure]({absu("data/measure/")}): How K is reached, and which watts count.
- [K-score tracker]({absu("data/k-score/")}): World total energy supply from 2015 to {H["year"]}, placed on the scale.
- [Where you can act]({absu("topics/act/")}): What a person or a company can do that adds watts.
- [What's new]({absu("whats-new/")}): Dated movements, open questions and settled questions.
- [Glossary]({absu("glossary/")}): Terms used on the climb and in the topics.
- [Sources]({absu("sources/")}): Every source site cited, and where.
- [About]({absu("about/")}): What the site is for, and how the figures are checked.

## Topics

{topics}

## Optional

- [Sitemap]({absu("sitemap.xml")}): Every public page.
- [Search index]({absu("assets/search.json")}): Titles, descriptions and headings used by the site search.
""")


write_crawler_files()

ids = {}
for p in DIST.rglob("*.html"):
    ids[p] = set(re.findall(r'\bid="([^"]+)"', p.read_text()))
for p in ids:
    html_page = p.read_text()
    rel = p.relative_to(DIST).as_posix()
    desc = re.search(r'<meta name="description" content="([^"]*)"', html_page)
    if not desc or not desc.group(1).strip():
        problems.append(f"{rel}: missing meta description")
    if 'rel="canonical"' not in html_page:
        problems.append(f"{rel}: missing canonical URL")
    if 'property="og:image"' not in html_page or 'name="twitter:card"' not in html_page:
        problems.append(f"{rel}: missing social card tags")
    if "application/ld+json" not in html_page:
        problems.append(f"{rel}: missing JSON-LD")
    for href in set(re.findall(r'(?:href|src)="([^"]+)"', html_page)):
        if re.match(r"(https?|data|mailto):", href):
            continue
        path, _, frag = href.partition("#")
        target = p if not path else DIST / path[len(BASE):].partition("?")[0]
        if target.is_dir() or path.endswith("/"):
            target = target / "index.html"
        if not target.exists() or (frag and frag not in ids.get(target, ())):
            problems.append(f"{rel}: broken link {href}")
for name in ("robots.txt", "sitemap.xml", "llms.txt", "assets/og.png"):
    if not (DIST / name).exists():
        problems.append(f"missing {name}")
if problems:
    sys.exit("build failed:\n  " + "\n  ".join(problems))
print(f"{len(ids)} pages in {DIST}, served at {BASE}")
sys.exit(subprocess.run([sys.executable, str(ROOT / "scripts" / "guard.py"), str(DIST)]).returncode)
