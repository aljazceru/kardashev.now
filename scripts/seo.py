"""Public URLs, structured data, and the files crawlers ask for: robots.txt, sitemap.xml, llms.txt."""
import json
import re
import shutil
import subprocess
from pathlib import Path

from parts import D, EMAP, ENTRY, H, ROOT, abs_url, entry_path, esc

HUBS = EMAP["hubs"]

SITE_NAME = "Kardashev"
ORG_ID = abs_url() + "#organization"
WEBSITE_ID = abs_url() + "#website"
OG_IMAGE = abs_url("assets/og.png")
OG_ALT = "Earth at night, with the words Kardashev: the climb to Type I"
BUILT = str(D.get("built") or "")[:10]


def dumps(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")


def organization():
    return {
        "@type": "Organization",
        "@id": ORG_ID,
        "name": SITE_NAME,
        "url": abs_url(),
        "logo": abs_url("favicon.svg"),
        "description": "A public site on where humanity stands on the Kardashev scale, and the work that adds watts.",
    }


def website():
    return {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        "name": SITE_NAME,
        "url": abs_url(),
        "description": "How humanity climbs from today's power to a Type I civilization, who is already adding watts, and where one person can move it.",
        "inLanguage": "en",
        "publisher": {"@id": ORG_ID},
    }


def crumbs_ld(items):
    """items: list of (name, path). The last item is the current page."""
    return {
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": i, "name": name, "item": abs_url(path)}
            for i, (name, path) in enumerate(items, 1)
        ],
    }


def graph(*nodes):
    return {"@context": "https://schema.org", "@graph": [organization(), website(), *[n for n in nodes if n]]}


def webpage(path, name, description, kind="WebPage", extra=None):
    node = {
        "@type": kind,
        "@id": abs_url(path) + "#webpage",
        "url": abs_url(path),
        "name": name,
        "description": description,
        "isPartOf": {"@id": WEBSITE_ID},
        "publisher": {"@id": ORG_ID},
        "inLanguage": "en",
        "primaryImageOfPage": OG_IMAGE,
    }
    if extra:
        node.update(extra)
    return node


def home_ld(title, description):
    return graph(webpage("", title, description, extra={"about": {"@id": ORG_ID}}))


def page_ld(path, name, description, trail, kind="WebPage", extra=None):
    nodes = [webpage(path, name, description, kind, extra)]
    if trail:
        nodes.append(crumbs_ld(trail))
    return graph(*nodes)


def article_ld(path, title, description, modified, trail):
    article = {
        "@type": "Article",
        "@id": abs_url(path) + "#article",
        "headline": title,
        "description": description,
        "image": OG_IMAGE,
        "inLanguage": "en",
        "mainEntityOfPage": abs_url(path),
        "author": {"@id": ORG_ID},
        "publisher": {"@id": ORG_ID},
        "isPartOf": {"@id": WEBSITE_ID},
    }
    if modified:
        article["dateModified"] = str(modified)[:10]
    return graph(article, crumbs_ld(trail) if trail else None)


def mark_tables(html):
    """Give every header cell a scope so a screen reader can name the column or the row."""
    def one(m):
        table = m.group(0)
        table = re.sub(r"<thead>[\s\S]*?</thead>",
                       lambda t: re.sub(r"<th(?![^>]*\bscope=)", '<th scope="col"', t.group(0)), table)
        table = re.sub(r"<tbody>[\s\S]*?</tbody>",
                       lambda t: re.sub(r"<th(?![^>]*\bscope=)", '<th scope="row"', t.group(0)), table)
        return re.sub(r"<th(?![^>]*\bscope=)", '<th scope="col"', table)
    return re.sub(r"<table[\s\S]*?</table>", one, html)


def write_og(dest):
    """Refresh the share image from the Earth still when ffmpeg and a font are on the machine."""
    dest = Path(dest)
    dest.parent.mkdir(parents=True, exist_ok=True)
    src = ROOT / "assets" / "og.png"
    ffmpeg = shutil.which("ffmpeg")
    font_b = Path("/usr/share/fonts/truetype/macos/Inter-Bold.ttf")
    font_s = Path("/usr/share/fonts/truetype/macos/Inter-SemiBold.ttf")
    font_r = Path("/usr/share/fonts/truetype/macos/Inter-Regular.ttf")
    still = ROOT / "assets" / "earth" / "deep.webp"
    if ffmpeg and font_b.exists() and font_s.exists() and font_r.exists() and still.exists():
        tw, k = H["tw"], H["k"]
        filt = (
            f"[0:v]scale=1280:-2,crop=1200:630:x=in_w-1200:y=(in_h-630)/2,eq=brightness=-0.02:saturation=1.1[earth];"
            f"[1:v][earth]overlay=0:0[bg];"
            f"[bg]drawbox=x=0:y=0:w=700:h=630:color=0x02030a@0.38:t=fill,"
            f"drawbox=x=72:y=168:w=86:h=3:color=0xffc46b@1:t=fill,"
            f"drawtext=fontfile={font_s}:text='KARDASHEV':fontsize=22:fontcolor=0xffe2b2:x=72:y=118:expansion=none,"
            f"drawtext=fontfile={font_b}:text='The climb to Type I':fontsize=54:fontcolor=0xf1f4fb:x=72:y=196:expansion=none,"
            f"drawtext=fontfile={font_r}:text='Humanity at {tw} TW  ·  K {k}':fontsize=26:fontcolor=0xc6d0e4:x=72:y=274:expansion=none,"
            f"drawtext=fontfile={font_r}:text='Where the world stands in watts, and the work':fontsize=22:fontcolor=0x94a1bb:x=72:y=500:expansion=none,"
            f"drawtext=fontfile={font_r}:text='that moves the climb.':fontsize=22:fontcolor=0x94a1bb:x=72:y=532:expansion=none"
        )
        r = subprocess.run(
            [ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-i", str(still),
             "-f", "lavfi", "-i", "color=c=0x02030a:s=1200x630:d=1",
             "-filter_complex", filt, "-frames:v", "1", str(dest)],
            capture_output=True, text=True)
        if r.returncode == 0 and dest.exists() and dest.stat().st_size > 1000:
            return
    if src.exists():
        shutil.copy(src, dest)
    elif not dest.exists():
        raise SystemExit("missing Open Graph image: assets/og.png")


def robots_txt():
    return (
        "User-agent: *\n"
        "Allow: /\n"
        f"Sitemap: {abs_url('sitemap.xml')}\n"
        f"# Summary for AI crawlers: {abs_url('llms.txt')}\n"
    )


def sitemap_xml(urls):
    """urls: iterable of (path, lastmod)."""
    rows = []
    for path, lastmod in urls:
        loc = abs_url(path)
        stamp = f"<lastmod>{esc(lastmod)}</lastmod>" if lastmod else ""
        rows.append(f"  <url><loc>{esc(loc)}</loc>{stamp}</url>")
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(rows) + "\n</urlset>\n"
    )


def llms_txt():
    topics = "\n".join(
        f"- [{h['title']}]({abs_url('topics/' + h['id'] + '/')}): {h['question']}"
        for h in HUBS)
    return f"""# Kardashev

> A public site on where humanity stands on the Kardashev scale. In {H['year']} the world ran on {H['tw']} terawatts, a score of K {H['k']}. Type I is about 10^16 watts. Every figure links to its primary source.

The climb is told as a story about the whole world: what more power is for, who is already adding it, what holds the climb back, and where one person can move it. There are {len(ENTRY)} entries in {len(HUBS)} topics.

Figures were updated {BUILT or H['year']}. How the Kardashev number is reached is on [How we measure]({abs_url('data/measure/')}).

## Start here

- [The climb]({abs_url()}): the landing story, from the first fire to Type I, then the index of every topic
- [Topics]({abs_url('topics/')}): all {len(HUBS)} topics and their entries
- [How we measure]({abs_url('data/measure/')}): K = (log10 W - 6) / 10, and which watts count
- [K-score tracker]({abs_url('data/k-score/')}): world total energy supply from 2015 to {H['year']}, placed on the scale
- [Where you can act]({abs_url('topics/act/')}): what a person or a company can do that adds watts
- [About]({abs_url('about/')}): what the site is for, and how the figures are checked

## Topics

{topics}

## Reference

- [What's new]({abs_url('whats-new/')}): dated movements, open questions, and questions settled lately
- [Glossary]({abs_url('glossary/')}): terms used on the climb and in the topics
- [Sources]({abs_url('sources/')}): every source site cited, and the entries that use it
- [Sitemap]({abs_url('sitemap.xml')}): every public URL
"""


def discovery_urls(entries):
    """Every indexable path, with a last-modified date."""
    built = BUILT
    urls = [("", built), ("topics/", built)]
    urls += [(f"topics/{h['id']}/", built) for h in HUBS]
    for slug, e in entries.items():
        urls.append((entry_path(slug), str(e.get("updated") or built)[:10]))
    urls += [
        ("data/measure/", built),
        ("whats-new/", built),
        ("glossary/", built),
        ("sources/", built),
        ("about/", built),
    ]
    return urls
