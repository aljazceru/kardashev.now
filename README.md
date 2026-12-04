# kardashev.now

A public site built on the Kardashev research wiki
([aljazceru/kardashev-research](https://github.com/aljazceru/kardashev-research)):
where humanity stands on the Kardashev scale, what speeds the climb, what holds
it back, and where one person can move it. One page, rendered from one data
file that `build.py` generates from a checkout of the research repository, so
the site stays current as the wiki grows.

| File | Role |
|---|---|
| `index.html` | Page markup. Sections: hero, scale, instruments, forces, gates, crew, transmissions, frontier |
| `styles.css` | All styling. Dark only; breakpoints at 1100, 900 and 600 px |
| `main.js` | Renders every section from `window.KDATA`; the growth-rate slider drives the hero, chart and cells |
| `scene.js` | WebGL 1 hero: night side of a planet from orbit at sunrise. No libraries |
| `content.json` | Curated entries (edit this) |
| `data.js` | Generated (never edit) |
| `build.py` | Builds `data.js` from the wiki plus `content.json`. Stdlib Python |

## Data flow

```
wiki/log/*.md, wiki/pages/*.md, wiki/open-questions.md, wiki/pages/k-score.md  -> generated
content.json                                                                  -> curated
          python3 build.py --research <path to research checkout>  ->  data.js
```

- Generated: session log (files with `-site-` in the name are skipped, so sessions
  about the site do not show up as research updates), page index, open
  questions, latest K-score row. The latest K row overrides the headline TW and K.
- Curated keys: `headline`, `rates`, `view_years`, `gauges`, `buildtimes`, `thrust`,
  `drag`, `gates`, `actions`, `avoid`, `watch`. Every factual entry carries `url`
  (primary source), `page` (wiki page) and `grade`: `checked` (re-read),
  `derived` (arithmetic on checked figures), `extract` (deep-dive extract),
  `scan` (not yet re-read), `claim` (company claim). The site shows the grade as
  a signal-strength meter. Same rules as the wiki: no number without a source,
  each fact once, scan notes stay labelled.
- `wiki_base`: set to a public URL prefix to turn wiki paths into links.

Run `build.py` after a research session, then open `index.html` directly. No
build tooling, no third-party JS.

## Hero scene

`Scene.set(p)` takes one number, p in [0, 1]: how far the year shown has climbed
from today's K toward Type I at the chosen growth rate. More p lights more of the
night side and builds more of the orbital ring, which grows out of the sunrise
and reaches the edge of the screen at Type I. It is an illustration; the
numbers live in `main.js`. The canvas drops resolution on slow devices, pauses
off screen, holds still under `prefers-reduced-motion`, and falls back to a CSS
picture without WebGL.

## Before going public

- Self-host the fonts (Unbounded, Inter, Martian Mono; all OFL) and drop the
  Google Fonts link, so the site makes no third-party requests.
- Promote scan-note entries to `checked` only after a session re-reads the source.
