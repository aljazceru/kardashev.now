"""Shared pieces of every page: the shell with the scale line, and the instruments that appear both
in the briefing and on the topic pages (gauge, race, rate control, roles, bars)."""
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


def u(path=""):
    return BASE + path.lstrip("/")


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


# ---------- data of the briefing ----------
D = json.loads((ROOT / "data.json").read_text())
H = D["headline"]
EMAP = yaml.safe_load((ROOT / "content" / "entry-map.yml").read_text())
UPDATED = fmt_date(D["built"])
FAST = 7  # percent a year: the rate the briefing argues for

P0, Y0, T1, K0 = H["tw"] * 1e12, int(H["year"]), H["type1_w"], H["k"]
LIGHTS = math.ceil(T1 / P0)


def arrival(rate):
    return round(Y0 + math.log(T1 / P0) / math.log(1 + rate / 100))


# ---------- research page -> public entry ----------
PAGE_ENTRY = {}
for _e in EMAP["entries"]:
    PAGE_ENTRY.setdefault(_e["from"], _e["slug"])
PAGE_ENTRY.update({"approaches": "approaches", "approaches-systems": "kardashev-formula",
                   "approaches-enabling": "hts-conductors-and-magnets", "where-to-point-actions": "actions-for-people"})
KIND_DIR = {"kb": "kb", "guide": "guides", "data": "data"}
ENTRY = {e["slug"]: e for e in EMAP["entries"]}


def entry_path(slug):
    return f"{KIND_DIR[ENTRY[slug]['kind']]}/{slug}/"


# Figures whose research page was split, or whose topic sits in another entry, name their entry here.
FIGURE_ENTRY = {
    "Years of paperwork before concrete": "licensing-cycle-times",
    "Enrichment is coming back": "fission-survey",
    "Capital is flowing into fusion": "fusion-programmes",
    "A 20 tesla superconducting magnet": "fusion-programmes",
    "Plasma held for 1,066 seconds": "fusion-survey",
}


def entry_of(item):
    if item.get("title") in FIGURE_ENTRY:
        return FIGURE_ENTRY[item["title"]]
    m = re.match(r"wiki/pages/(.+)\.md$", item.get("page") or "")
    return PAGE_ENTRY.get(m.group(1)) if m else None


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
    return f'<a class="ext" href="{esc(url)}" rel="noopener">{esc(label)}</a>'


def link(slug, label=None):
    return f'<a class="in" href="{u(entry_path(slug))}">{esc(label or ENTRY[slug]["title"])}</a>'


def meta(item, *slugs):
    """Signal strength, source, and the entries that carry the finding further."""
    out = signal(item["grade"]) if item.get("grade") else ""
    if item.get("url"):
        out += ext(item["url"])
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
    """The number a topic opens with, when the briefing has no gauge for it."""
    return f"""<article class="gauge reading"><p class="big" style="--n:{max(3, len(r["value"]))}">{esc(r["value"])}</p>
<p class="unit">{esc(r["unit"])}</p><p class="note">{esc(r["note"])}</p>{meta(r) if r.get("grade") else ""}</article>"""


def num(v):
    return f"{v:,}"


def lanes(rows, unit):
    top = max(v for _, v in rows)
    return '<div class="lanes">' + "".join(
        f'<div class="lane"><span class="who">{esc(l)}</span><span class="beam"><i style="--w:{pct(v, top)}"></i></span><b>{num(v)} {esc(unit)}</b></div>'
        for l, v in rows) + "</div>"


def columns(rows):
    top = max(v for _, v in rows)
    return '<div class="columns" style="--cols:%d">' % len(rows) + "".join(
        f'<div class="column"><span class="stem"><b>{num(v)}</b><i style="--h:{pct(v, top)}"></i></span><span class="who">{esc(l)}</span></div>'
        for l, v in rows) + "</div>"


def race():
    b = D["buildtimes"]
    top, low = max(r[1] for r in b["rows"]), min(r[1] for r in b["rows"])
    rows = "".join(
        f'<div class="lane{" fast" if v == low else " slow" if v == top else ""}" data-v="{v}"><span class="who">{esc(who)}<small>{n} unit{"" if n == 1 else "s"}</small></span>'
        f'<span class="beam"><i style="--w:{pct(v, top)}"></i></span><b>{v} yr</b></div>' for who, v, n in b["rows"])
    what, _, caveat = b["note"].partition(" Units completed in brackets. ")
    return f"""<div class="race" data-race data-top="{top}"><p class="sub">{esc(what)}</p>
<p class="race-clock"><b>{top}</b> years since first concrete</p><div class="lanes">{rows}</div>
<p class="fine">{esc(caveat)}</p>{meta(b)}</div>"""


def rate_control(chart=False):
    """The growth-rate slider. It moves the year, the lights or the chart, the planet and the scale line."""
    lo, hi = 0.5, 12
    marks = "".join(
        f'<button type="button" data-r="{r["rate"]}" style="--x:{(r["rate"] - lo) / (hi - lo):.4f}">{r["rate"]}%{"<small>" + esc(r["label"]) + "</small>" if r["label"] else ""}</button>'
        for r in D["rates"])
    slow = H["growth"]
    traj = '<svg class="traj" id="traj" role="img" aria-label="Kardashev score over the next 500 years at different growth rates"></svg>' if chart else ""
    return f"""<div class="clock" data-clock>
<p class="pre" id="pre">At today's {slow}% a year, Type I arrives in</p>
<p class="year" id="yr">{arrival(slow)}</p>{traj}
<div class="rate"><div class="rate-row"><label for="rate">Set the growth of world power</label><output id="rateOut" for="rate">{slow}% a year</output></div>
<input id="rate" type="range" min="{lo}" max="{hi}" step="0.1" value="{slow}" style="--v:{(slow - lo) / (hi - lo):.4f}">
<div class="ticks" role="group" aria-label="Preset growth rates">{marks}</div></div></div>"""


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
ROLE_ENTRY = {"found": "actions-for-companies", "hands": "nuclear-trade-placements"}


def roles():
    labels = dict((a["who"], a["label"]) for a in D["actions"])
    tabs = "".join(
        f'<button type="button" role="tab" id="tab-{k}" aria-controls="role-{k}" aria-selected="{str(i == 0).lower()}"{"" if i == 0 else " tabindex=-1"}>'
        f'<svg viewBox="0 0 24 24" aria-hidden="true">{ICON[k]}</svg>{esc(l)}</button>' for i, (k, l) in enumerate(labels.items()))
    panels = ""
    for k, l in labels.items():
        briefs = ""
        for a in (x for x in D["actions"] if x["who"] == k):
            more = (f'<a class="in" href="{u("whats-new/#questions")}">See the open questions</a>' if k == "research"
                    else link(ROLE_ENTRY.get(k, "actions-for-people")))
            step = f'<a class="cta" href="{esc(a["url"])}" rel="noopener">First step</a>' if a["url"] else ""
            briefs += f"""<article class="brief"><h3>{esc(a["title"])}</h3><p>{esc(a["body"])}</p>
<dl><div><dt>Why it matters</dt><dd>{esc(a["fact"])}</dd></div><div><dt>Time to first contribution</dt><dd>{esc(a["time"])}</dd></div></dl>
<p class="brief-go">{step}{more}</p></article>"""
        panels += f'<div class="role" role="tabpanel" id="role-{k}" aria-labelledby="tab-{k}"><p class="role-h">{esc(l)}</p>{briefs}</div>'
    return f'<div class="roles" data-roles><div class="role-tabs" role="tablist" aria-label="What you bring">{tabs}</div><div class="role-panels">{panels}</div></div>'


def avoid():
    return '<div class="avoid"><h3>Looks useful, adds little</h3><ul>' + "".join(f"<li>{esc(a)}</li>" for a in D["avoid"]) + "</ul></div>"


# ---------- the shell ----------
LOGO = ('<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="6" fill="#ffb65c"/><ellipse cx="16" cy="16" rx="14" ry="5" '
        'transform="rotate(-22 16 16)" fill="none" stroke="#9fd6ff" stroke-width="1.3"/></svg>')
NAV = [("Briefing", ""), ("Topics", "topics/"), ("Act", "topics/act/"), ("What's new", "whats-new/")]
K_LOW = .7  # the scale line runs from K 0.7 to K 1


def canvas(pose, still):
    return (f'<canvas id="scene" data-pose="{pose}" data-lights="{u("assets/earth/lights.webp")}" data-land="{u("assets/earth/land.webp")}" '
            f'style="--still:url({u(f"assets/earth/{still}.webp")})" aria-hidden="true"></canvas>')


def page(title, body, current=None, description="", cls=""):
    nav = "".join(f'<a href="{u(p)}"{" aria-current=page" if current == p else ""}>{esc(n)}</a>' for n, p in NAV)
    climb = json.dumps({"tw": H["tw"], "k": K0, "growth": H["growth"], "year": Y0, "type1": T1, "fast": FAST, "low": K_LOW})
    legend = "".join(f"<li>{signal(g)}<span>{tip}</span></li>" for g, (_, _, tip) in GRADE.items())
    here = f"{(K0 - K_LOW) / (1 - K_LOW):.4f}"
    full = title if title.startswith("Kardashev") else f"{title} · Kardashev"
    return f"""<!DOCTYPE html>
<html lang="en" data-base="{BASE}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(full)}</title><meta name="description" content="{esc(description)}"><meta name="theme-color" content="#02030a">
<meta property="og:title" content="{esc(full)}"><meta property="og:description" content="{esc(description)}"><meta property="og:type" content="website">
<link rel="icon" href="{u("favicon.svg")}">
<link rel="preload" href="{u("assets/fonts/unbounded.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{u("assets/fonts/inter.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{u("assets/site.css")}"><script>document.documentElement.classList.add('js')</script></head>
<body class="{cls}"><a class="skip" href="#main">Skip to content</a>
<header class="hud"><a class="brand" href="{u()}" aria-label="Kardashev, home">{LOGO}<span>Kardashev</span></a>
<nav aria-label="Main">{nav}</nav>
<button type="button" class="find" data-search aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true">{ICON["research"]}</svg><span>Search</span><kbd>/</kbd></button>
<div class="kline" id="kline" style="--k:{here}"><i></i><span class="k-mark"><b id="hudW">{H["tw"]} TW</b> <span id="hudK">K {K0}</span></span><span class="k-end">Type I</span></div></header>
{body}
<footer class="site"><div class="foot"><div><p class="foot-h">Every figure links to its primary source and shows how far it has been checked.</p>
<ul class="legend">{legend}</ul></div>
<div><nav aria-label="Reference"><a href="{u("data/k-score/")}">K-score tracker</a><a href="{u("data/measure/")}">How we measure</a><a href="{u("glossary/")}">Glossary</a><a href="{u("sources/")}">Sources</a><a href="{u("about/")}">About</a></nav>
<p>Figures updated {UPDATED}. Earth at night: NASA Black Marble 2016 and Blue Marble.</p></div></div></footer>
<script type="application/json" id="climb">{climb}</script>
{f'<script src="{u("assets/scene.js")}"></script>' if "<canvas" in body else ""}<script src="{u("assets/site.js")}"></script><script src="{u("assets/search.js")}" defer></script>
</body></html>
"""
