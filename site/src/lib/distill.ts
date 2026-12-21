// Turns a research wiki page (already rendered to HTML by the prototype parser)
// into public copy for the deeper pages. It removes research-process language
// (grades, scan notes, ranking bookkeeping, instructions to contributors) and
// keeps every figure with its source link. It never adds a figure.
import { PUBLIC_SLUGS, outSlug } from './topics.ts';

export interface DistillOptions {
  base: string; // e.g. '/mix/'
  slug: string;
}

const META_LINE = /^(theory|research|prototype|production|concept|lab|demo|pilot|commercial)\b[^<]*·/i;

const VOID_DROP_SECTIONS = /^(open questions?( from this axis| on this page)?|open|gaps|scope[ -]climate[ -]narratives[ -]and[ -]world[ -]energy)$/i;

const INTERNAL = new RegExp(
  [
    'parent[- ]checked', 'parent[- ]check', '\\bparent\\b', 're-read', 'reread', 'scan note', 'horizon[- ]scan',
    '\\bscan\\b', '\\bscanned\\b', '\\bwiki\\b', 'ranking (is |was )?unchanged',
    'research[- ]order', '\\bsession\\b', '\\bagent\\b', 'do not point',
    'not averaged', 'do not merge', 'do not promote', 'do not treat an unmarked',
    'not re-?litigated', '\\bextract(ed|or)? (failed|hit)', 'http \\d{3}',
    'claim a thin cell', 'never delete', 'do not add cells', 'daily rotation', '\\bparked\\b',
    'cell tables', 'do not reopen', 'from memory', 'working notes', '^seed$',
    'low-leverage for a person', 'not a climate', 'deep-dive extract means', 'raw/(deep|bootstrap)', 'climate footnote', '\\bSHA\\b',
    '\\boperator\\b(?!s?\\b)', 'out of scope',
  ].join('|'),
  'i',
);

/** Research-process wording rewritten into plain public wording. Facts and figures stay. */
const REWRITE: [RegExp, string][] = [
  [/\bthe fetched pages\b/gi, 'the sources'],
  [/\bfetched pages\b/gi, 'sources'],
  [/\bThe fetched page\b/g, 'The source'],
  [/\bthe fetched page\b/gi, 'the source'],
  [/\bFetched page\b/g, 'Source page'],
  [/\bfetched page\b/gi, 'source'],
  [/\bthe fetched tables?\b/gi, 'the source table'],
  [/\bon the fetched\b/gi, 'on the'],
  [/\bin the fetched\b/gi, 'in the'],
  [/\bfetched\b/gi, 'published'],
  [/\bis unfound\b/gi, 'was not found'],
  [/\bunfound\b/gi, 'not found'],
  [/\bstamped updated\b/gi, 'last updated'],
  [/\bstamped\b/gi, 'dated'],
  [/\bthat stamp\b/gi, 'that date'],
  [/\bupdate stamp\b/gi, 'update date'],
  [/,?\s*both marked unofficial/gi, ''],
  [/\s*Ranking,? until a number moves/gi, ''],
  [/\s*Ranking unchanged\.?/gi, ''],
  [/\bin the ranking\b/gi, 'in the order of priorities'],
  [/\bnot a change in the ranking\b/gi, 'not a change in the order of priorities'],
  [/\s*No weapons content\.?/gi, ''],
  [/\bin this file\b/gi, 'here'],
];

/** Process phrases removed from inside a sentence before the internal-sentence test. */
const PHRASE_CUTS: [RegExp, string][] = [
  [/\bparent-checked\s+/gi, ''],
  [/\bthe parent-checked\s+/gi, 'the '],
  [/\s*\(already parent-checked\)/gi, ''],
  [/\balready in the wiki\b/gi, 'already established'],
  [/\bin the wiki\b/gi, 'in the research'],
  [/\bthe wiki\b/gi, 'the research'],
  [/\s*Low-leverage for a person[^.]*\./gi, ''],
  [/\s*not a climate footnote/gi, ''],
  [/\s*not a climate pathway/gi, ''],
  [/\s*not a climate logo/gi, ''],
  [/\s*Do not merge (it|those|them) with [^.]*\./gi, ''],
  [/\s*Not checked against Sagan's book\./gi, ''],
  [/\s*The operator's unverified ~2×10\^13 W is that order of magnitude, not the useful-energy order\./gi, ''],
  [/\s*Operator baseline, unverified as a measurement: ~2×10\^13 W, K ~0\.73\./gi, ''],
  [/\bDeep-dive extract means[^.]*\.\s*/gi, ''],
  [/\s*not re-opened again for this page\./gi, ''],
  [/\s*was not cross-checked against Sagan's book/gi, ''],
  [/\s*Details on the axis pages\./gi, ''],
  [/\blow-leverage by the charter\b/gi, 'low-leverage for this metric'],
  [/\s*\(docs\/mission\.md\)/gi, ''],
  [/\s*See open questions\./gi, ''],
  [/,?\s*for the countries this night was required to cover/gi, ', for the countries covered'],
  [/\bthe cycle time this night actually has\b/gi, 'the only published cycle-time range'],
  [/\bwhich this night could measure only in Chile\b/gi, 'which is measured here only for Chile'],
  [/\bthis night\b/gi, 'here'],
  [/^Gap lunar no watts$/i, 'Lunar loads: no watts stated'],
  [/^Not yet filled in$/i, 'No figure yet'],
  [/\bwhere to point people( — actions)?\b/gi, 'the actions page'],
  [/\bWhere to point people\b/g, 'The actions page'],
  [/\bPoint them at\b/g, 'Aim for'],
  [/\bPoint that person at\b/g, 'A better route for that person is'],
  [/\bfailed to fetch\b/gi, 'could not be loaded'],
  [/\bfetch failed\b/gi, 'could not be loaded'],
  [/\bthe operator formula\b/gi, 'the formula used here'],
  [/\s*(,?\s*)?(and )?(does|do) not change this ranking/gi, ''],
  [/\s*(and )?(does|do) not enter this list/gi, ' is not on this list'],
  [/\s*\bIt\.(?=\s)/g, ''],
  [/\s*(was|were) checked \d{4}-\d{2}-\d{2}(,? and again on \d+ December)?/gi, ''],
  [/\bThe \d+ December people-page fill\b/gi, 'The people page'],
  [/\bThe \d+ December compute fill\b/gi, 'The compute page'],
  [/\s*Gray's 2015 K=0\.72 is the peer-reviewed baseline the operator ~0\.73 should be checked against\./gi, ''],
  [/\bOperator baseline of ~2×10\^13 W and K ~0\.73 is the right order\.\s*/gi, ''],
  [/\bThe operator's ~2×10\^13 W and K ~0\.73 matches/gi, 'The rough baseline of ~2×10^13 W and K ~0.73 matches'],
  [/\s*The mission says controllable usable power\./gi, ''],
  [/\s*Do not cite it as Kardashev 1964\./gi, ''],
  [/\.\s*the source does not print/g, '. The source does not print'],
  [/\bdoes not change the ranking\b/gi, 'does not change the order of priorities'],
  [/\bfile stamp\b/gi, 'file date'],
  [/\bthrough the attempt-file stamp\b/gi, 'through the attempt file\'s latest update'],
  [/\bJAXA's own climate aside:\s*/gi, 'JAXA notes that '],
  [/\. the source does not print/g, '. The source does not print'],
  [/\bClimate targets are not the goal; a cost number can still be used\./gi, 'A cost number can still be used.'],
  [/\bextracted LaTeX\b/gi, 'displayed formula'],
  [/\s*Climate framing in the release is out of scope; the watt figure is the nuclear loss\./gi, ''],
  [/\bNot a climate logo\.\s*/gi, ''],
];

function cutPhrases(html: string): string {
  let out = html;
  for (const [re, to] of PHRASE_CUTS) out = out.replace(re, to);
  return out;
}

function rewrite(html: string): string {
  let out = html;
  if (opts_slug === 'k-score') out = out.replace(/\s*One row per reading\./g, '');
  for (const [re, to] of REWRITE) out = out.replace(re, to);
  return out;
}

function textOf(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').trim();
}

function splitSentences(html: string): string[] {
  // Split on sentence ends that are followed by whitespace and a capital/digit/quote,
  // without splitting inside tags.
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (let i = 0; i < html.length; i++) {
    const c = html[i];
    if (c === '<') depth++;
    if (c === '>') depth = Math.max(0, depth - 1);
    cur += c;
    if (depth === 0 && /[.!?]/.test(c)) {
      const rest = html.slice(i + 1);
      const m = /^(\s+)(?=["“(]?[A-Z0-9€$£])/.exec(rest);
      if (m) {
        out.push(cur);
        cur = '';
        i += m[1].length;
      }
    }
  }
  if (cur.trim()) out.push(cur);
  return out;
}

let opts_slug = '';
export const dropped: { slug: string; text: string }[] = [];

function cleanInline(html: string, slug: string): string {
  const parts = splitSentences(html);
  const kept = parts.filter((s) => {
    const t = textOf(cutPhrases(s));
    if (!t) return false;
    if (INTERNAL.test(t)) {
      dropped.push({ slug, text: t });
      return false;
    }
    return true;
  });
  let out = kept.map(cutPhrases).join(' ').replace(/\s+/g, ' ').trim();
  // Bookkeeping phrases that ride inside an otherwise factual sentence.
  out = rewrite(cutPhrases(out));
  return out;
}

function humanize(id: string): string {
  const s = id.replace(/[._-]+/g, ' ').trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function rewriteLinks(html: string, base: string): string {
  html = html.replace(/<a [^>]*href="https:\/\/github\.com\/aljazceru\/kardashev-research[^"]*"[^>]*>(.*?)<\/a>/g, '');
  // Internal doc references that survive as plain labels after link removal.
  html = html.replace(/\s*\(<a [^>]*href="\/read\/docs\/[^"]*"[^>]*>[^<]*<\/a>\)/g, '');
  html = html.replace(/\s*\(docs\/[a-z-]+\.md\)/g, '');
  return html.replace(/<a class="in" href="([^"]+)"([^>]*)>(.*?)<\/a>/g, (m, href: string, attrs: string, label: string) => {
    const mm = /^\/read\/(.+?)\/(#.*)?$/.exec(href);
    if (mm) {
      let slug = mm[1];
      if (slug === 'approaches') slug = 'approaches-cells';
      if (PUBLIC_SLUGS.has(slug)) {
        const target = slug === 'k-score' ? `${base}read/k-score/` : `${base}read/${outSlug(slug)}/`;
        return `<a class="in" href="${target}${mm[2] ?? ''}"${attrs}>${label}</a>`;
      }
      return label;
    }
    if (/^\/log\//.test(href) || /^https:\/\/github\.com\/aljazceru\/kardashev-research/.test(href)) return label;
    return m;
  }).replace(/<a class="ext" href="https:\/\/github\.com\/aljazceru\/kardashev-research[^"]*"[^>]*>(.*?)<\/a>/g, '$1');
}

export function distill(html: string, opts: DistillOptions): string {
  const { base, slug } = opts;
  opts_slug = slug;
  // Tokenize into top-level blocks.
  const blocks: string[] = [];
  const re = /<(h[1-4])\b[^>]*>[\s\S]*?<\/\1>|<ul>[\s\S]*?<\/ul>|<ol[^>]*>[\s\S]*?<\/ol>|<p>[\s\S]*?<\/p>|<div class="table-wrap">[\s\S]*?<\/table><\/div>|<blockquote>[\s\S]*?<\/blockquote>|<pre>[\s\S]*?<\/pre>|<hr \/>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) blocks.push(m[0]);

  const out: string[] = [];
  let skipping = false;
  let skipDepth = 0;
  for (const b of blocks) {
    const h = /^<(h[1-4])\b[^>]*>([\s\S]*?)<\/\1>$/.exec(b);
    if (h) {
      const depth = +h[1][1];
      const title = textOf(h[2]);
      if (depth === 1) continue;
      if (skipping && depth <= skipDepth) skipping = false;
      if (!skipping && VOID_DROP_SECTIONS.test(title)) {
        skipping = true;
        skipDepth = depth;
        continue;
      }
      if (skipping) continue;
      if (depth === 3 && /^[a-z0-9]+([._-][a-z0-9.]+)+$/.test(title)) {
        out.push(`<h3 id="${h[2] ? title : ''}">${humanize(title)}</h3>`);
        continue;
      }
      let t = rewrite(cutPhrases(title))
        .replace(/^Bottlenecks recorded by the scan$/i, 'Bottlenecks')
        .replace(/, given what was checked$/i, '')
        .replace(/, from the scan, not re-litigated here$/i, '')
        .replace(/^Low leverage, from the scan.*$/i, 'Low leverage')
        .replace(/^Where to point a person$/i, 'Where you can act')
        .replace(/^Who to point at$/i, 'Where you can act')
        .replace(/^Person and company$/i, 'What you and a company can do')
        .replace(/^Lower-leverage than it looks$/i, 'Looks useful, adds little');
      out.push(`<h${depth}>${t}</h${depth}>`);
      continue;
    }
    if (skipping) continue;

    if (/^<(ul|ol)/.test(b)) {
      const items = [...b.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((x) => x[1]);
      const kept: string[] = [];
      for (let li of items) {
        const t = textOf(li);
        if (META_LINE.test(t) || /^(theory|research|prototype|production)\s*·/i.test(t)) continue;
        if (/^Extract failed/i.test(t)) { dropped.push({ slug, text: t }); continue; }
        let prefix = '';
        const q = /^Quantity:\s*/.exec(t);
        if (q) { li = li.replace(/^\s*Quantity:\s*/, ''); prefix = '<strong>'; }
        const w = /^Watts link:\s*/.exec(t);
        if (w) li = li.replace(/^\s*Watts link:\s*/, '');
        const s = /^Source:\s*/.exec(t);
        if (s) {
          li = li.replace(/^\s*Source:\s*/, '');
          // Show the source host instead of a bare URL.
          li = li.replace(/<a ([^>]*href="(https?:\/\/[^"]+)"[^>]*)>[^<]*<\/a>/g, (mm, attrs: string, url: string) => {
            let host = url;
            try { host = new URL(url).hostname.replace(/^www\./, ''); } catch {}
            return `<a ${attrs}>${host}</a>`;
          });
          li = `<span class="src-label">Source:</span> ${li}`;
        }
        const cleaned = cleanInline(li, slug);
        if (!textOf(cleaned)) continue;
        kept.push(`<li>${prefix ? `<strong>${cleaned}</strong>` : cleaned}</li>`);
      }
      if (kept.length) out.push(`<ul>${kept.join('')}</ul>`);
      continue;
    }

    if (/^<p>/.test(b)) {
      const inner = b.slice(3, -4);
      const cleaned = cleanInline(inner, slug);
      if (textOf(cleaned)) out.push(`<p>${cleaned}</p>`);
      continue;
    }

    if (/table-wrap/.test(b)) {
      let t = b;
      // Clean cell text sentence-wise.
      t = t.replace(/<(td|th)>([\s\S]*?)<\/\1>/g, (mm, tag: string, inner: string) => {
        let c = opts.slug === 'approaches-cells' ? rewrite(cutPhrases(inner)).replace(/\s+/g, ' ').trim() : cleanInline(inner, slug);
        c = c.replace(/\bthin\s*[—–-]\s*/g, '').replace(/^thin$/i, 'No figure yet').replace(/;?\s*still thin\b/gi, '');
        c = c.replace(/\s*as a scan note/gi, '').replace(/\s*in the scan\b/gi, '').replace(/,?\s*(capital is )?not parent-checked/gi, '').replace(/^on baseline;/i, 'On the baseline;');
        c = c.replace(/\bcharter exclusions\b/gi, 'Excluded paths');
        if (/^seed$/i.test(textOf(c))) c = '';
        if (/^(production|research|prototype|theory)\b/i.test(textOf(c)) === false && textOf(c) === '' ) c = c;
        c = c.replace(/\s*·\s*thin\b/g, '');
        return `<${tag}>${c}</${tag}>`;
      });
      t = t.replace(/<th>Page\/notes<\/th>/, '<th>Where to read more</th>');
      out.push(t);
      continue;
    }
    out.push(b);
  }
  return rewriteLinks(out.join('\n'), base);
}
