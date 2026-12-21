#!/usr/bin/env python3
"""Build the option B preview: deck landing + knowledge base.

Usage: SITE_BASE=/kb/ python3 scripts/build_site.py
Runs the importer first, renders every page into dist/, writes the search index,
then runs the guard (scripts/guard.py). The build fails if the guard fails.
"""
import html, json, os, re, shutil, subprocess, sys
from pathlib import Path
from urllib.parse import urlparse
import yaml

ROOT = Path(__file__).resolve().parent.parent
BASE = os.environ.get("SITE_BASE", "/kb/")
if not BASE.endswith("/"):
    BASE += "/"
DIST = ROOT / "dist"
ENTRIES = ROOT / "content" / "entries"

def u(path=""):
    return BASE + path.lstrip("/")

def esc(s):
    return html.escape(str(s), quote=True)

def text_of(h):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", h))).strip()

def slugify(s):
    s = html.unescape(re.sub(r"<[^>]+>", "", s)).lower()
    s = re.sub(r"[^\w\s-]", "", s).strip()
    return re.sub(r"[\s_]+", "-", s) or "section"

MATURITY_LEVEL = {"theory": 1, "research": 2, "prototype": 3, "production": 4}
MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

def fmt_date(d):
    m = re.match(r"(\d{4})-(\d{2})-(\d{2})", str(d))
    if not m:
        return str(d)
    return f"{int(m.group(3))} {MONTHS[int(m.group(2)) - 1]} {m.group(1)}"

LOGO = '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><circle cx="16" cy="16" r="6" fill="#ffb65c"/><ellipse cx="16" cy="16" rx="14" ry="5" transform="rotate(-22 16 16)" fill="none" stroke="#9fd6ff" stroke-width="1.3"/></svg>'

NAV = [("Briefing", ""), ("Topics", "topics/"), ("Guides", "guides/"), ("Data", "data/"), ("What's new", "whats-new/"), ("Glossary", "glossary/")]

def layout(title, body, current="", description=""):
    parts = []
    for n, p in NAV:
        cur = ' aria-current="page"' if current == p else ""
        parts.append(f'<a href="{u(p)}"{cur}>{esc(n)}</a>')
    nav = "".join(parts)
    nav += '<button type="button" class="searchbtn" data-search-open aria-label="Search (press /)">⌕ search &nbsp;/</button>'
    desc = f'<meta name="description" content="{esc(description)}">' if description else ""
    return f"""<!DOCTYPE html>
<html lang="en" data-base="{BASE}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)} — kardashev.now</title>{desc}
<link rel="icon" href="{u('favicon.svg')}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@300;400;500;600&family=Inter:wght@400;500;600&family=Martian+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{u('assets/kb.css')}"></head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="brand" href="{u()}">{LOGO}Kardashev<span class="now">.now</span></a>
<nav class="main" aria-label="Main">{nav}</nav></header>
<main id="main" class="wrap">
{body}
</main>
<footer class="site"><span>Every figure links to its primary source.</span><span><a href="{u('sources/')}">Sources</a><a href="{u('about/')}">About</a><a href="{u()}">Back to the briefing</a></span></footer>
<script src="{u('assets/search.js')}" defer></script>
</body></html>
# """

def write(path, content):
    p = DIST / path
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(content)

subprocess.run([sys.executable, str(ROOT / "scripts" / "import_research.py")], check=True)
emap = yaml.safe_load((ROOT / "content" / "entry-map.yml").read_text())
hubs = emap["hubs"]
hub_by_id = {h["id"]: h for h in hubs}
entries = {}
for e in emap["entries"]:
    entries[e["slug"]] = json.loads((ENTRIES / f"{e['slug']}.json").read_text())

def entry_path(slug):
    e = entries[slug]
    return {"kb": f"kb/{slug}/", "guide": f"guides/{slug}/", "data": f"data/{slug}/"}[e["kind"]]

page_url = {}
for e in entries.values():
    page_url.setdefault(e["from"], entry_path(e["slug"]))
page_url["approaches"] = "data/approaches/"
page_url["approaches-cells"] = "data/approaches/"
page_url["approaches-systems"] = "kb/kardashev-formula/"
page_url["approaches-enabling"] = "kb/hts-conductors-and-magnets/"
page_url["where-to-point-actions"] = "guides/actions-for-people/"

LINK_TEXT = {
    "the actions page": "Where your effort counts",
    "The actions page": "Where your effort counts",
    "approaches-fission": "Fission: where the fleet stands",
    "approaches-fusion": "Fusion: worldwide survey",
    "approaches-space-solar": "Space solar survey",
    "approaches-other-throughput": "Where the added energy came from in 2025",
    "approaches-space-industry": "Space industry survey",
    "approaches-enabling": "Enabling technologies",
    "approaches-systems": "The Kardashev formula and how K is measured",
    "approaches-trajectory-risk": "Trajectory risks",
}

def rewrite_link_text(h):
    def rep(m):
        inner = m.group(2).strip()
        if inner in LINK_TEXT:
            return m.group(1) + LINK_TEXT[inner] + "</a>"
        return m.group(0)
    return re.sub(r"(<a\b[^>]*>)([\s\S]*?)</a>", rep, h)

def rewrite_links(h):
    def rep(m):
        slug, frag = m.group(1), m.group(2) or ""
        if slug in page_url:
            return f'href="{u(page_url[slug])}{frag}"'
        return 'data-dropped="1"'
    h = re.sub(r'href="/kb/read/([^/"#]+)/?(#[^"]*)?"', rep, h)
    h = re.sub(r'<a [^>]*data-dropped="1"[^>]*>([\s\S]*?)</a>', r"\1", h)
    return h

def add_heading_ids(h):
    ids, toc = set(), []
    def rep(m):
        depth, attrs, inner = m.group(1), m.group(2), m.group(3)
        attrs = re.sub(r'\s*id="[^"]*"', "", attrs)
        base = slugify(inner)
        i, k = base, 2
        while i in ids:
            i = f"{base}-{k}"; k += 1
        ids.add(i)
        if depth in ("2", "3"):
            toc.append((int(depth), i, text_of(inner)))
        return f'<h{depth} id="{i}"{attrs}>{inner}</h{depth}>'
    h = re.sub(r'<h([1-4])([^>]*)>([\s\S]*?)</h\1>', rep, h)
    return h, toc

def collect_sources(h, fm_sources):
    seen, out = set(), []
    for m in re.finditer(r'<a [^>]*href="(https?://[^"]+)"', h):
        url = html.unescape(m.group(1))
        if "github.com/aljazceru" in url:
            continue
        if url not in seen:
            seen.add(url); out.append(url)
    for s in fm_sources or []:
        if isinstance(s, str) and s.startswith("http") and s not in seen and "github.com/aljazceru" not in s:
            seen.add(s); out.append(s)
    return out

def host(url):
    try:
        return (urlparse(url).hostname or url).replace("www.", "")
    except Exception:
        return url

LINKRE = re.compile(r'href="' + re.escape(BASE) + r'(?:kb|guides|data)/([^/"]+)/')

def related_for(slug, limit=3):
    e = entries[slug]
    scores = []
    links_out = set(LINKRE.findall(e["_html"]))
    for other, o in entries.items():
        if other == slug:
            continue
        s = 0
        if other in links_out: s += 3
        if slug in set(LINKRE.findall(o["_html"])): s += 2
        if o["hub"] == e["hub"]: s += 1
        if s:
            scores.append((-s, other))
    return [o for _, o in sorted(scores)[:limit]]

for slug, e in entries.items():
    h = rewrite_link_text(rewrite_links(e["html"]))
    h, toc = add_heading_ids(h)
    e["_html"], e["_toc"] = h, toc
    e["_sources"] = collect_sources(h, e.get("sources"))
    e["_minutes"] = max(1, round(len(text_of(h).split()) / 220))

search = []

def hub_title(hid):
    return hub_by_id[hid]["title"]

def tags(e):
    return (f'<span class="tag">{esc(e["type"])}</span><a class="tag" href="{u("topics/" + e["hub"] + "/")}">{esc(hub_title(e["hub"]))}</a>'
            f'<span class="tag m-{esc(e["maturity"])}">{esc(e["maturity"])}</span>')

for slug, e in entries.items():
    if e["kind"] == "data":
        continue
    hub = hub_by_id[e["hub"]]
    section = "guides" if e["kind"] == "guide" else "kb"
    crumbs = f'<div class="crumbs"><a href="{u()}">Briefing</a> / <a href="{u("topics/")}">Topics</a> / <a href="{u("topics/" + e["hub"] + "/")}">{esc(hub["title"])}</a> / {esc(e["title"])}</div>'
    toc_links = "".join(f'<a href="#{i}">{esc(t)}</a>' for d, i, t in e["_toc"] if d == 2)
    toc = f'<nav class="toc" aria-label="Contents"><div class="lbl">Contents</div>{toc_links}</nav>' if toc_links else '<div class="toc"></div>'
    srcs = "".join(f'<li><a class="ext" href="{esc(s)}" target="_blank" rel="noreferrer">{esc(host(s))}</a></li>' for s in e["_sources"])
    rel = related_for(slug)
    rel_html = "".join(f'<a class="card" href="{u(entry_path(r))}"><span class="n">{esc(entries[r]["type"])}</span><b>{esc(entries[r]["title"])}</b><p>{esc(entries[r]["dek"])}</p></a>' for r in rel)
    lvl = MATURITY_LEVEL.get(e["maturity"], 0)
    meter = "".join('<i class="' + ("on" if i < lvl else "") + '"></i>' for i in range(4))
    kf = f'<dt>Key figure</dt><dd>{esc(e["key_figure"])}</dd>' if e.get("key_figure") else ""
    glance = f"""<aside class="side"><div class="glance"><div class="lbl">At a glance</div>
<span class="tag m-{esc(e['maturity'])}">{esc(e['maturity'])}</span><div class="meter">{meter}</div>
<dl><dt>Type</dt><dd>{esc(e['type'])}</dd><dt>Topic</dt><dd><a href="{u('topics/' + e['hub'] + '/')}">{esc(hub['title'])}</a></dd>{kf}<dt>Sources</dt><dd>{len(e['_sources'])} linked</dd><dt>Read time</dt><dd>{e['_minutes']} min</dd><dt>Updated</dt><dd>{esc(fmt_date(e['updated']))}</dd></dl>
</div></aside>"""
    body = f"""{crumbs}
<div class="entry">
{toc}
<article>
<header><div class="meta-line">{tags(e)}</div>
<h1>{esc(e['title'])}</h1>
<p class="dek">{esc(e['dek'])}</p>
<p class="meta-line"><span>Updated {esc(fmt_date(e['updated']))}</span><span>·</span><span>{e['_minutes']} min read</span></p></header>
<div class="prose">{e['_html']}</div>
<h2 id="sources">Sources</h2>
<ul class="sources-list">{srcs or '<li>Sources are linked beside each figure.</li>'}</ul>
{('<h2 id="related">Related</h2><div class="related">' + rel_html + '</div>') if rel_html else ''}
</article>
{glance}
</div>"""
    write(f"{section}/{slug}/index.html", layout(e["title"], body, "guides/" if section == "guides" else "topics/", e["dek"]))
    search.append({"title": e["title"], "dek": e["dek"], "url": entry_path(slug), "kind": e["kind"],
                   "label": e["type"], "aliases": e.get("aliases", []), "headings": [t for _, _, t in e["_toc"]],
                   "text": text_of(e["_html"])[:6000]})

def data_page(slug, title, dek, inner):
    body = f"""<div class="crumbs"><a href="{u()}">Briefing</a> / <a href="{u('data/')}">Data</a> / {esc(title)}</div>
<div class="page-head"><p class="eyebrow">Data</p><h1>{esc(title)}</h1><p class="dek">{esc(dek)}</p></div>
{inner}"""
    write(f"data/{slug}/index.html", layout(title, body, "data/", dek))

ks = entries["k-score"]
data_page("k-score", ks["title"], ks["dek"], f'<div class="prose">{ks["_html"]}</div><p><a href="{u("data/measure/")}">How we measure →</a></p>')
search.append({"title": ks["title"], "dek": ks["dek"], "url": "data/k-score/", "kind": "data", "label": "Data", "aliases": ["K-score", "tracker"], "headings": [], "text": text_of(ks["_html"])})

measure_inner = f"""<div class="prose">
<p>The briefing shows humanity's total energy supply for the latest year, averaged into continuous power, then placed on the Kardashev scale.</p>
<p>K = (log10(W) − 6) / 10, where W is power used, in watts.</p>
<p>In 2025 that supply was 600.31 exajoules, or 19.023 terawatts. On the scale, K is 0.7279. <a class="ext" href="https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf" target="_blank" rel="noreferrer">Energy Institute Statistical Review 2026 (PDF)</a></p>
<p>Type I, on this scale, is ~10^16 W. At 1.4%/yr, that is about 451 years away. The span is arithmetic from the recent growth rate. It is not a prediction of what we will do.</p>
<p>A step of 0.01 on the scale is about +4.9 terawatts, or +155 exajoules a year.</p>
<p>Electricity, counted on its own, averaged 3.67 terawatts in the same year. The briefing number is total energy, not electricity alone.</p>
</div>
<h2>Which watts count</h2>
<p>The same year can be counted in more than one way. The briefing uses total energy supply. These rows are different ways of counting the same year.</p>
<div class="tw"><table><thead><tr><th>Boundary</th><th>EJ</th><th>Average TW</th><th>K</th></tr></thead><tbody>
<tr><td>EI physical-energy-content TES, 2025</td><td>600.31</td><td>19.02</td><td>0.728</td></tr>
<tr><td>IEA primary, 2025</td><td>670</td><td>21.23</td><td>0.733</td></tr>
<tr><td>IEA final, ~470</td><td>470</td><td>14.89</td><td>0.717</td></tr>
<tr><td>IEA useful, ~275</td><td>275</td><td>8.71</td><td>0.694</td></tr>
</tbody></table></div>
<p><a href="{u('data/k-score/')}">K-score tracker →</a> · <a href="{u('kb/kardashev-formula/')}">The Kardashev formula →</a></p>"""
data_page("measure", "How we measure", "How the Kardashev number on the briefing is reached, and which watts count.", measure_inner)
search.append({"title": "How we measure", "dek": "How the Kardashev number on the briefing is reached, and which watts count.", "url": "data/measure/", "kind": "data", "label": "Data", "aliases": ["measure", "formula"], "headings": ["Which watts count"], "text": text_of(measure_inner)})

ap = entries["approaches"]
data_page("approaches", ap["title"], ap["dek"], f'<div class="prose">{ap["_html"]}</div>')
search.append({"title": ap["title"], "dek": ap["dek"], "url": "data/approaches/", "kind": "data", "label": "Data", "aliases": ["approaches", "maturity"], "headings": [t for _, _, t in ap["_toc"]], "text": text_of(ap["_html"])[:6000]})

data_cards = [("data/k-score/", "K-score tracker", ks["dek"]), ("data/measure/", "How we measure", "How the Kardashev number is reached, and which watts count."), ("data/approaches/", "Approaches map", ap["dek"])]
body = f"""<div class="crumbs"><a href="{u()}">Briefing</a> / Data</div>
<div class="page-head"><p class="eyebrow">Data</p><h1>Data</h1><p class="dek">The tracker, the measurement method and the map of every approach, with the source tables behind them.</p></div>
<div class="grid3">{"".join(f'<a class="card" href="{u(p)}"><b>{esc(t)}</b><p>{esc(d)}</p></a>' for p, t, d in data_cards)}</div>"""
write("data/index.html", layout("Data", body, "data/"))

HUB_LAYOUT = {
    "scale": [("Start here", ["energy-baseline", "growth-scenarios", "critical-path"]),
              ("What moves the climb", ["what-moves-watts", "four-questions", "trajectory-risks"]),
              ("Measurement, cost and capital", ["kardashev-formula", "cost-and-learning-curves", "capital-queues-and-build-balance"]),
              ("Data", ["k-score"])],
    "fission": [("Start here", ["fission-survey", "factory-and-crew"]),
                ("Series orders and financing", ["series-owners", "series-financing"]),
                ("Permits, lifetime and upgrades", ["licensing-cycle-times", "life-extension-and-uprates"])],
    "fusion": [("Start here", ["fusion-survey", "fusion-programmes"]),
               ("Fuel and materials", ["fusion-fuel-cycle", "high-temperature-materials"])],
    "solar-grid": [("Start here", ["solar-plus-storage", "where-2025-energy-came-from"]),
                   ("Grid and transmission", ["decade-of-solar-and-grid", "grid-and-transmission"]),
                   ("Load", ["ai-and-compute"])],
    "hydro-geo": [("Start here", ["remaining-large-hydro", "geothermal"])],
    "space": [("Start here", ["launch-cadence", "space-industry-survey"]),
              ("Space solar", ["beamed-power", "space-solar-survey"])],
    "act": [("Guides", ["actions-for-people", "actions-for-companies", "where-effort-counts"]),
            ("Trades and construction", ["nuclear-trade-placements", "construction-robotics"])],
    "approaches": [("Data", ["approaches"]),
                   ("Enabling technologies", ["hts-conductors-and-magnets", "enabling-materials-and-robotics", "ai-for-design", "storage-as-generation-unlock"])],
}

TABLE_RE = re.compile(r'<div class="table-wrap">[\s\S]*?</table></div>|<table[\s\S]*?</table>')

def comparison_for(hid):
    if hid == "fusion":
        m = TABLE_RE.search(entries["fusion-programmes"]["_html"])
        if m:
            return "Fusion programmes at a glance", m.group(0), "fusion-programmes"
    if hid == "scale":
        m = TABLE_RE.search(entries["growth-scenarios"]["_html"])
        if m:
            return "Growth rates compared", m.group(0), "growth-scenarios"
        m = TABLE_RE.search(entries["k-score"]["_html"])
        if m:
            return "K-score, 2015 to 2025", m.group(0), "k-score"
    if hid == "fission":
        rows = [
            ("Korea", "Construction permit, Shin Hanul 3 and 4", "8.68 yr", "From application on 8 January 2016 to permit on 12 September 2024."),
            ("United Kingdom", "Site licence, Sizewell C", "3.85 yr", "From application on 30 June 2020 to licence in effect on 7 May 2024. The licence does not permit nuclear-related construction."),
        ]
        trs = "".join(f"<tr><td>{esc(a)}</td><td>{esc(b)}</td><td>{esc(c)}</td><td>{esc(d)}</td></tr>" for a, b, c, d in rows)
        return "Licensing times at a glance", f'<div class="tw"><table><thead><tr><th>Country</th><th>Step</th><th>Measured time</th><th>What it covers</th></tr></thead><tbody>{trs}</tbody></table></div>', "licensing-cycle-times"
    return None

def row(slug):
    e = entries[slug]
    bid = ' id="brakes"' if slug == "trajectory-risks" else ""
    return (f'<a class="row"{bid} href="{u(entry_path(slug))}"><span class="nm">{esc(e["title"])}<small>{esc(e["dek"])}</small></span>'
            f'<span class="ty">{esc(e["type"])}</span><span><span class="tag m-{esc(e["maturity"])}">{esc(e["maturity"])}</span></span></a>')

for i, h in enumerate(hubs, 1):
    hid = h["id"]
    figs = "".join(f'<div class="fig"><b>{esc(f["value"])}</b><span>{esc(f["label"])}</span><small><a class="ext" href="{esc(f["url"])}" target="_blank" rel="noreferrer">{esc(f["source"])}</a></small></div>' for f in h.get("figures", []))
    frm = f'<span class="from">↩ From the briefing: {esc(h["from_deck"])}</span>' if h.get("from_deck") else ""
    hero = f"""<section class="hero{'' if figs else ' nof'}"><div><p class="kicker">Topic {i:02d} · {esc(h['title'])}</p><h1>{esc(h['title'])}</h1>
<p class="dek">{esc(h['question'])}</p><p>{esc(h['intro'])}</p>{frm}</div>{('<div class="figs">' + figs + '</div>') if figs else ''}</section>"""
    groups = ""
    for gname, slugs in HUB_LAYOUT[hid]:
        slugs = [s for s in slugs if s in entries]
        groups += f'<h2 class="sec-h"><span>{esc(gname)}</span><span class="count">{len(slugs)} {"entry" if len(slugs) == 1 else "entries"}</span></h2><div class="rows">{"".join(row(s) for s in slugs)}</div>'
    comp = comparison_for(hid)
    comp_html = ""
    if comp:
        title, table, src = comp
        t = table if ("table-wrap" in table or 'class="tw"' in table) else f'<div class="tw">{table}</div>'
        comp_html = f'<h2 class="sec-h"><span>{esc(title)}</span><span class="count">From <a href="{u(entry_path(src))}">{esc(entries[src]["title"])}</a></span></h2>{t}'
    rel = "".join(f'<a class="card" href="{u("topics/" + r + "/")}"><span class="n">Topic</span><b>{esc(hub_by_id[r]["title"])}</b><p>{esc(hub_by_id[r]["question"])}</p></a>' for r in h.get("related", []))
    rel_html = f'<h2>Related topics</h2><div class="grid3">{rel}</div>' if rel else ""
    body = f'<div class="crumbs"><a href="{u()}">Briefing</a> / <a href="{u("topics/")}">Topics</a> / {esc(h["title"])}</div>{hero}{groups}{comp_html}{rel_html}'
    write(f"topics/{hid}/index.html", layout(h["title"], body, "topics/", h["question"]))
    search.append({"title": h["title"], "dek": h["question"], "url": f"topics/{hid}/", "kind": "topic", "label": "Topic", "aliases": [], "headings": [], "text": h["intro"]})

cards = "".join(
    f'<a class="card" href="{u("topics/" + h["id"] + "/")}"><span class="n">{i:02d}</span><b>{esc(h["title"])}</b><p>{esc(h["question"])}</p></a>'
    for i, h in enumerate(hubs, 1))
body = f"""<div class="crumbs"><a href="{u()}">Briefing</a> / Topics</div>
<div class="page-head"><p class="eyebrow">Dig deeper</p><h1>Topics</h1><p class="dek">The briefing shows where humanity stands and what moves the climb. Here you can go deeper into each topic. Every figure links to its primary source.</p></div>
<div class="grid3">{"".join(f'<a class="card" href="{u(p)}"><span class="n">Data</span><b>{esc(t)}</b><p>{esc(d)}</p></a>' for p, t, d in data_cards)}</div>
<h2>Eight topics</h2>
<div class="grid4">{cards}</div>
<h2>Guides</h2>
<div class="rows">{"".join(row(s) for s in ["actions-for-people", "actions-for-companies", "where-effort-counts"])}</div>"""
write("topics/index.html", layout("Topics", body, "topics/"))
search.append({"title": "Topics", "dek": "All eight topics, data and guides.", "url": "topics/", "kind": "page", "label": "Page", "aliases": [], "headings": [], "text": ""})

body = f"""<div class="crumbs"><a href="{u()}">Briefing</a> / Guides</div>
<div class="page-head"><p class="eyebrow">Where you can act</p><h1>Guides</h1><p class="dek">What you can do, as a person or a company, that adds watts. Pick the guide that matches what you bring.</p></div>
<div class="rows">{"".join(row(s) for s in ["actions-for-people", "actions-for-companies", "where-effort-counts"])}</div>
<h2>Background</h2><div class="rows">{"".join(row(s) for s in ["nuclear-trade-placements", "construction-robotics", "factory-and-crew"])}</div>"""
write("guides/index.html", layout("Guides", body, "guides/"))
search.append({"title": "Guides", "dek": "Action guides for people and companies.", "url": "guides/", "kind": "page", "label": "Page", "aliases": [], "headings": [], "text": ""})

wn = yaml.safe_load((ROOT / "content" / "whats-new.yml").read_text())["items"]
items = ""
for it in sorted(wn, key=lambda x: str(x["date"]), reverse=True):
    link = f'<a href="{u(entry_path(it["entry"]))}">{esc(entries[it["entry"]]["title"])}</a>' if it.get("entry") in entries else ""
    src = f'<a class="ext" href="{esc(it["url"])}" target="_blank" rel="noreferrer">{esc(it["source"])}</a>' if it.get("url") else ""
    sep = " · " if link and src else ""
    items += f'<li><time datetime="{esc(it["date"])}">{esc(fmt_date(it["date"]))}</time><div>{esc(it["text"])}<div class="links">{link}{sep}{src}</div></div></li>'
body = f"""<div class="crumbs"><a href="{u()}">Briefing</a> / What's new</div>
<div class="page-head"><p class="eyebrow">What's new</p><h1>Latest findings</h1><p class="dek">Dated movements on the climb, newest first. Each line links the entry it touches and its source.</p></div>
<ul class="changelog">{items}</ul>"""
write("whats-new/index.html", layout("What's new", body, "whats-new/"))
search.append({"title": "What's new", "dek": "Dated findings, newest first.", "url": "whats-new/", "kind": "page", "label": "Page", "aliases": ["changelog", "news"], "headings": [], "text": " ".join(i["text"] for i in wn)})

gl = yaml.safe_load((ROOT / "content" / "glossary.yml").read_text())["terms"]
dl = ""
for t in sorted(gl, key=lambda x: x["term"].lower()):
    see = f' <a href="{u(entry_path(t["see"]))}">Read more →</a>' if t.get("see") in entries else ""
    dl += f'<dt id="{slugify(t["term"])}">{esc(t["term"])}</dt><dd>{esc(t["def"])}{see}</dd>'
    search.append({"title": t["term"], "dek": t["def"], "url": f"glossary/#{slugify(t['term'])}", "kind": "term", "label": "Glossary", "aliases": [], "headings": [], "text": t["def"]})
body = f"""<div class="crumbs"><a href="{u()}">Briefing</a> / Glossary</div>
<div class="page-head"><p class="eyebrow">Glossary</p><h1>Glossary</h1><p class="dek">Terms used across the briefing and the library.</p></div>
<dl class="glossary">{dl}</dl>"""
write("glossary/index.html", layout("Glossary", body, "glossary/"))

allsrc = {}
for slug, e in entries.items():
    for s in e["_sources"]:
        allsrc.setdefault(host(s), set()).add(slug)
rows_ = ""
for hst in sorted(allsrc):
    links = ", ".join(f'<a href="{u(entry_path(s))}">{esc(entries[s]["title"])}</a>' for s in sorted(allsrc[hst]))
    rows_ += f'<tr><td><a class="ext" href="https://{esc(hst)}" target="_blank" rel="noreferrer">{esc(hst)}</a></td><td>{links}</td></tr>'
body = f"""<div class="crumbs"><a href="{u()}">Briefing</a> / Sources</div>
<div class="page-head"><p class="eyebrow">Sources</p><h1>Sources</h1><p class="dek">{len(allsrc)} source sites are cited across the library. Each entry lists its own sources with direct links.</p></div>
<div class="tw"><table><thead><tr><th>Source site</th><th>Cited in</th></tr></thead><tbody>{rows_}</tbody></table></div>"""
write("sources/index.html", layout("Sources", body, ""))
search.append({"title": "Sources", "dek": "Every source site cited in the library.", "url": "sources/", "kind": "page", "label": "Page", "aliases": [], "headings": [], "text": ""})

body = f"""<div class="crumbs"><a href="{u()}">Briefing</a> / About</div>
<div class="page-head"><p class="eyebrow">About</p><h1>More power. Faster.</h1></div>
<div class="prose"><p>kardashev.now shows where humanity stands on the Kardashev scale, and the work that moves us up.</p>
<p>The aim is a higher growth rate of controllable, usable power, in watts. Using less energy is not the goal. Adding power is.</p>
<p>Every number on the site is measured, and each one links to its source.</p>
<p>Start with <a href="{u()}">the briefing</a>, then dig deeper into <a href="{u('topics/')}">the topics</a>. <a href="{u('data/measure/')}">How we measure</a> explains the scale.</p></div>"""
write("about/index.html", layout("About", body, ""))

body = f"""<div class="page-head"><p class="eyebrow">Not found</p><h1>This page is not here.</h1><p class="dek">Try <a href="{u('topics/')}">the topics</a>, or search the library with the search button.</p></div>"""
write("404.html", layout("Not found", body, ""))

(DIST / "assets").mkdir(parents=True, exist_ok=True)
(DIST / "assets" / "search.json").write_text(json.dumps(search, ensure_ascii=False))
shutil.copy(ROOT / "assets" / "kb.css", DIST / "assets" / "kb.css")
shutil.copy(ROOT / "assets" / "search.js", DIST / "assets" / "search.js")
for name in ["index.html", "main.js", "styles.css", "scene.js", "data.js"]:
    t = (ROOT / name).read_text()
    if name == "index.html":
        t = t.replace('data-base="/kb/"', f'data-base="{BASE}"')
    if name == "data.js":
        (DIST / name).write_text(t)
        subprocess.run(["node", str(ROOT / "scripts" / "trim_data.js"), str(DIST / name), str(DIST / name)], check=True)
        continue
    (DIST / name).write_text(t)
shutil.copy(ROOT / "assets" / "deck-kb.css", DIST / "assets" / "deck-kb.css")
if (ROOT / "favicon.svg").exists():
    shutil.copy(ROOT / "favicon.svg", DIST / "favicon.svg")
print(f"built site into {DIST} with base {BASE}")
if "--no-guard" not in sys.argv and (ROOT / "scripts" / "guard.py").exists():
    g = subprocess.run([sys.executable, str(ROOT / "scripts" / "guard.py"), str(DIST)])
    if g.returncode:
        sys.exit(g.returncode)
