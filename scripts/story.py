"""The briefing: the landing page as a run of full-screen chapters that ends in the topics index.

Each chapter is plain HTML with its figures in place. An element with data-b="n" arrives at beat n of
its chapter; data-b="a-b" shows only from beat a to b. assets/site.js moves the beats with the scroll
and the camera to the chapter's data-pose. Without JavaScript everything is simply on the page."""
import re

from parts import (D, ENTRY, FAST, H, LIGHTS, UPDATED, Y0, arrival, avoid, canvas, entry_of, esc, ext, fmt_date, gauge,
                   lights, link, meta, race, rate_control, roles, signal, u)

# Chapters in order: id, name in the chapter bar, name in the topic pages' "In the briefing" links.
CHAPTERS = [("open", "Situation"), ("clock", "The clock"), ("instruments", "Instruments"), ("race", "Build clock"),
            ("forces", "Brakes and engines"), ("gates", "Three gates"), ("you", "Your post"), ("new", "What's new"), ("library", "Topics")]
GAUGE_TOPIC = {"nuclear": ("fission", "Fission"), "solar": ("solar-grid", "Solar, storage and grid"),
               "launch": ("space", "Space and launch"), "fusion": ("fusion", "Fusion")}
GATE_ENTRIES = {1: ["series-financing", "series-owners"], 2: ["decade-of-solar-and-grid", "grid-and-transmission"], 3: ["fusion-programmes", "beamed-power"]}


def scene(cid, pose, inner, beats=1, cls=""):
    name = dict(CHAPTERS).get(cid, "")
    return f"""<section class="scene {cls}" id="{cid}" data-title="{esc(name)}" data-pose="{pose}" data-beats="{beats}" style="--beats:{beats}"><div class="stage"><div class="inner">
{inner}
</div></div></section>"""


def deeper(*slugs):
    return '<p class="deeper"><span>Dig deeper</span>' + "".join(link(s) for s in slugs) + "</p>"


def force(f):
    return f"""<li class="force"><p class="fig">{esc(f["metric"])}<small>{esc(f["unit"])}</small></p>
<div><h4>{esc(f["title"])}</h4><p>{esc(f["body"])}</p>{meta(f, entry_of(f))}</div></li>"""


def briefing(topics_html, n_entries):
    """The body of the landing page."""
    slow = H["growth"]
    order = {"climbing": 0, "stalled": 1, "not yet": 2}
    gauges = sorted(D["gauges"], key=lambda g: order[g["status"]])
    gauge_html = "".join(gauge(g, f'<p class="to"><a class="in" href="{u("topics/" + GAUGE_TOPIC[g["id"]][0] + "/")}">{GAUGE_TOPIC[g["id"]][1]}</a></p>') for g in gauges)
    gates = "".join(f"""<li class="gate" data-g="{g["rank"]}"><span class="n">{g["rank"]}</span><p class="kicker">{esc(g["when"])}</p><h3>{esc(g["title"])}</h3><p>{esc(g["body"])}</p>
<div class="meta">{"".join(link(s) for s in GATE_ENTRIES[g["rank"]])}</div></li>""" for g in D["gates"])
    watch = "".join(f'<li><time datetime="{esc(w["date"])}">{fmt_date(w["date"], short=True)}</time><div><p>{esc(w["text"])}</p>{meta(w, entry_of(w))}</div></li>' for w in D["watch"])
    asked = [q for q in questions() if q["p"] == "P2"][:5]
    n_open = len(questions())
    qs = "".join(f"<li>{esc(q['q'])}</li>" for q in asked)

    parts = [
        scene("open", "deep", f"""<div class="col">
<p class="kicker">Situation report · {UPDATED}</p>
<h1 class="say xl">We run on <span class="nb">19 <em>terawatts.</em></span></h1>
<div class="lines"><div><p class="say l" data-b="1">A Type I civilization commands 10<sup>16</sup> watts. That is <em>{LIGHTS}</em> of us.</p></div>
<div><p class="say l" data-b="2">One number decides when we get there: how fast we grow.</p></div></div>
<p class="go"><a class="cta" href="#clock">Start the climb</a><a href="#library">Browse {n_entries} entries</a><a href="#you">Find your post</a></p>
<div class="meta">{signal("checked")}<span>{H["tw"]} TW, all energy, averaged over {Y0}</span>{ext(H["source"])}</div></div>
<p class="caption"><span data-b="0-0">City lights as a satellite measured them. NASA Black Marble, 2016.</span><span data-b="1">Illustration: the same Earth at Type I. The ring stands for power that has left the ground.</span></p>""", 3, "s-open"),

        scene("clock", "nile", f"""<h2 class="sr">When does Type I arrive?</h2><div class="split">
<div>{rate_control()}<div class="meta">{signal("derived")}<span>Compound growth from {H["tw"]} TW. Arithmetic, not a forecast.</span>{ext(H["source"])}</div></div>
<div class="lights-side"><h3 class="say m">Type I is {LIGHTS} of today's civilization.</h3>
<p class="sub">Each light is everything humanity runs today.</p>{lights()}
<p class="say s" data-b="1">At {FAST}% a year Type I arrives in {arrival(FAST)}: within a lifetime, and {arrival(slow) - arrival(FAST)} years sooner.</p>{deeper("growth-scenarios", "k-score")}</div></div>""", 2, "s-clock"),

        scene("instruments", "limb", f"""<header class="intro"><h2 class="say l">Four instruments set the slope of the climb.</h2>
<p class="sub">Solar and launch are climbing. Fission is flat. Fusion has yet to make a watt.</p></header>
<div class="gauges">{gauge_html}</div>""", 1, "s-inst"),

        scene("race", "china", f"""<header class="intro"><h2 class="say l">Same machine. Different clocks.</h2></header>
{race()}
<div class="foot-line"><p class="say m">Everything slowing the climb is a rule, a decision or a habit. All of it can be changed.</p>{deeper("factory-and-crew", "licensing-cycle-times", "series-financing")}</div>""", 1, "s-race"),

        scene("forces", "europe", f"""<h2 class="sr">Brakes and engines</h2><div class="ledger">
<section class="brakes"><h3 class="say m">The brakes are decisions, not physics.</h3><ul>{"".join(force(f) for f in D["drag"])}</ul></section>
<section class="engines" data-b="1"><h3 class="say m">And the engines already work.</h3><ul>{"".join(force(f) for f in D["thrust"])}</ul></section></div>""", 2, "s-forces"),

        scene("gates", "limb", f"""<header class="intro"><h2 class="say l">Three gates between 19 terawatts and Type I.</h2>
<p class="sub">Ranked by how much each moves the growth rate of total power. The first binds today.</p></header>
<div class="road"><p class="now">Today<b>19 TW</b></p><ol>{gates}</ol><p class="then">Type I</p></div>""", 3, "s-gates"),

        scene("you", "us", f"""<header class="intro"><h2 class="say l">One person can't add a terawatt. <em>One person can fill the job that stops one.</em></h2></header>
{roles()}{avoid()}""", 1, "s-you"),

        scene("new", "us", f"""<h2 class="sr">What's new, and what is still open</h2><div class="split news">
<section><h3 class="say m">The latest movements on the climb</h3><ul class="log">{watch}</ul><p class="to"><a class="in" href="{u("whats-new/")}">All movements</a></p></section>
<section><h3 class="say m">{n_open} questions would change the plan</h3><p class="sub">Each one is still open. Answer one with a primary source and the plan changes.</p>
<ul class="asks">{qs}</ul><p class="to"><a class="in" href="{u("whats-new/#questions")}">All {n_open} questions</a></p></section></div>""", 1, "s-new"),

        scene("end", "end", f"""<h2 class="say xl">More power, sooner.</h2>
<p class="say m">At {slow}% a year, Type I arrives in {arrival(slow)}. At {FAST}%, in {arrival(FAST)}.</p>
<p class="go"><a class="cta" href="#library">See what is behind the numbers</a><a href="#you">Find your post</a></p>""", 1, "s-end"),
    ]
    bar = "".join(f'<a href="#{c}">{esc(n)}</a>' for c, n in CHAPTERS)
    return f"""{canvas("deep", "deep")}<div class="shade" aria-hidden="true"></div><main class="story" id="main">
{"".join(parts)}
<section class="library" id="library"><header class="intro"><h2 class="say l">Everything behind the numbers.</h2>
<p class="sub">{n_entries} entries in {len(set(e["hub"] for e in ENTRY.values()))} topics, each led by the number it is about.</p></header>
{topics_html}</section>
</main><nav class="chapters" aria-label="Chapters">{bar}</nav>"""


def questions():
    """Open questions, each cut to its question sentence, without the research notes that follow it."""
    out = []
    for q in D["questions"]:
        if q.get("answered"):
            continue
        t = re.sub(r"\s+", " ", q["q"]).strip()
        m = re.match(r"(.+?\?)(\s|$)", t) or re.match(r"(.+?\.)(\s|$)", t)
        out.append({"p": q["p"], "q": m.group(1) if m else t})
    return out
