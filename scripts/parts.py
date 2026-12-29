"""Shared pieces of every page: the shell with the scale line, the instruments that appear both in the
story and on the topic pages (race, rate slider, roles, bars), and those that appear in one of them."""
import hashlib
import html
import json
import math
import os
import re
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
BASE = "/" + os.environ.get("SITE_BASE", "/").strip("/") + "/"
BASE = BASE.replace("//", "/")
# Public origin used by canonicals, Open Graph, the sitemap and llms.txt.
# Local preview still serves from SITE_BASE; crawlers should see the published URL.
SITE_URL = os.environ.get("SITE_URL", "https://aljazceru.github.io/kardashev.now").rstrip("/")
SITE_NAME = "Kardashev"
OG_IMAGE = "assets/og.png"


def u(path=""):
    return BASE + path.lstrip("/")


def absu(path=""):
    return SITE_URL + "/" + path.lstrip("/")


def code(name):
    """A stylesheet or script, addressed by its content, so a browser never pairs a new page with an old one."""
    return u(f"assets/{name}?v={hashlib.sha1((ROOT / 'assets' / name).read_bytes()).hexdigest()[:8]}")


def esc(s):
    return html.escape(str(s), quote=True)


def text_of(h):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", h))).strip()


def power(s):
    """10^16 as a real superscript; everything else escaped."""
    return re.sub(r"\^(\d+)", r"<sup>\1</sup>", esc(s))


MONTHS = "January February March April May June July August September October November December".split()


def fmt_date(d, short=False):
    m = re.match(r"(\d{4})-(\d{2})-(\d{2})", str(d))
    if not m:
        return str(d)
    month = MONTHS[int(m.group(2)) - 1]
    return f"{int(m.group(3))} {month[:3] if short else month} {m.group(1)}"


# ---------- data of the story ----------
D = json.loads((ROOT / "data.json").read_text())
H = D["headline"]
EMAP = yaml.safe_load((ROOT / "content" / "entry-map.yml").read_text())
UPDATED = fmt_date(D["built"])
FAST = 7  # percent a year: the rate the story argues for

P0, Y0, T1, K0 = H["tw"] * 1e12, int(H["year"]), H["type1_w"], H["k"]
NOW = int(D["built"][:4])
LIGHTS = math.ceil(T1 / P0)


def year_of(watts, rate):
    """The year in which growth at this rate reaches this power; this year if it needs less than that."""
    return max(NOW, round(Y0 + math.log(watts / P0) / math.log(1 + rate / 100)))


# ---------- research page -> public entry ----------
PAGE_ENTRY = {}
for _e in EMAP["entries"]:
    if _e["from"] != "site":
        PAGE_ENTRY.setdefault(_e["from"], _e["slug"])
PAGE_ENTRY.update({"approaches": "approaches", "approaches-systems": "kardashev-formula",
                   "approaches-enabling": "hts-conductors-and-magnets", "where-to-point-actions": "actions-for-people"})
KIND_DIR = {"kb": "kb", "guide": "guides", "data": "data"}
ENTRY = {e["slug"]: e for e in EMAP["entries"]}


def entry_path(slug):
    return f"{KIND_DIR[ENTRY[slug]['kind']]}/{slug}/"


# ---------- evidence ----------
GRADE = {
    "checked": (4, "Verified", "Checked against the primary source."),
    "derived": (4, "Derived", "Arithmetic on verified figures, shown with its formula."),
    "extract": (3, "Extract", "Quoted from the primary source."),
    "scan": (2, "Noted", "Reported by the source."),
    "claim": (1, "Company claim", "What a company says about itself."),
}


def signal(grade):
    n, label, tip = GRADE[grade]
    return f'<span class="sig s{n}" title="{tip}"><i></i><i></i><i></i><i></i><b>{label}</b></span>'


def ext(url, label="Source"):
    return f'<a class="ext" href="{esc(url)}" rel="noopener">{esc(label)}<span class="vh"> (external)</span></a>'


def link(slug, label=None):
    return f'<a class="in" href="{u(entry_path(slug))}">{esc(label or ENTRY[slug]["title"])}</a>'


def meta(item, *slugs):
    """Signal strength, the sources, and the entries that carry the finding further."""
    out = signal(item["grade"]) if item.get("grade") else ""
    out += "".join(ext(href, name) for name, href in item.get("sources") or ([("Source", item["url"])] if item.get("url") else []))
    return f'<div class="meta">{out}{"".join(link(s) for s in slugs if s)}</div>'


# ---------- instruments ----------
def pct(v, top):
    return f"{max(0, min(1, v / top)) * 100:.2f}%"


def gauge(g, more="", tag="h3"):
    status = g["status"].replace(" ", "")
    marks = ""
    ticks = ""
    if g.get("ghost") is not None:
        ticks += f'<i class="gh" style="--x:{pct(g["ghost"], g["max"])}"></i>'
    if g.get("target") is not None:
        ticks += f'<i class="tg" style="--x:{pct(g["target"], g["max"])}"></i>'
    if g.get("ghost_label"):
        marks += f'<li>{esc(g["ghost_label"])}</li>'
    if g.get("target_label"):
        marks += f'<li class="t">{esc(g["target_label"])}</li>'
    width = pct(g["value"], g["max"]) if g["value"] / g["max"] > .01 or not g["value"] else "1%"
    return f"""<article class="gauge {status}">
<p class="status"><i></i>{esc(g["status"].capitalize())}</p>
<p class="big" style="--n:{max(3, len(g["display"]))}">{esc(g["display"])}</p><p class="unit">{esc(g["unit"])}</p>
<div class="bar"><i class="val" style="--w:{width}"></i>{ticks}</div>
<ul class="marks">{marks}</ul>
<{tag}>{esc(g["name"])}</{tag}><p class="note">{esc(g["note"])}</p>{meta(g)}{more}</article>"""


def reading(r):
    """The number a topic opens with, when there is no gauge for it."""
    return f"""<article class="gauge reading"><p class="big" style="--n:{max(3, len(r["value"]))}">{esc(r["value"])}</p>
<p class="unit">{esc(r["unit"])}</p><p class="note">{esc(r["note"])}</p>{meta(r) if r.get("grade") else ""}</article>"""


def num(v):
    return f"{v:,}"


def lanes(rows, unit):
    top, wide = max(v for _, v in rows), max(len(f"{num(v)} {unit}".strip()) for _, v in rows)
    return f'<div class="lanes" style="--vw:{max(78, round(wide * 8.7))}px">' + "".join(
        f'<div class="lane"><span class="who">{esc(l)}</span><span class="beam"><i style="--w:{pct(v, top)}"></i></span><b>{num(v)} {esc(unit)}</b></div>'
        for l, v in rows) + "</div>"


def columns(rows):
    top = max(v for _, v in rows)
    return '<div class="columns" style="--cols:%d">' % len(rows) + "".join(
        f'<div class="column"><span class="stem"><b>{num(v)}</b><i style="--h:{pct(v, top)}"></i></span><span class="who">{esc(l)}</span></div>'
        for l, v in rows) + "</div>"


def race(every=False):
    """Mean construction time by country. The climb shows a few countries, the topic page every one."""
    b = D["buildtimes"]
    shown = sorted(b["rows"] + b["rows_more"], key=lambda r: r[1]) if every else b["rows"]
    top, low = max(r[1] for r in shown), min(r[1] for r in shown)
    rows = "".join(
        f'<div class="lane{" fast" if v == low else ""}" data-v="{v}"><span class="who">{esc(who)}<small>{n} unit{"" if n == 1 else "s"}</small></span>'
        f'<span class="beam"><i style="--w:{pct(v, top)}"></i></span><b>{v} yr</b></div>' for who, v, n in shown)
    what, _, caveat = b["note"].partition(" Units completed in brackets. ")
    if every:
        caveat = b["note_all"]
    return f"""<div class="race" data-race data-top="{top}"><p class="sub">{esc(what)}</p>
<p class="race-clock"><b>{top}</b> years since first concrete</p><div class="lanes">{rows}</div>
<div class="race-foot"><p class="fine">{esc(caveat)}</p>{meta(b)}</div></div>"""


def rate_slider(result=""):
    """How fast world power grows. The years, the lights, the chart, the planet and the scale line follow it."""
    lo, hi = 0.5, 12
    marks = "".join(
        f'<button type="button" data-r="{r["rate"]}" style="--x:{(r["rate"] - lo) / (hi - lo):.4f}">{r["rate"]}%{"<small>" + esc(r["label"]) + "</small>" if r["label"] else ""}</button>'
        for r in D["rates"])
    slow = H["growth"]
    return f"""<div class="rate"><div class="rate-row"><label for="rate">Set the growth of world power</label><output id="rateOut" for="rate">{slow}% a year</output></div>
<input id="rate" type="range" min="{lo}" max="{hi}" step="0.1" value="{slow}" style="--v:{(slow - lo) / (hi - lo):.4f}">
<div class="ticks" role="group" aria-label="Preset growth rates">{marks}</div>{result}</div>"""


def trajectory():
    """The slider with the year of Type I and the way there."""
    slow = H["growth"]
    return f"""<div class="clock"><p class="pre" id="pre">At today's {slow}% a year, Type I arrives in</p>
<p class="year" id="yr">{year_of(T1, slow)}</p>
<svg class="traj" id="traj" role="img" aria-label="Kardashev score over the next 500 years at different growth rates"></svg>{rate_slider()}</div>"""


def ladder_of_power():
    """What the power is for: each step with the watts it needs. A step keeps the ones before it running."""
    out, tw = [], H["tw"]
    for s in D["steps"]:
        tw += s.get("adds", 0)
        out.append((s, T1 if s.get("type1") else tw * 1e12))
    return out


def steps():
    slow = H["growth"]
    rows = "".join(f"""<li class="step" data-w="{watts:.4e}"><h3>{esc(s["name"])}</h3><p>{esc(s["line"])}<small>{f'+{s["adds"]:.2g} TW' if s.get("adds") else f"{T1 / 1e12:,.0f} TW in all"}</small></p>
<b class="when">{year_of(watts, slow)}</b></li>""" for s, watts in ladder_of_power())
    return f'<ol class="steps">{rows}</ol>'


def child():
    """The same arithmetic, told as a life."""
    plenty = next(watts for s, watts in ladder_of_power() if s["name"] == "Plenty")
    return f'<p class="say m" id="child" data-w="{plenty:.4e}">At this pace, a child born today is {year_of(plenty, H["growth"]) - NOW} when everyone has plenty.</p>'


def tour():
    """One lap of the Earth. Where the chapter is pinned the scroll moves from place to place; elsewhere the places are a strip to swipe."""
    stops = "".join(f"""<article class="stop" data-b="{i}-{i}" data-at="{p["at"][0]},{p["at"][1]}"><p class="kicker">{esc(p["name"])}</p>
<p class="big" style="--n:{max(3, len(p["big"]))}">{esc(p["big"])}</p><p class="unit">{esc(p["unit"])}</p><p>{esc(p["body"])}</p>{meta(p, p["entry"])}</article>""" for i, p in enumerate(D["places"]))
    route = "".join(f'<button type="button">{esc(p["name"])}</button>' for p in D["places"])
    return f'<div class="tour" id="tour">{stops}</div><div class="route" id="route" role="group" aria-label="Go to a place">{route}</div>'


def switches():
    """Decisions that held the climb back, and what became of them."""
    return '<ul class="switches">' + "".join(
        f'<li><h3>{esc(b["who"])}</h3><p class="was">{esc(b["was"])}</p><i class="sw" aria-hidden="true"></i><div class="is" data-b="1"><p>{esc(b["now"])}</p>{meta(b)}</div></li>'
        for b in D["brakes"]) + "</ul>"


def lights():
    view = 2100
    m = (1 + H["growth"] / 100) ** (view - Y0)
    cells = "".join(f'<i{" class=on" if i + 1 <= m else f" class=part style=--f:{m - i:.2f}" if i < m else ""}></i>' for i in range(LIGHTS))
    years = "".join(f'<button type="button" data-y="{y}" aria-pressed="{str(y == view).lower()}">{y}</button>' for y in D["view_years"])
    return f"""<div class="lights"><div class="cells" id="cells" role="img" aria-label="{LIGHTS} lights. Each is everything humanity runs today. Type I needs all of them.">{cells}</div>
<div class="cells-cap"><div class="seg" id="years" role="group" aria-label="Year shown">{years}</div><p id="cellsCap">In {view} we would run <b>{m:.1f}</b> of them.</p></div></div>"""


ICON = {
    "hands": '<path d="M3.5 17.5h17M5.5 17.5v-1.5a6.5 6.5 0 0 1 13 0v1.5M10 10V5.8h4V10M3.5 17.5c0 1.4 1 2.2 2.4 2.2h12.2c1.4 0 2.4-.8 2.4-2.2"/>',
    "operate": '<circle cx="12" cy="12" r="1.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/>',
    "study": '<path d="M9 3h6M10 3v6.2L4.6 18.8A1.5 1.5 0 0 0 5.9 21h12.2a1.5 1.5 0 0 0 1.3-2.2L14 9.2V3M7 15h10"/>',
    "code": '<path d="M8 7.5 3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5M13.8 4.5l-3.6 15"/>',
    "found": '<path d="M12 2.5c3 2.4 4.4 5.8 4.2 10.2L14 17h-4l-2.2-4.3C7.6 8.3 9 4.9 12 2.5z"/><circle cx="12" cy="9.2" r="1.7"/>',
    "research": '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.4 15.4 5.1 5.1"/>',
}


def roles():
    """What a person can bring, and the doors that are open for it, by country."""
    labels = dict((a["who"], a["label"]) for a in D["actions"])
    tabs = "".join(
        f'<button type="button" role="tab" id="tab-{k}" aria-controls="role-{k}" aria-selected="{str(i == 0).lower()}"{"" if i == 0 else " tabindex=-1"}>'
        f'<svg viewBox="0 0 24 24" aria-hidden="true">{ICON[k]}</svg>{esc(l)}</button>' for i, (k, l) in enumerate(labels.items()))
    panels = ""
    for k, l in labels.items():
        briefs = ""
        for a in (x for x in D["actions"] if x["who"] == k):
            more = link(a["entry"]) if a["entry"] else f'<a class="in" href="{u("whats-new/#questions")}">See the open questions</a>'
            doors = "".join(f"<li><span>{esc(where)}</span>{ext(href, what)}</li>" for where, what, href in a["doors"])
            briefs += f"""<article class="brief"><h3>{esc(a["title"])}</h3><p>{esc(a["body"])}</p>
{f'<ul class="doors">{doors}</ul>' if doors else ""}<p class="to">{more}{"".join(ext(href, name) for name, href in a.get("sources", []))}</p></article>"""
        panels += f'<div class="role" role="tabpanel" id="role-{k}" aria-labelledby="tab-{k}"><p class="role-h">{esc(l)}</p>{briefs}</div>'
    return f'<div class="roles" data-roles><div class="role-tabs" role="tablist" aria-label="What you bring">{tabs}</div><div class="role-panels">{panels}</div></div>'


def avoid():
    return '<div class="avoid"><h3>Looks useful, adds little</h3><ul>' + "".join(f"<li>{esc(a)}</li>" for a in D["avoid"]) + "</ul></div>"


# ---------- the shell ----------
LOGO = ('<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="6" fill="#ffb65c"/><ellipse cx="16" cy="16" rx="14" ry="5" '
        'transform="rotate(-22 16 16)" fill="none" stroke="#9fd6ff" stroke-width="1.3"/></svg>')
NAV = [("Climb", ""), ("Topics", "topics/"), ("Act", "topics/act/"), ("What's new", "whats-new/")]
K_LOW = .7  # the scale line runs from K 0.7 to K 1


def canvas(pose, still):
    return (f'<canvas id="scene" data-pose="{pose}" data-lights="{u("assets/earth/lights.webp")}" data-land="{u("assets/earth/land.webp")}" '
            f'style="--still:url({u(f"assets/earth/{still}.webp")})" aria-hidden="true"></canvas>')


def scoped_tables(h):
    return re.sub(r"<th(?![^>]*\bscope=)", '<th scope="col"', h)


def mark_external(h):
    """Tell a screen reader that a blue link leaves the site. Skip links that already say so."""
    def rep(m):
        inner = m.group(2)
        if 'class="vh"' in inner:
            return m.group(0)
        return f'{m.group(1)}{inner}<span class="vh"> (external)</span></a>'
    return re.sub(r'(<a\b[^>]*\bclass="[^"]*\bext\b[^"]*"[^>]*>)([\s\S]*?)</a>', rep, h)


def jsonld(data):
    return '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False).replace("<", "\\u003c") + "</script>"


def structured(path, title, description, kind, updated=None, crumbs=()):
    org_id, site_id = absu("#organization"), absu("#website")
    org = {"@type": "Organization", "@id": org_id, "name": SITE_NAME, "url": absu(),
           "logo": absu("favicon.svg"), "image": absu(OG_IMAGE)}
    website = {"@type": "WebSite", "@id": site_id, "name": SITE_NAME, "url": absu(),
               "description": "Where humanity stands on the Kardashev scale, and the work that moves us up.",
               "publisher": {"@id": org_id}, "inLanguage": "en"}
    page_url = absu(path)
    graph = [org, website]
    if kind == "article":
        graph.append({
            "@type": "Article", "@id": page_url + "#article", "headline": title, "description": description,
            "url": page_url, "mainEntityOfPage": page_url, "image": absu(OG_IMAGE),
            "dateModified": str(updated or D["built"]), "inLanguage": "en",
            "author": {"@id": org_id}, "publisher": {"@id": org_id}, "isPartOf": {"@id": site_id},
        })
    elif kind == "about":
        graph.append({"@type": "AboutPage", "@id": page_url + "#page", "name": title, "description": description,
                      "url": page_url, "isPartOf": {"@id": site_id}, "about": {"@id": org_id}})
    else:
        graph.append({"@type": "WebPage", "@id": page_url + "#page", "name": title, "description": description,
                      "url": page_url, "isPartOf": {"@id": site_id}, "inLanguage": "en"})
    if crumbs:
        graph.append({
            "@type": "BreadcrumbList",
            "itemListElement": [
                {"@type": "ListItem", "position": i, "name": name, "item": absu(href)}
                for i, (name, href) in enumerate(crumbs, 1)
            ],
        })
    return {"@context": "https://schema.org", "@graph": graph}


def page(title, body, current=None, description="", cls="", path="", kind="website", updated=None, crumbs=(), noindex=False):
    nav = "".join(f'<a href="{u(p)}"{" aria-current=page" if current == p else ""}>{esc(n)}</a>' for n, p in NAV)
    climb = json.dumps({"tw": H["tw"], "k": K0, "growth": H["growth"], "year": Y0, "now": NOW, "type1": T1, "fast": FAST, "low": K_LOW})
    legend = "".join(f"<li>{signal(g)}<span>{tip}</span></li>" for g, (_, _, tip) in GRADE.items())
    here = f"{(K0 - K_LOW) / (1 - K_LOW):.4f}"
    full = title if title.startswith("Kardashev") else f"{title} · Kardashev"
    body = mark_external(scoped_tables(body))
    canon = absu(path)
    image = absu(OG_IMAGE)
    og_type = "article" if kind == "article" else "website"
    robots = "noindex,follow" if noindex else "index,follow"
    ld = jsonld(structured(path, full, description, kind, updated, crumbs))
    k_label = f"World power {H['tw']} terawatts, Kardashev score {K0}. The scale runs from K 0.7 to Type I."
    return f"""<!DOCTYPE html>
<html lang="en" data-base="{BASE}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(full)}</title><meta name="description" content="{esc(description)}"><meta name="theme-color" content="#02030a">
<meta name="robots" content="{robots}"><link rel="canonical" href="{esc(canon)}">
<link rel="describedby" href="{esc(absu("llms.txt"))}" type="text/plain">
<meta property="og:site_name" content="{SITE_NAME}"><meta property="og:locale" content="en_US">
<meta property="og:title" content="{esc(full)}"><meta property="og:description" content="{esc(description)}">
<meta property="og:type" content="{og_type}"><meta property="og:url" content="{esc(canon)}">
<meta property="og:image" content="{esc(image)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Earth at night, with Kardashev: the climb to Type I.">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{esc(full)}">
<meta name="twitter:description" content="{esc(description)}"><meta name="twitter:image" content="{esc(image)}">
<meta name="twitter:image:alt" content="Earth at night, with Kardashev: the climb to Type I.">
{ld}
<link rel="icon" href="{u("favicon.svg")}">
<link rel="preload" href="{u("assets/fonts/unbounded.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{u("assets/fonts/inter.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{code("site.css")}"><script>document.documentElement.classList.add('js')</script></head>
<body class="{cls}"><a class="skip" href="#main">Skip to content</a>
<header class="hud"><a class="brand" href="{u()}" aria-label="Kardashev, home">{LOGO}<span>Kardashev</span></a>
<nav aria-label="Main">{nav}</nav>
<button type="button" class="find" data-search aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true">{ICON["research"]}</svg><span>Search</span><kbd>/</kbd></button>
<div class="kline" id="kline" style="--k:{here}" role="img" aria-label="{esc(k_label)}"><i></i><span class="k-mark"><b id="hudW">{H["tw"]} TW</b> <span id="hudK">K {K0}</span></span><span class="k-end">Type I</span></div></header>
{body}
<footer class="site"><div class="foot"><div><p class="foot-h">Every figure links to its primary source and shows how far it has been checked.</p>
<ul class="legend">{legend}</ul></div>
<div><nav aria-label="Reference"><a href="{u("data/k-score/")}">K-score tracker</a><a href="{u("data/measure/")}">How we measure</a><a href="{u("glossary/")}">Glossary</a><a href="{u("sources/")}">Sources</a><a href="{u("about/")}">About</a></nav>
<p>Figures updated {UPDATED}. Earth at night: NASA Black Marble 2016 and Blue Marble.</p></div></div></footer>
<script type="application/json" id="climb">{climb}</script>
{f'<script src="{code("scene.js")}"></script>' if "<canvas" in body else ""}<script src="{code("site.js")}"></script><script src="{code("search.js")}" defer></script>
</body></html>
"""
