// Publish a trimmed data.js for the deck: drop the research page summaries (D.pages, unused by the deck),
// keep only the question sentence of each open question, and drop internal keys.
const fs = require('fs');
const [src, dst] = process.argv.slice(2);
const s = fs.readFileSync(src, 'utf8');
const D = JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1));
delete D.pages;
delete D.wiki_base;
const shortQ = q => {
  let t = String(q || '').replace(/\s+/g, ' ').trim();
  const m = /^(.+?\?)(\s|$)/.exec(t);
  if (m) return m[1];
  const d = /^(.+?\.)(\s|$)/.exec(t);
  return d ? d[1] : t;
};
D.questions = (D.questions || []).map(q => ({ p: q.p, q: shortQ(q.q), answered: !!q.answered }));
const MAP = {
  'approaches-cells': 'data/approaches/', 'approaches': 'data/approaches/', 'approaches-enabling': 'kb/hts-conductors-and-magnets/',
  'approaches-fission': 'kb/fission-survey/', 'approaches-fusion': 'kb/fusion-survey/', 'approaches-other-throughput': 'kb/where-2025-energy-came-from/',
  'approaches-space-industry': 'kb/space-industry-survey/', 'approaches-space-solar': 'kb/space-solar-survey/', 'approaches-systems': 'kb/kardashev-formula/',
  'approaches-trajectory-risk': 'kb/trajectory-risks/', 'baseline': 'kb/energy-baseline/', 'construction-robotics': 'kb/construction-robotics/',
  'critical-path': 'kb/critical-path/', 'deep-dive-2026-12-03': 'kb/four-questions/', 'fission-factory-crew': 'kb/factory-and-crew/',
  'fission-lto-uprates': 'kb/life-extension-and-uprates/', 'fission-series-financing': 'kb/series-financing/', 'fusion-fuel-cycle': 'kb/fusion-fuel-cycle/',
  'fusion-worldwide': 'kb/fusion-programmes/', 'geothermal': 'kb/geothermal/', 'grid-transmission': 'kb/grid-and-transmission/',
  'growth-scenarios': 'kb/growth-scenarios/', 'high-temp-materials': 'kb/high-temperature-materials/', 'hydro-remaining': 'kb/remaining-large-hydro/',
  'k-score': 'data/k-score/', 'launch-cadence': 'kb/launch-cadence/', 'licensing-cycle-times': 'kb/licensing-cycle-times/', 'series-owners': 'kb/series-owners/',
  'solar-decade-grid': 'kb/decade-of-solar-and-grid/', 'solar-storage': 'kb/solar-plus-storage/', 'space-solar-beamed': 'kb/beamed-power/',
  'synthesis': 'kb/what-moves-watts/', 'trade-placements': 'kb/nuclear-trade-placements/', 'where-to-point-actions': 'guides/actions-for-people/',
  'where-to-point-people': 'guides/where-effort-counts/', 'ai-compute': 'kb/ai-and-compute/'
};
const walk = o => {
  if (Array.isArray(o)) return o.map(walk);
  if (o && typeof o === 'object') {
    const r = {};
    for (const [k, v] of Object.entries(o)) {
      if (k === 'page' && typeof v === 'string') {
        const m = /^wiki\/pages\/(.+)\.md$/.exec(v);
        r[k] = m ? (MAP[m[1]] || '') : (/^wiki\//.test(v) ? '' : v);
      } else r[k] = walk(v);
    }
    return r;
  }
  return o;
};
const OUT = walk(D);
delete OUT.public_titles;
OUT.public_pages = [];
fs.writeFileSync(dst, '/* Deck data for kardashev.now. */\nwindow.KDATA = ' + JSON.stringify(OUT, null, 1) + ';\n');
console.log('trimmed data.js ->', dst);
