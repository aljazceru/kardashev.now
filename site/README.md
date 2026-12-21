# kardashev.now

Static instrument for the Kardashev research wiki. It shows the latest parent-checked
reading of humanity’s power and the actions the wiki names. The metric is the growth
rate of controllable, usable power, in watts.

Emissions cuts, demand reduction, and “using less energy” are not progress here. The
site does not invent a figure the wiki does not contain. A missing figure renders as a
gap.

## Commands

From `site/`:

```bash
npm install
npm run dev       # http://localhost:4321
npm run check     # parser tests against the live wiki
npm run build     # check, then static output in dist/
npm run preview   # serve dist/
```

`dist/` is a fully static site. Any host that serves files (a VM, Cloudflare Pages,
GitHub Pages, nginx) can host it. Point the host at `site/` as the project root and
use `npm run build` as the build command, with output directory `dist`.

## How content gets onto the site

At build time `src/lib/wiki.ts` reads the repo next to `site/`:

| File | What the site does with it |
|---|---|
| `wiki/pages/k-score.md` | Tracker table becomes the dial. The latest row by the Date column supplies K, average TW, EJ/year, growth, and the source link. Prose sentences supply the formula, the years-to-Type-I line, the 0.01 K step, the Type I label, and the “electricity is not this K” note. |
| `wiki/pages/deep-dive-*.md` (any page) | The first table with columns `Boundary` and `K` becomes the accounting-boundary table. |
| `wiki/pages/where-to-point-people.md` | Today’s actions. Parsed, not copied into the templates. |
| `wiki/pages/critical-path.md` | The “What binds” list, plus Ranking and Low leverage. |
| `wiki/pages/approaches.md` | Every H2 whose table has a Maturity column. |
| `wiki/open-questions.md` | P1–P3 lists. Struck items stay on the reader page. Open items show under Now. |
| `wiki/log/*.md` | The log, newest filename first. |
| `docs/mission.md`, `docs/charter.md`, other `wiki/**/*.md` | Reader pages at `/read/…`. |
| `wiki/log/` | First `https://github.com/owner/repo` URL becomes the repository link. |

`raw/` and `archive/` are not rendered. A link to them points at the repository blob.

Changing a wiki page does nothing to a deployed site until the next build.

## Actions page contract

The research agent can keep writing `wiki/pages/where-to-point-people.md` in the
shape it has now. The parser looks for:

1. **`## Small scale`** and **`## Company scale`** (the heading must contain those words). Each action is a paragraph whose first bold span matches `**N. Title.**` The rest of the paragraph is the body. Markdown links in that paragraph are the citations.
2. **`## Do not point`** — a bullet list. Rendered as the exclusion strip.
3. **`## How to choose`** — bullets of the form `Who: what to do`. These become the visitor labels (hands, operator, code, founder). A bullet whose audience contains “logo”, or whose instruction starts with “none”, joins the exclusion strip.
4. An action with no link of its own, whose paragraph contains `Same page`, inherits the previous action’s links and marks them as carried.

Matching a “how to choose” line to an action is by shared words, weighted toward the title. It is a convenience for labels. The action paragraphs remain the source of the text and the links. An action with no matching line still appears, under its own title. That is why “Engineer or scientist” shows up even though “How to choose” has no engineer bullet.

If that matching is too loose, add a fenced block. It replaces the grouping. Actions not listed in the fence still appear, so a fence cannot hide a paragraph.

````markdown
```actions
- who: "Hands / trades"
  refs: [small-1]
- who: "Wants to run a plant"
  refs: [small-2]
- who: "Engineer or scientist"
  refs: [small-3]
- who: "Writes code"
  refs: [small-4]
- who: "Can start a company or write a check"
  refs: [company-1, company-2, company-3, company-4, company-5]
```
````

Ids are `{small|company}-{n}` from the numbered paragraphs. `who` is the visitor label. `refs` is the list of action ids in that segment.

A future ordered list under Small scale or Company scale is also accepted when the bold-paragraph form is absent. Prefer the bold paragraphs; they are what the page uses today.

The calendar mark (“for this date”) walks the flattened action list by UTC day-of-year, then the visitor’s local date if JavaScript runs. It is not a field in the wiki and not a ranking.

## Tracker contract

`wiki/pages/k-score.md` keeps a table with columns Date, Series, EJ/year, Average TW, K, Growth, Source. Adding a row updates the dial on the next build. The newest Date wins.

These sentences are detected, not hard-coded:

- a paragraph containing `log10` (the definition)
- a paragraph containing `years away`
- a paragraph containing `0.01 in K`
- a paragraph containing `Type I in the mission`
- a paragraph containing `Electricity is not this K`

Rephrase them and the corresponding readout becomes a gap until the new wording still matches, or the parser is updated in the same change.

## Voice

`src/lib/wiki.ts` parses the notes. `src/lib/voice.ts` is the public wording. Headlines and sentences are written for a visitor. Every number in that wording has to be found in the parsed text. The homepage does not quote the notes’ own narration, and it does not show the list of things not to do.

Methodology (the formula, the boundary table, the years-to-Type-I arithmetic) is on `/measure/`, not in the hero.

## Framing

Do not put emissions saved, carbon accounts, demand reduction, streaks, or points in the templates. Do not address the visitor with the notes’ private language: no “the wiki”, “parent-checked”, “seed”, “rotation”, or “excluded frame” on the public pages.
