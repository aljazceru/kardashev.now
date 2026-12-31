"""The climb: the landing page as a run of full-screen chapters that ends in the topics index.

Each chapter is plain HTML with its figures in place. An element with data-b="n" arrives at beat n of
its chapter; data-b="a-b" shows only from beat a to b. assets/site.js moves the beats with the scroll
and the camera to the chapter's data-pose (one pose, or one for each beat). Without JavaScript
everything is simply on the page."""
from parts import (D, ENTRY, FAST, H, LIGHTS, P0, Y0, canvas, esc, ext, link, meta, race, rate_slider, roles,
                   signal, steps, switches, tour, u, year_of)

# Chapters in order: id, name in the chapter bar and in the topic pages' "On the climb" links.
CHAPTERS = [("open", "The goal"), ("for", "What it is for"), ("world", "Around the world"), ("race", "Build clock"),
            ("brakes", "The brakes"), ("gates", "Three moves"), ("you", "Your part"), ("library", "Topics")]
GATE_ENTRIES = {1: ["factory-and-crew", "series-financing"], 2: ["solar-plus-storage", "grid-and-transmission", "decade-of-solar-and-grid"], 3: ["power-in-space", "fusion-programmes", "limits-of-earth"]}


def scene(cid, pose, inner, beats=1, cls=""):
    name = dict(CHAPTERS).get(cid, "")
    return f"""<section class="scene {cls}" id="{cid}" data-title="{esc(name)}" data-pose="{pose}" data-beats="{beats}" style="--beats:{beats}"><div class="stage"><div class="inner">
{inner}
</div></div></section>"""


def spelled(n):
    words = "No One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen".split()
    return words[n] if n < len(words) else str(n)


def deeper(*slugs):
    return '<p class="deeper"><span>Dig deeper</span>' + "".join(link(s) for s in slugs) + "</p>"


def story(topics_html, n_entries):
    """The body of the landing page."""
    gates = "".join(f"""<li class="gate" data-g="{g["rank"]}"><span class="n">{g["rank"]}</span><p class="kicker">{esc(g["when"])}</p><h3>{esc(g["title"])}</h3><p>{esc(g["body"])}</p>
<div class="meta">{"".join(ext(href, name) for name, href in g.get("sources", []))}{"".join(link(s) for s in GATE_ENTRIES[g["rank"]])}</div></li>""" for g in D["gates"])
    places = D["places"]

    parts = [
        scene("open", "deep", f"""<div class="col">
<h1 class="say xl">Double our power <em>in a generation.</em></h1>
<div class="lines"><p class="first" data-b="0-0">Humanity runs on <em>{H["tw"]} terawatts</em>. At our recent pace of {H["growth"]}% a year, doubling takes {year_of(2 * P0, H["growth"]) - Y0} years. At {FAST}%, it takes {year_of(2 * P0, FAST) - Y0}. Let’s build power faster so everyone can use it.</p>
<p class="say l" data-b="1-1">From fire in a South African cave to cities visible from space. Since 1800 our power has grown <em>over thirtyfold.</em></p>
<p class="say l" data-b="2">The Kardashev scale measures a civilization’s power. Type I takes <em>{LIGHTS} times</em> what we use now.</p></div>
<p class="go"><a class="cta" href="#for">Try a faster pace</a><a href="#you">Find your part</a></p>
<div class="meta">{signal("derived")}{link("next-doubling", "Why 3%?")}{ext(H["source"], f"{Y0} data")}{link("history-of-energy", "History")}</div></div>
<p class="caption"><span data-b="0-1">City lights as a satellite measured them, NASA Black Marble, 2016. The way they spread is an illustration.</span><span class="live" data-b="2">Illustration: the same Earth at Type I. The ring stands for power that has left the ground.</span></p>""", 3, "s-open"),

        scene("for", "nile", f"""<div class="split"><div><h2 class="say l">What could we power?</h2>
<p class="sub">When would growth add as much power as each task takes? Compare them separately. <span class="live">Gold dates fall by 2100, the year shown on Earth.</span></p>
{rate_slider()}<div class="pace" data-b="1"><p class="say s">{esc(D["pace"]["text"])}</p>{meta(D["pace"], "next-doubling")}</div></div>
<div>{steps()}<div class="meta">{signal("derived")}<span>Not delivery dates.</span><a class="in" href="{u("data/measure/#what-the-power-is-for")}">How we compare</a>{link("growth-scenarios")}</div></div></div>""", 2, "s-for"),

        scene("world", "world", f"""<header class="intro"><h2 class="say l">Who’s already building?</h2><p class="sub">{spelled(len(places))} places, one lap of the Earth. Look for an idea worth taking home.</p></header>
{tour()}""", len(places), "s-world"),

        scene("race", "indus", f"""<header class="intro"><h2 class="say l">How fast can we build a reactor?</h2></header>
{race()}
<div class="foot-line"><div><p class="say s">{esc(D["batches"]["text"])}</p>{meta(D["batches"])}</div>{deeper("factory-and-crew", "licensing-cycle-times", "series-financing")}</div>""", 1, "s-race"),

        scene("brakes", "dusk europe", f"""<header class="intro"><h2 class="say l">We can change the rules.</h2><p class="sub">A law, a loan or a place in a grid queue can decide what gets built. <span data-b="1">Here’s what changed.</span></p></header>
{switches()}{deeper("limits-of-earth", "trajectory-risks", "critical-path", "grid-and-transmission")}""", 2, "s-brakes"),

        scene("gates", "plata", f"""<header class="intro"><h2 class="say l">Three ways to accelerate.</h2>
<p class="sub">Build more with the tools we have. Start the experiments our grandchildren will need.</p></header>
<div class="road"><p class="now">Today<b>19 TW</b></p><ol>{gates}</ol><p class="then">Type I</p></div>""", 3, "s-gates"),

        scene("you", "java", f"""<header class="intro"><h2 class="say l"><em>{len(D["actions"])} ways</em> to help build more power.</h2>
<p class="sub">Start with an hour, a skill or a place you care about.</p></header>
{roles()}""", 1, "s-you"),

        scene("end", "end", f"""<h2 class="say xl">The next light is yours.</h2>
<p class="say m">Type I is nine doublings and a little more. Let’s build the first one.</p>
<p class="go"><a class="cta" href="#you">Find your part</a>{link("next-doubling", "See the 3% plan")}<a href="#library">Browse {n_entries} entries</a></p>""", 1, "s-end"),
    ]
    bar = "".join(f'<a href="#{c}">{esc(n)}</a>' for c, n in CHAPTERS)
    return f"""{canvas("deep", "deep")}<div class="shade" aria-hidden="true"></div><main class="story" id="main">
{"".join(parts)}
<section class="library" id="library"><header class="intro"><h2 class="say l">Everything behind it.</h2>
<p class="sub">{n_entries} entries in {len(set(e["hub"] for e in ENTRY.values()))} topics, each led by the number it is about.</p></header>
{topics_html}</section>
</main><nav class="chapters" aria-label="Chapters">{bar}</nav>"""
