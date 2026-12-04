# kardashev.now

A public site built on the Kardashev research wiki
([aljazceru/kardashev-research](https://github.com/aljazceru/kardashev-research)):
where humanity stands on the Kardashev scale, what speeds the climb, what holds
it back, and where one person can move it. A briefing in twelve scenes over a
live planet, rendered from one data file that `build.py` generates from a
checkout of the research repository, so the site stays current as the wiki grows.

| File | Role |
|---|---|
| `index.html` | Scenes: situation, clock, 526 lights, instruments, build clock, brakes, thrust, gates, your post, transmissions, uncharted, end |
| `styles.css` | All styling. Deck and read modes; breakpoints at 1000 and 760 px |
| `main.js` | Renders every scene from `window.KDATA`, then the deck engine: beats, keys, wheel, swipe, index, sources, read mode |
| `scene.js` | WebGL 1 backdrop: a planet, its night lights and an orbital ring, with camera poses. No libraries |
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

## Scenes and beats

Each `<section class="scene">` is one scene. An element with `data-b="a"` appears
at beat `a` and stays; `data-b="a-b"` shows only from beat `a` to `b`. Elements
with class `say` rise in word by word. A scene's `data-pose` names the camera
shot; a slide's own `data-pose` overrides it for that beat. Per-scene behaviour
(the year counter, the reactor race, the gate route) lives in `HOOK` in
`main.js`. The URL carries the place: `#race/1` is the build-clock scene at
beat 1.

Keys: arrows, space, Home/End, 1 to 9, `O` index, `N` sources for the scene,
`R` read mode, `?` help. A wheel or trackpad gesture moves one beat. Read mode
lays every scene out as one page and is the default under
`prefers-reduced-motion`; the choice is remembered.

## The planet

`Scene.set(p)` takes p in [0, 1]: how far the world shown has climbed from
today's K toward Type I. More p lights more of the night side and builds more
of the orbital ring. `Scene.pose(name, flash)` glides the camera to one of
`deep`, `orbit`, `high`, `sun`, `low`, `rise`. The HUD reads out the power of
the world the planet shows. It is an illustration; the numbers live in
`main.js`. The canvas drops resolution on slow devices, pauses off screen,
holds still under `prefers-reduced-motion`, and falls back to a CSS picture
without WebGL.

## Before going public

- Self-host the fonts (Unbounded, Inter, Martian Mono; all OFL) and drop the
  Google Fonts link, so the site makes no third-party requests.
- Promote scan-note entries to `checked` only after a session re-reads the source.
