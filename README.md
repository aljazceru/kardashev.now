# kardashev-site

Public site for the Kardashev research (aljazceru/kardashev-research): a situational report
on the growth rate of usable power and where one person can act. Four design prototypes;
all four read one data file, so the site stays current as the research wiki grows.

| File | Direction |
|---|---|
| `index.html` | Contact sheet of the four designs |
| `sitrep.html` | Control-room status board: K readout, telemetry, bottlenecks, role switcher |
| `ascent.html` | Editorial long read around an interactive growth-rate chart |
| `field-manual.html` | Activation first: reactor crew picture, role picker, bounties |
| `ledger.html` | Credits and debits with receipts, sessions as blocks, open questions as mempool |

## Data flow

```
research checkout: wiki/log, wiki/pages, wiki/open-questions.md, wiki/pages/k-score.md  -> generated
content.json (this repo)                                                              -> curated
            python3 build.py --research ../kardashev-research  ->  data.js
```

`--research` defaults to `$KARDASHEV_RESEARCH`, then `../kardashev-research`.

- Generated: session log, page index, open questions, latest K-score row. Never hand-edit `data.js`.
- Curated: headline figures, gauges, helping/hurting entries, actions, avoid list, watch list.
  Every entry carries `url` (primary source), `page` (wiki page) and `grade`:
  `checked` (re-read), `extract` (deep-dive extract), `scan` (not yet re-read), `claim` (company claim).
  Same rules as the wiki: no number without a source, scan notes stay labelled.
- `wiki_base` in `content.json`: set to a public URL prefix to turn wiki paths into links.

Pull the research repo and run `python3 build.py` after a research session, then open any HTML file directly.
Stdlib only, no build tooling, no third-party JS.

## Before going public

- Self-host the fonts (all OFL) and drop the Google Fonts link, so the site makes no third-party requests.
- Pick one design, or combine (e.g. Ascent chart as the hero, Field Manual role picker, Ledger receipts).
- Promote scan-note entries to `checked` only after a session re-reads the source.
