"""The climb: the landing page as a run of full-screen chapters that ends in the topics index.

Each chapter is plain HTML with its figures in place. An element with data-b="n" arrives at beat n of
its chapter; data-b="a-b" shows only from beat a to b. assets/site.js moves the beats with the scroll
and the camera to the chapter's data-pose (one pose, or one for each beat). Without JavaScript
everything is simply on the page."""
import re

from parts import (D, ENTRY, FAST, H, LIGHTS, NOW, T1, Y0, canvas, child, esc, ext, link, meta, race, rate_slider, roles,
                   signal, steps, switches, tour, u, year_of)

# Chapters in order: id, name in the chapter bar and in the topic pages' "On the climb" links.
CHAPTERS = [("open", "The lights"), ("for", "What it is for"), ("world", "Around the world"), ("race", "Build clock"),
            ("brakes", "The brakes"), ("gates", "Three moves"), ("you", "Your part"), ("library", "Topics")]
GATE_ENTRIES = {1: ["factory-and-crew", "fission-survey", "series-financing"], 2: ["solar-plus-storage", "grid-and-transmission", "decade-of-solar-and-grid"], 3: ["fusion-programmes", "beamed-power"]}


def scene(cid, pose, inner, beats=1, cls=""):
    name = dict(CHAPTERS).get(cid, "")
    return f"""<section class="scene {cls}" id="{cid}" data-title="{esc(name)}" data-pose="{pose}" data-beats="{beats}" style="--beats:{beats}"><div class="stage"><div class="inner">
{inner}
</div></div></section>"""


def deeper(*slugs):
    return '<p class="deeper"><span>Dig deeper</span>' + "".join(link(s) for s in slugs) + "</p>"


def story(topics_html, n_entries):
    """The body of the landing page."""
    gates = "".join(f"""<li class="gate" data-g="{g["rank"]}"><span class="n">{g["rank"]}</span><p class="kicker">{esc(g["when"])}</p><h3>{esc(g["title"])}</h3><p>{esc(g["body"])}</p>
<div class="meta">{"".join(link(s) for s in GATE_ENTRIES[g["rank"]])}</div></li>""" for g in D["gates"])
    places = D["places"]

    parts = [
        scene("open", "deep", f"""<div class="col">
<h1 class="say xl">Every light was lit by someone.</h1>
<div class="lines"><p class="first" data-b="0-0">The earliest fire we can trace to our ancestors burned in a cave in South Africa, more than a million years ago. Today we run on <em>19 terawatts</em>.</p>
<p class="say l" data-b="1-1">We have climbed before: thirtyfold since 1800.</p>
<p class="say l" data-b="2">A Type I civilization commands <span class="nb">10<sup>16</sup> watts.</span> That is <em>{LIGHTS}</em> of us.</p></div>
<p class="go"><a class="cta" href="#for">Start the climb</a><a href="#you">Find your part</a><a href="#library">Browse {n_entries} entries</a></p>
<div class="meta">{signal("checked")}{ext(D["history"]["fire"], "The first fire")}{ext(D["history"]["since_1800"], "Since 1800")}{ext(H["source"], f"{H['tw']} TW in {Y0}")}</div></div>
<p class="caption"><span data-b="0-1">City lights as a satellite measured them, NASA Black Marble, 2016. The way they spread is an illustration.</span><span class="live" data-b="2">Illustration: the same Earth at Type I. The ring stands for power that has left the ground.</span></p>""", 3, "s-open"),

        scene("for", "nile", f"""<div class="split"><div><h2 class="say l">This is what the power is for.</h2>
<p class="sub">Set how fast we grow, and see when each step comes within reach. <span class="live">The Earth below shows the year 2100 at that pace.</span></p>
{rate_slider(child())}<div class="pace" data-b="1"><p class="say s">{esc(D["pace"]["text"])}</p>{meta(D["pace"])}</div></div>
<div>{steps()}<div class="meta">{signal("derived")}<span>Arithmetic, not a forecast.</span><a class="in" href="{u("data/measure/#what-the-power-is-for")}">How each step is worked out</a>{link("growth-scenarios")}</div></div></div>""", 2, "s-for"),

        scene("world", "world", f"""<header class="intro"><h2 class="say l">It is already happening.</h2><p class="sub">Eight places, one lap of the Earth.</p></header>
{tour()}""", len(places), "s-world"),

        scene("race", "indus", f"""<header class="intro"><h2 class="say l">Same machine. Different clocks.</h2></header>
{race()}
<div class="foot-line"><div><p class="say s">{esc(D["batches"]["text"])}</p>{meta(D["batches"])}</div>{deeper("factory-and-crew", "licensing-cycle-times", "series-financing")}</div>""", 1, "s-race"),

        scene("brakes", "dusk europe", f"""<header class="intro"><h2 class="say l">Nothing in the way is physics.</h2><p class="sub">Every brake was somebody's decision. <span data-b="1">People are changing their minds.</span></p></header>
{switches()}{deeper("trajectory-risks", "critical-path", "grid-and-transmission")}""", 2, "s-brakes"),

        scene("gates", "plata", f"""<header class="intro"><h2 class="say l">Three moves from 19 terawatts to Type I.</h2>
<p class="sub">Ranked by how much each one speeds the climb.</p></header>
<div class="road"><p class="now">Today<b>19 TW</b></p><ol>{gates}</ol><p class="then">Type I</p></div>""", 3, "s-gates"),

        scene("you", "java", f"""<header class="intro"><h2 class="say l">One person can't add a terawatt. <em>One person can fill the job that stops one.</em></h2></header>
{roles()}""", 1, "s-you"),

        scene("end", "end", f"""<h2 class="say xl">The next light is yours.</h2>
<p class="say m">At {FAST}% a year, a child born today is {year_of(T1, FAST) - NOW} when we reach Type I.</p>
<p class="go"><a class="cta" href="#you">Find your part</a><a href="#library">See what is behind it</a></p>""", 1, "s-end"),
    ]
    bar = "".join(f'<a href="#{c}">{esc(n)}</a>' for c, n in CHAPTERS)
    return f"""{canvas("deep", "deep")}<div class="shade" aria-hidden="true"></div><main class="story" id="main">
{"".join(parts)}
<section class="library" id="library"><header class="intro"><h2 class="say l">Everything behind it.</h2>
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
