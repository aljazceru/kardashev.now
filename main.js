/* kardashev.now: a deck of scenes, rendered from window.KDATA (built by build.py
   from the research wiki). Each <section class="scene"> is one scene; elements with
   data-b="a" or data-b="a-b" appear from beat a (to beat b). The deck engine at the end
   moves between beats and scenes; a scene's hook sets the planet and runs its animation.
   Read mode lays the same sections out as one page. Text from the data file is always
   escaped before it reaches the page. */
{
'use strict';
const D = window.KDATA;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const Sc = window.Scene || { init() { return false; }, set() {}, pose() {} };

/* ---------- evidence: signal strength, sources ---------- */
const GRADE = { checked: [4, 'Verified'], derived: [4, 'Derived'], extract: [3, 'Extract'], scan: [2, 'Noted'], claim: [1, 'Company claim'] };
const GRADE_HELP = {
  checked: 'Checked against the primary source.',
  derived: 'Arithmetic on verified figures, shown with its formula.',
  extract: 'Quoted from the primary source.',
  scan: 'Reported by the source.',
  claim: 'What a company says about itself.'
};
const sig = g => { const [n, l] = GRADE[g] || [0, g || '']; return `<span class="sig s${n}" title="${esc(GRADE_HELP[g] || '')}"><i></i><i></i><i></i><i></i><b>${esc(l)}</b></span>`; };
const pageName = p => (p || '').split('/').pop();
// A research page reference becomes a link to the matching deeper page on this site.
// Research page -> public entry (option B). Split pages point at the entry that holds the figure's topic.
const ENTRY = {
  'approaches-cells': 'data/approaches/', 'approaches': 'data/approaches/',
  'approaches-enabling': 'kb/hts-conductors-and-magnets/',
  'approaches-fission': 'kb/fission-survey/', 'approaches-fusion': 'kb/fusion-survey/',
  'approaches-other-throughput': 'kb/where-2025-energy-came-from/', 'approaches-space-industry': 'kb/space-industry-survey/',
  'approaches-space-solar': 'kb/space-solar-survey/', 'approaches-systems': 'kb/kardashev-formula/',
  'approaches-trajectory-risk': 'kb/trajectory-risks/', 'baseline': 'kb/energy-baseline/',
  'construction-robotics': 'kb/construction-robotics/', 'critical-path': 'kb/critical-path/',
  'deep-dive-2026-12-03': 'kb/four-questions/', 'fission-factory-crew': 'kb/factory-and-crew/',
  'fission-lto-uprates': 'kb/life-extension-and-uprates/', 'fission-series-financing': 'kb/series-financing/',
  'fusion-fuel-cycle': 'kb/fusion-fuel-cycle/', 'fusion-worldwide': 'kb/fusion-programmes/',
  'geothermal': 'kb/geothermal/', 'grid-transmission': 'kb/grid-and-transmission/',
  'growth-scenarios': 'kb/growth-scenarios/', 'high-temp-materials': 'kb/high-temperature-materials/',
  'hydro-remaining': 'kb/remaining-large-hydro/', 'k-score': 'data/k-score/', 'launch-cadence': 'kb/launch-cadence/',
  'licensing-cycle-times': 'kb/licensing-cycle-times/', 'series-owners': 'kb/series-owners/',
  'solar-decade-grid': 'kb/decade-of-solar-and-grid/', 'solar-storage': 'kb/solar-plus-storage/',
  'space-solar-beamed': 'kb/beamed-power/', 'synthesis': 'kb/what-moves-watts/',
  'trade-placements': 'kb/nuclear-trade-placements/', 'where-to-point-actions': 'guides/actions-for-people/',
  'where-to-point-people': 'guides/where-effort-counts/', 'ai-compute': 'kb/ai-and-compute/'
};
// A figure's page reference is the public entry path written into data.js.
const wikiRef = p => (p && /^(kb|guides|data|topics|whats-new)\//.test(p)) ? `<a class="deep-inline" href="${p}">Read more</a>` : '';
const PUBLIC = new Set(D.public_pages || []);
const meta = i => `<div class="meta">${i.grade ? sig(i.grade) : ''}${i.url ? `<a href="${esc(i.url)}" rel="noopener noreferrer">Source</a>` : ''}${i.entry ? `<a class="deep-inline" href="${i.entry}">Read more</a>` : wikiRef(i.page)}</div>`;

/* ---------- the arithmetic of the climb ---------- */
const H = D.headline, P0 = H.tw * 1e12, Y0 = +(H.year || 2025), T1 = H.type1_w, K0 = H.k;
const kOf = W => (Math.log10(W) - 6) / 10;
const yearsTo = r => Math.log(T1 / P0) / Math.log(1 + r / 100);
const arrival = r => Math.round(Y0 + yearsTo(r));
const powerAt = (r, y) => Math.min(T1, P0 * Math.pow(1 + r / 100, y - Y0));
const fmtW = W => W >= 1e15 ? `${(W / 1e15).toFixed(W >= 9.95e15 ? 0 : 1)} PW` : `${(W / 1e12).toFixed(W >= 1e14 ? 0 : W >= 9.95e12 ? 0 : 1)} TW`;
const fmtX = m => m >= 100 ? Math.round(m).toLocaleString('en') : m >= 10 ? m.toFixed(0) : m.toFixed(1);
const CELLS = Math.ceil(T1 / P0);
const FAST = 7;

const saved = store.get('kardashev-climb', {});
let userRate = +saved.rate || FAST;
let rate = H.growth;
let view = (D.view_years || [2100]).includes(+saved.view) ? +saved.view : 2100;
const save = () => store.set('kardashev-climb', { rate: userRate, view, role, mode });

/* ---------- the planet and the HUD follow one number: the power being shown ---------- */
let hudW = P0, hudGoal = P0, hudRaf = 0;
function planet(W) {
  hudGoal = Math.max(P0, Math.min(T1, W));
  Sc.set((kOf(hudGoal) - K0) / (1 - K0));
  if (!hudRaf) hudRaf = requestAnimationFrame(hudStep);
}
function hudStep() {
  hudRaf = 0;
  const a = Math.log(hudW), b = Math.log(hudGoal);
  hudW = Math.exp(reduce || Math.abs(b - a) < .002 ? b : a + (b - a) * .09);
  $('hudW').textContent = fmtW(hudW);
  $('hudK').textContent = `K ${kOf(hudW).toFixed(4)}`;
  if (hudW !== hudGoal) hudRaf = requestAnimationFrame(hudStep);
}

/* ---------- words rise one by one ---------- */
function splitWords(el) {
  let i = 0;
  const walk = node => {
    for (const c of [...node.childNodes]) {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        for (const part of c.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(' '); continue; }
          const w = document.createElement('span');
          w.className = 'w';
          w.style.setProperty('--i', i++);
          w.textContent = part;
          frag.append(w);
        }
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && !c.classList.contains('w')) {
        if (c.children.length || c.textContent.length < 3) { c.style.setProperty('--i', i++); c.classList.add('w'); }
        else walk(c);
      }
    }
  };
  walk(el);
}
const say = (el, html) => { el.innerHTML = html; splitWords(el); };

/* ---------- 1. situation ---------- */
const builtDate = new Date(D.built + 'T12:00:00').toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' });
$('openDate').textContent = builtDate;

/* ---------- 2. the clock ---------- */
$('presets').innerHTML = D.rates.map(p => `<button type="button" data-r="${+p.rate}">${esc(p.rate)}%${p.label ? `<small>${esc(p.label)}</small>` : ''}</button>`).join('');
$('years').innerHTML = (D.view_years || [2100]).map(y => `<button type="button" data-y="${+y}">${+y}</button>`).join('');
say($('clockLine'), `At ${FAST}% a year: ${arrival(FAST)}. Within a lifetime, and ${arrival(H.growth) - arrival(FAST)} years sooner.`);
say($('endLine'), `Every point of growth pulls Type I closer by decades. At ${H.growth}% it arrives in ${arrival(H.growth)}; at ${FAST}%, in ${arrival(FAST)}.`);

let shownYear = null, yearRaf = 0;
function countYear(to, from) {
  const el = $('yr');
  cancelAnimationFrame(yearRaf);
  if (from != null) shownYear = from;
  if (shownYear === null || reduce) { el.textContent = to; shownYear = to; return; }
  const a = shownYear, t0 = performance.now(), dur = Math.min(1600, 500 + Math.abs(to - a) * 2.5);
  const step = now => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
    shownYear = Math.round(a + (to - a) * e);
    el.textContent = shownYear;
    if (k < 1) yearRaf = requestAnimationFrame(step);
  };
  yearRaf = requestAnimationFrame(step);
}

function update(fromYear) {
  const today = Math.abs(rate - H.growth) < .05;
  $('pre').textContent = today ? `At today's ${H.growth}% a year, Type I arrives in` : `At ${rate.toFixed(1)}% a year, Type I arrives in`;
  countYear(arrival(rate), fromYear);
  $('rateOut').textContent = `${rate.toFixed(1)}% a year`;
  const r = $('rate');
  r.value = rate;
  r.style.setProperty('--v', `${(rate - r.min) / (r.max - r.min) * 100}%`);
  r.setAttribute('aria-valuetext', `${rate.toFixed(1)}% a year, Type I in ${arrival(rate)}`);
  for (const b of $('presets').children) b.setAttribute('aria-pressed', Math.abs(+b.dataset.r - rate) < .05);
  for (const b of $('years').children) b.setAttribute('aria-pressed', +b.dataset.y === view);
  const W = powerAt(rate, view), k = kOf(W), dbl = Math.log(2) / Math.log(1 + rate / 100);
  $('readout').innerHTML = `<span>In ${view}</span><b>${esc(fmtW(W))}</b><span class="num">K ${k.toFixed(3)}</span><span>${W >= T1 ? 'Type I reached' : `${esc(fmtX(W / P0))}× today`}</span><span>Doubles every ${dbl.toFixed(dbl < 10 ? 1 : 0)} years</span>`;
  drawTraj();
  drawCells(cellsLive ? W / P0 : 1);
  if (here('clock') || here('lights', 1)) planet(W);
}
const setUserRate = r => { userRate = rate = r; save(); update(); };
$('rate').addEventListener('input', e => setUserRate(+e.target.value));
$('presets').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setUserRate(+b.dataset.r); });
$('years').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { view = +b.dataset.y; save(); update(); } });

const traj = $('traj');
function drawTraj() {
  const W = traj.clientWidth, Hh = traj.clientHeight;
  if (!W || !Hh) return;
  const narrow = W < 460, l = narrow ? 34 : 44, r = 12, t = 22, b = 26, span = 500, kmin = .7;
  const x = v => l + v / span * (W - l - r), y = k => t + (1 - (Math.min(k, 1) - kmin) / (1 - kmin)) * (Hh - t - b);
  const kAt = (rr, v) => kOf(P0 * Math.pow(1 + rr / 100, v));
  const path = rr => { let d = ''; for (let v = 0; v <= span; v += 2) { const k = kAt(rr, v); d += `${v ? 'L' : 'M'}${x(v).toFixed(1)} ${y(k).toFixed(1)}`; if (k >= 1) break; } return d; };
  let s = `<defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#ff9b48"/><stop offset="1" stop-color="#fff2d8"/></linearGradient>
  <filter id="gl" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  for (const k of [.7, .8, .9]) s += `<line x1="${l}" x2="${W - r}" y1="${y(k)}" y2="${y(k)}" stroke="rgba(170,190,240,.12)"/><text x="${l - 8}" y="${y(k) + 4}" text-anchor="end" font-size="12" fill="rgba(200,212,240,.6)">${k.toFixed(1)}</text>`;
  s += `<line x1="${l}" x2="${W - r}" y1="${y(1)}" y2="${y(1)}" stroke="rgba(255,226,178,.55)" stroke-dasharray="5 6"/><text x="${l - 8}" y="${y(1) + 4}" text-anchor="end" font-size="12" fill="#ffe2b2">1.0</text>`;
  s += `<text class="h" x="${W - r}" y="${y(1) - 9}" text-anchor="end" font-size="12" fill="#ffe2b2">Type I · 10¹⁶ W</text>`;
  for (let v = 0; v <= span; v += narrow ? 250 : 100) s += `<text x="${x(v)}" y="${Hh - 6}" text-anchor="${v === 0 ? 'start' : v === span ? 'end' : 'middle'}" font-size="12" fill="rgba(200,212,240,.6)">${Y0 + v}</text>`;
  let lastX = -1e9;
  for (const g of [10, 7, 5, 3]) {
    s += `<path d="${path(g)}" fill="none" stroke="rgba(190,210,255,.2)" stroke-width="1.3"/>`;
    const gx = x(yearsTo(g));
    if (gx - lastX > 26 && gx < W - r - 120 && Math.abs(g - rate) > .3) { s += `<text class="h" x="${gx}" y="${y(1) - 7}" text-anchor="middle" font-size="11" fill="rgba(200,212,240,.6)">${g}%</text>`; lastX = gx; }
  }
  s += `<path d="${path(H.growth)}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.6" stroke-dasharray="2 5"/>`;
  s += `<path d="${path(rate)}" fill="none" stroke="url(#tg)" stroke-width="3.2" stroke-linecap="round" filter="url(#gl)"/>`;
  const ya = yearsTo(rate);
  if (ya <= span) s += `<circle cx="${x(ya)}" cy="${y(1)}" r="9" fill="rgba(255,200,120,.25)"/><circle cx="${x(ya)}" cy="${y(1)}" r="5" fill="#fff"/>`;
  else s += `<text x="${W - r}" y="${y(kAt(rate, span)) - 10}" text-anchor="end" font-size="12" fill="#ffe2b2">Type I after ${Y0 + span}</text>`;
  const vv = view - Y0, kv = kAt(rate, vv);
  s += `<line x1="${x(vv)}" x2="${x(vv)}" y1="${t}" y2="${Hh - b}" stroke="rgba(120,200,255,.5)" stroke-dasharray="3 4"/>`;
  s += `<circle cx="${x(vv)}" cy="${y(kv)}" r="6" fill="#78c8ff" stroke="#03040a" stroke-width="2"/>`;
  s += `<circle cx="${x(0)}" cy="${y(K0)}" r="5" fill="#fff"/><text class="h" x="${x(0) + 10}" y="${y(K0) + 19}" font-size="12" fill="#fff">Today ${K0.toFixed(3)}</text>`;
  traj.innerHTML = s;
  $('kView').textContent = `Planet shows ${view}`;
}
new ResizeObserver(drawTraj).observe(traj);

/* ---------- 3. 526 lights ---------- */
const cells = $('cells');
let cellsLive = false;
cells.innerHTML = Array.from({ length: CELLS }, (_, i) => `<i style="--d:${(i % 23) * 9 + Math.floor(i / 23) * 7}ms"></i>`).join('');
cells.setAttribute('aria-label', `${CELLS} cells; each is today's total human power use. Type I needs all of them.`);
function drawCells(m) {
  const kids = cells.children;
  for (let i = 0; i < CELLS; i++) {
    const f = Math.max(0, Math.min(1, m - i));
    kids[i].className = f >= 1 ? 'on' : f > 0 ? 'part' : '';
    if (f > 0 && f < 1) kids[i].style.setProperty('--f', f.toFixed(3));
  }
  const n = powerAt(rate, view) / P0;
  const others = [[H.growth, `today's ${H.growth}%`], [FAST, `${FAST}%`]].filter(([r]) => Math.abs(r - rate) > .05).map(([r, l]) => `At ${l}: ${esc(fmtX(powerAt(r, view) / P0))}.`).join(' ');
  $('cellsCap').innerHTML = `At ${rate.toFixed(1)}% a year, ${view} runs on <b>${esc(fmtX(n))}</b> of them${n >= CELLS ? ': Type I' : ''}. <span>${others} Change the rate in the previous scene.</span>`;
}
const RO = [
  { v: `${H.tw} TW`, p: `Average power, all energy, ${Y0}`, grade: 'checked', url: H.source, page: H.page },
  { v: K0.toFixed(4), p: 'Kardashev score, K = (log₁₀W − 6) / 10', grade: 'derived', url: H.source, page: H.page },
  { v: `${H.growth}%`, p: 'Growth a year, 2015 to 2025', grade: 'checked', url: H.source, page: H.page },
  { v: `${H.elec_tw} TW`, p: `Electricity, growing ${H.elec_growth}% a year`, grade: 'checked', url: H.source, page: H.page },
  { v: `+${H.k_step_tw} TW`, p: 'Needed for each 0.01 step in K', grade: 'derived', url: H.source, page: H.page }
];
$('readouts').innerHTML = RO.map((o, i) => `<div class="ro" style="--i:${i}"><div class="v">${esc(o.v)}</div><p>${esc(o.p)}</p>${meta(o)}</div>`).join('');

/* ---------- 4. instruments: one per beat ---------- */
const GAUGE_DEEP = {
  nuclear: [['read/critical-path/', 'Critical path'], ['read/approaches-fission/', 'Fission survey']],
  solar: [['read/solar-storage/', 'Solar plus storage'], ['read/grid-transmission/', 'Grid and transmission']],
  launch: [['read/launch-cadence/', 'Launch cadence']],
  fusion: [['read/fusion-worldwide/', 'Fusion programmes worldwide']],
};
const deepLinks = (links) => links && links.length ? `<nav class="deep in-slide" aria-label="Dig deeper"><span class="deep-l">Dig deeper</span>${links.map(([h, t]) => `<a href="${esc(h)}">${esc(t)} <span aria-hidden="true">→</span></a>`).join('')}</nav>` : '';
const POSE_OF = { solar: 'sun', launch: 'high', nuclear: 'orbit', fusion: 'rise' };
function meter(g) {
  const f = v => Math.max(0, Math.min(1, v / g.max)) * 100;
  return `<div class="meter"><div class="bar"><i class="val" style="--w:${Math.max(f(g.value), g.value ? 1 : 0).toFixed(2)}%"></i>${g.ghost != null ? `<i class="gh" style="--x:${f(g.ghost).toFixed(2)}%"></i>` : ''}${g.target != null ? `<i class="tg" style="--x:${f(g.target).toFixed(2)}%"></i>` : ''}</div>
    <ul class="marks">${g.ghost_label ? `<li class="m-g">${esc(g.ghost_label)}</li>` : ''}${g.target_label ? `<li class="m-t">${esc(g.target_label)}</li>` : ''}</ul></div>`;
}
$('gauges').innerHTML = D.gauges.map((g, i) => `<article class="slide gauge ${esc(g.status.replace(/\s/g, ''))}" data-b="${i + 1}-${i + 1}" data-pose="${POSE_OF[g.id] || 'orbit'}">
  <p class="kicker">Instrument ${i + 1} of ${D.gauges.length} · <span class="status"><i></i>${esc(g.status)}</span></p>
  <div class="big"><b class="count" style="--n:${Math.max(3, String(g.display).length)}" data-to="${esc(g.display)}">${esc(g.display)}</b><span>${esc(g.unit)}</span></div>
  <h3>${esc(g.name)}</h3>
  ${meter(g)}
  <p class="note">${esc(g.note)}</p>${meta(g)}</article>`).join('');
$('instruments').dataset.beats = D.gauges.length + 1;

/* ---------- 5. build clock: a race in real time, a quarter second per year ---------- */
const bt = D.buildtimes, btMax = Math.max(...bt.rows.map(r => r[1])), btMin = Math.min(...bt.rows.map(r => r[1]));
const SEC_PER_YEAR = .26;
$('raceSub').textContent = 'Mean years from first concrete to grid connection, reactors completed 2015 to 2024.';
$('raceBox').innerHTML = `<div class="race-clock"><span>Elapsed</span><b id="raceT">0.0</b><span>years</span></div>
  ${bt.rows.map(([who, v, n]) => `<div class="lane ${v === btMin ? 'fast' : v === btMax ? 'slow' : ''}" data-v="${v}"><span class="who">${esc(who)}<small>${esc(n)} unit${n === 1 ? '' : 's'}</small></span><div class="beam"><i></i></div><b>${esc(v)} yr</b></div>`).join('')}
  <p class="fine">${esc(bt.note)}</p>${meta({ ...bt, entry: 'kb/factory-and-crew/' })}`;
let raceRaf = 0;
function race(run) {
  cancelAnimationFrame(raceRaf);
  const lanes = [...$('raceBox').querySelectorAll('.lane')];
  const paint = yrs => {
    $('raceT').textContent = Math.min(yrs, btMax).toFixed(1);
    for (const l of lanes) {
      const v = +l.dataset.v;
      l.querySelector('.beam i').style.width = `${Math.min(yrs, v) / btMax * 100}%`;
      l.classList.toggle('done', yrs >= v);
    }
  };
  if (!run || reduce) { paint(run ? btMax : 0); return; }
  const t0 = performance.now();
  const step = now => { const yrs = (now - t0) / 1000 / SEC_PER_YEAR; paint(yrs); if (yrs < btMax) raceRaf = requestAnimationFrame(step); };
  raceRaf = requestAnimationFrame(step);
}

/* ---------- 6, 7. brakes and thrust: one measured force per beat ---------- */
const PAGE_TITLE = D.public_titles || {};
const pageDeep = p => {
  const m = /^wiki\/pages\/(.+)\.md$/.exec(p || '');
  if (!m || !PUBLIC.has(m[1])) return [];
  return [[`read/${READ[m[1]] || m[1]}/`, PAGE_TITLE[m[1]] || 'This topic']];
};
const mini = i => !i.bars ? '' : (() => {
  const mx = Math.max(...i.bars.map(b => b[1])) || 1;
  return `<div class="mini">${i.bars.map(([l, v]) => `<div class="lane"><span class="who">${esc(l)}</span><div class="beam"><i style="--w:${Math.max(v / mx * 100, v ? 1.5 : 0).toFixed(1)}%"></i></div><b>${esc(v.toLocaleString('en'))} ${esc(i.bar_unit)}</b></div>`).join('')}</div>`;
})();
const forces = (list, el, sec, word) => {
  el.innerHTML = list.map((f, i) => `<article class="slide force" data-b="${i + 1}-${i + 1}">
    <div class="fm"><p class="kicker">${word} ${i + 1} of ${list.length}</p><b style="--n:${Math.max(4, String(f.metric).length)}">${esc(f.metric)}</b><span>${esc(f.unit)}</span></div>
    <div class="fb"><h3>${esc(f.title)}</h3><p>${esc(f.body)}</p>${mini(f)}${meta(f)}</div></article>`).join('');
  sec.dataset.beats = list.length + 1;
};
// Figures whose research page was split, or whose topic sits in another entry, name their entry here.
const FIGURE_ENTRY = {
  'Years of paperwork before concrete': 'kb/licensing-cycle-times/',
  'Enrichment is coming back': 'kb/fission-survey/',
  'Capital is flowing into fusion': 'kb/fusion-programmes/',
  'A 20 tesla superconducting magnet': 'kb/fusion-programmes/',
  'Plasma held for 1,066 seconds': 'kb/fusion-survey/',
  'Order reactors in series': 'kb/factory-and-crew/',
  'Make solar stack, not swap': 'kb/decade-of-solar-and-grid/',
  'Open the long path': 'data/approaches/'
};
const withEntry = x => FIGURE_ENTRY[x.title] ? { ...x, entry: FIGURE_ENTRY[x.title] } : x;
forces(D.drag.map(withEntry), $('drag'), $('brakes'), 'Brake');
forces(D.thrust.map(withEntry), $('thrustSlides'), $('thrust'), 'Engine');

/* ---------- 8. gates ---------- */
const GATE_DEEP = {
  1: [['read/fission-series-financing/', 'Series financing'], ['read/series-owners/', 'Who is contracting a batch']],
  2: [['read/solar-decade-grid/', 'A decade of solar and grid'], ['read/grid-transmission/', 'Grid and transmission']],
  3: [['read/fusion-worldwide/', 'Fusion programmes'], ['read/space-solar-beamed/', 'Space solar']],
};
$('gateSlides').innerHTML = D.gates.map((g, i) => `<article class="slide gate" data-b="${i + 1}-${i + 1}"><p class="kicker">Gate ${esc(g.rank)} · ${esc(g.when)}</p><h3>${esc(g.title)}</h3><p>${esc(g.body)}</p>${meta(withEntry(g))}</article>`).join('');
$('gates').dataset.beats = D.gates.length + 1;
let routeHot = 0;
function drawRoute(hot = routeHot) {
  routeHot = hot;
  const n = D.gates.length, W = Math.max(440, Math.min(1000, $('route').clientWidth || 1000)), Hh = 120, y = 62;
  const xs = D.gates.map((g, i) => 120 + (i + 1) * (W - 240) / (n + 1));
  let s = `<defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#ff9b48"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>`;
  s += `<path d="M40 ${y} C 300 ${y - 50}, 700 ${y + 50}, ${W - 40} ${y - 6}" fill="none" stroke="rgba(160,190,240,.25)" stroke-width="2" stroke-dasharray="3 9"/>`;
  const reach = hot ? xs[Math.min(hot, n) - 1] : 40;
  s += `<clipPath id="rc"><rect x="0" y="0" width="${reach}" height="${Hh}" class="rc"/></clipPath><path d="M40 ${y} C 300 ${y - 50}, 700 ${y + 50}, ${W - 40} ${y - 6}" fill="none" stroke="url(#rg)" stroke-width="3" clip-path="url(#rc)"/>`;
  const yAt = x => { const t = (x - 40) / (W - 80); return y * (1 - t) ** 3 + 3 * (y - 50) * (1 - t) ** 2 * t + 3 * (y + 50) * (1 - t) * t * t + (y - 6) * t ** 3; };
  s += `<circle cx="40" cy="${y}" r="7" fill="#ffb65c"/><text x="40" y="${y + 34}" font-size="15" fill="rgba(210,222,245,.8)">Today · 19 TW</text>`;
  s += `<circle cx="${W - 40}" cy="${y - 6}" r="7" fill="#fff"/><text x="${W - 40}" y="${y + 28}" text-anchor="end" font-size="15" fill="#ffe2b2">Type I</text>`;
  xs.forEach((x, i) => {
    const on = hot === i + 1, past = hot > i + 1, yy = yAt(x);
    s += `<g class="node${on ? ' hot' : ''}"><circle cx="${x}" cy="${yy}" r="${on ? 24 : 18}" fill="rgba(3,4,10,.9)" stroke="${on || past ? '#ffc46b' : 'rgba(160,190,240,.4)'}" stroke-width="${on ? 3 : 1.5}"/><text x="${x}" y="${yy + 6}" text-anchor="middle" font-size="17" fill="#fff" font-family="Unbounded,sans-serif">${i + 1}</text></g>`;
  });
  $('route').setAttribute('viewBox', `0 0 ${W} ${Hh}`);
  $('route').innerHTML = s;
}
new ResizeObserver(() => drawRoute()).observe($('route'));

/* ---------- 9. your post ---------- */
const ICON = {
  hands: '<path d="M3.5 17.5h17M5.5 17.5v-1.5a6.5 6.5 0 0 1 13 0v1.5M10 10V5.8h4V10M3.5 17.5c0 1.4 1 2.2 2.4 2.2h12.2c1.4 0 2.4-.8 2.4-2.2"/>',
  operate: '<circle cx="12" cy="12" r="1.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/>',
  study: '<path d="M9 3h6M10 3v6.2L4.6 18.8A1.5 1.5 0 0 0 5.9 21h12.2a1.5 1.5 0 0 0 1.3-2.2L14 9.2V3M7 15h10"/>',
  code: '<path d="M8 7.5 3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5M13.8 4.5l-3.6 15"/>',
  found: '<path d="M12 2.5c3 2.4 4.4 5.8 4.2 10.2L14 17h-4l-2.2-4.3C7.6 8.3 9 4.9 12 2.5z"/><circle cx="12" cy="9.2" r="1.7"/>',
  research: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.4 15.4 5.1 5.1"/>'
};
const roles = [...new Map(D.actions.map(a => [a.who, a.label])).entries()];
let role = roles.some(r => r[0] === saved.role) ? saved.role : roles[0][0];
function drawRoles() {
  $('roles').innerHTML = roles.map(([k, l]) => `<button type="button" data-k="${esc(k)}" aria-pressed="${k === role}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k] || ICON.research}</svg><span>${esc(l)}</span></button>`).join('');
  $('briefs').innerHTML = D.actions.filter(a => a.who === role).map(a => `<article class="brief"><div><h3>${esc(a.title)}</h3><p>${esc(a.body)}</p></div>
    <div class="side"><div class="kv"><span>Why it matters</span><b>${esc(a.fact)}</b></div><div class="kv"><span>Time to first contribution</span><b>${esc(a.time)}</b></div>
    ${a.url ? `<a class="cta" href="${esc(a.url)}" rel="noopener noreferrer">First step</a>` : ''}<div class="meta"><a class="deep-inline" href="${a.who === 'found' ? 'guides/actions-for-companies/' : a.who === 'research' ? 'whats-new/' : 'guides/actions-for-people/'}">Read more</a></div></div></article>`).join('');
}
$('roles').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; role = b.dataset.k; save(); drawRoles(); });
drawRoles();
$('avoid').innerHTML = D.avoid.map(t => `<li>${esc(t)}</li>`).join('');

/* ---------- 10. what's new ---------- */
// Watch entries point at a source; a pointer into the research session log is not shown.
const noLog = i => ({ ...i, page: /^wiki\/log\//.test(i.page || '') ? '' : i.page });
$('newDate').textContent = `updated ${builtDate}`;
const WATCH_ENTRY = [[/San'ao/, 'kb/fission-survey/'], [/EDF/, 'kb/series-financing/'], [/RAPP-8/, 'kb/series-financing/'], [/orbital attempts/, 'kb/launch-cadence/'], [/Starship/, 'kb/space-industry-survey/']];
$('watch').innerHTML = D.watch.map(w => { const hit = WATCH_ENTRY.find(([re]) => re.test(w.text)); return `<div class="wi"><time datetime="${esc(w.date)}">${esc(w.date)}</time><span>${esc(w.text)}</span>${meta({ ...noLog(w), entry: hit ? hit[1] : undefined })}</div>`; }).join('');

/* ---------- 11. frontier ---------- */
// Show each open question as its question, without the research notes that follow it.
const shortQ = q => {
  let t = q.replace(/\s+/g, ' ').trim();
  const m = /^(.+?\?)(\s|$)/.exec(t);
  if (m) return m[1];
  const d = /^(.+?\.)(\s|$)/.exec(t);
  return d ? d[1] : t;
};
const open = D.questions.filter(q => !q.answered), done = D.questions.filter(q => q.answered);
say($('qHead'), `${open.length} questions would change the plan.`);
$('qDone').textContent = done.length ? `${done.length} answered so far, each against primary sources.` : '';
$('qlist').innerHTML = open.map(q => `<li><span class="qp ${q.p === 'P1' ? 'p1' : ''}">${esc(q.p)}</span><span>${esc(shortQ(q.q))}</span></li>`).join('') || '<li>Every question is answered.</li>';

/* ---------- 12. end ---------- */
$('legend').innerHTML = Object.keys(GRADE).map(g => `<li>${sig(g)}<span>${esc(GRADE_HELP[g])}</span></li>`).join('');
$('built').textContent = `Every figure here comes from a primary source and carries a signal strength. Figures updated ${builtDate}. To go further, dig deeper into the topics and data.`;

/* ---------- sources per scene ---------- */
const SRC = {
  open: [{ label: `World primary energy ${Y0}: ${H.tw} TW, K ${K0}`, grade: 'checked', url: H.source, page: H.page }, { label: `Type I: 10¹⁶ W, ${CELLS} times ${Y0}`, grade: 'derived', url: H.source, page: H.page }],
  clock: [{ label: `${H.tw} TW in ${Y0}, growing ${H.growth}% a year`, grade: 'checked', url: H.source, page: H.page }, { label: 'Years to Type I = ln(10¹⁶ / P₀) / ln(1 + r)', grade: 'derived', page: H.page }],
  lights: RO.map(o => ({ label: `${o.v}: ${o.p}`, grade: o.grade, url: o.url, page: o.page })),
  instruments: D.gauges.map(g => ({ label: `${g.name}: ${g.display} ${g.unit}`, grade: g.grade, url: g.url, page: g.page })),
  race: [{ label: bt.note, grade: bt.grade, url: bt.url, page: bt.page }],
  brakes: D.drag.map(f => ({ label: `${f.title}: ${f.metric} ${f.unit}`, grade: f.grade, url: f.url, page: f.page })),
  thrust: D.thrust.map(f => ({ label: `${f.title}: ${f.metric} ${f.unit}`, grade: f.grade, url: f.url, page: f.page })),
  gates: D.gates.map(g => ({ label: `Gate ${g.rank}: ${g.title}`, page: g.page })),
  you: D.actions.map(a => ({ label: a.title, grade: a.grade, url: a.url, page: a.page })),
  new: D.watch.map(w => noLog({ label: `${w.date}: ${w.text}`, grade: w.grade, url: w.url, page: w.page })),
  frontier: [{ label: `${D.questions.length} questions, ${open.length} open` }],
  end: [{ label: 'Every figure on this site links to its primary source.', page: 'kb/energy-baseline/' }]
};

/* ======================= deck engine ======================= */
const body = document.body;
const scenes = [...document.querySelectorAll('.scene')].map(el => {
  el.querySelectorAll('.say').forEach(s => { if (!s.querySelector('.w')) splitWords(s); });
  return {
    el, id: el.id, title: el.dataset.title, pose: el.dataset.pose || 'orbit', beats: +el.dataset.beats || 1,
    parts: [...el.querySelectorAll('[data-b]')].map(n => { const [a, b] = n.dataset.b.split('-'); return { n, a: +a, b: b === undefined ? 1e9 : +b }; })
  };
});
let cur = -1, beat = 0, mode = saved.mode === 'read' || saved.mode === 'deck' ? saved.mode : reduce ? 'read' : 'deck';
const here = (id, minBeat = 0) => mode === 'deck' ? scenes[cur]?.id === id && beat >= minBeat : false;

// What each scene does to the planet and its own animations, at a beat.
const HOOK = {
  open(b) { Sc.pose('deep'); planet(b === 1 || b === 2 ? T1 : P0); },
  clock(b, prev) {
    if (b === 0) { rate = H.growth; update(prev < 0 ? Y0 + 1 : null); }
    else if (b === 1) { rate = FAST; update(); }
    else { rate = userRate; update(); }
  },
  lights(b) { cellsLive = b >= 1; rate = userRate; update(); if (b === 0) planet(P0); },
  race(b, dir) { if (b === 0) race(false); else if (dir < 1) race(true); planet(P0); },
  gates(b) { drawRoute(b); planet(P0); },
  end() { planet(T1); }
};
const leaveHook = { lights() { cellsLive = false; }, race() { race(false); } };

function apply(dir) {
  const s = scenes[cur];
  for (const p of s.parts) {
    const on = beat >= p.a && beat <= p.b;
    p.n.classList.toggle('on', on);
    p.n.classList.toggle('past', on && p.a < beat && p.n.classList.contains('say'));
    if (on && p.a === beat) countUp(p.n);
  }
  // On a phone a new beat can land below the fold: bring it up.
  const fresh = dir >= 0 && dir < beat && s.parts.find(p => p.a === beat && p.n.offsetParent);
  if (fresh) requestAnimationFrame(() => { const r = fresh.n.getBoundingClientRect(); if (r.top > innerHeight * .6) fresh.n.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' }); });
  const slide = s.parts.find(p => p.n.dataset.pose && beat >= p.a && beat <= p.b);
  Sc.pose(slide ? slide.n.dataset.pose : s.pose);
  (HOOK[s.id] || (() => planet(P0)))(beat, dir);
  $('hudT').textContent = s.title;
  $('hudN').textContent = `${String(cur + 1).padStart(2, '0')} / ${String(scenes.length).padStart(2, '0')}`;
  rail.querySelectorAll('button').forEach((b, i) => {
    b.toggleAttribute('aria-current', i === cur);
    b.style.setProperty('--f', i < cur ? 1 : i === cur ? (beat + 1) / s.beats : 0);
  });
  history.replaceState(null, '', `#${s.id}${beat ? '/' + beat : ''}`);
  if (!$('sources').hidden) fillSources();
}

function go(i, b = 0) {
  i = Math.max(0, Math.min(scenes.length - 1, i));
  if (mode === 'read') { scenes[i].el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return; }
  const prevBeat = i === cur ? beat : -1;
  if (i !== cur) {
    const old = scenes[cur];
    if (old) {
      old.el.classList.remove('active');
      old.parts.forEach(p => p.n.classList.remove('on', 'past'));
      leaveHook[old.id]?.();
      if ((old.pose === 'deep') !== (scenes[i].pose === 'deep')) Sc.pose(scenes[i].pose, true);
    }
    cur = i;
    scenes[i].el.classList.add('active');
    scenes[i].el.scrollTop = 0;
    body.dataset.scene = scenes[i].id;
  }
  beat = Math.max(0, Math.min(scenes[i].beats - 1, b));
  apply(prevBeat);
}
const next = () => beat < scenes[cur].beats - 1 ? go(cur, beat + 1) : cur < scenes.length - 1 && go(cur + 1, 0);
const prev = () => beat > 0 ? go(cur, beat - 1) : cur > 0 && go(cur - 1, scenes[cur - 1].beats - 1);

// Numbers count up the first time they appear in a beat.
function countUp(root) {
  if (reduce) return;
  root.querySelectorAll('.count').forEach(el => {
    const txt = el.dataset.to, m = /^([^\d]*)([\d,]+)(.*)$/.exec(txt);
    if (!m) return;
    const to = +m[2].replace(/,/g, ''), t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / 1100), e = 1 - Math.pow(1 - k, 3);
      el.textContent = m[1] + Math.round(to * e).toLocaleString('en') + m[3];
      if (k < 1 && scenes[cur]?.el.contains(el)) requestAnimationFrame(step); else el.textContent = txt;
    };
    requestAnimationFrame(step);
  });
}

/* rail, index, sources, help */
const rail = $('rail');
rail.innerHTML = scenes.map((s, i) => `<button type="button" data-i="${i}" title="${esc(s.title)}"><span>${esc(s.title)}</span></button>`).join('');
rail.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i, 0); });

const firstLine = s => (s.el.querySelector('h1,h2')?.textContent || '').trim();
function fillIndex() {
  $('ovGrid').innerHTML = scenes.map((s, i) => `<li><button type="button" data-i="${i}" class="pose-${esc(s.pose)}" ${i === cur ? 'aria-current="true"' : ''}><span class="n">${String(i + 1).padStart(2, '0')}</span><b>${esc(s.title)}</b><span class="l">${esc(firstLine(s))}</span></button></li>`).join('');
}
$('ovGrid').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { hideAll(); go(+b.dataset.i, 0); } });
function fillSources() {
  const s = scenes[cur] || scenes[0];
  $('srcHead').textContent = `Sources · ${s.title}`;
  $('srcList').innerHTML = (SRC[s.id] || []).map(x => `<li><p>${esc(x.label)}</p>${meta(x)}</li>`).join('');
}
const panels = ['index', 'sources', 'help'];
function show(id) { panels.forEach(p => { $(p).hidden = p !== id; }); body.classList.add('modal'); $(id).querySelector('[data-close]').focus(); }
function hideAll() { panels.forEach(p => { $(p).hidden = true; }); body.classList.remove('modal'); }
const toggle = (id, fill) => { if (!$(id).hidden) return hideAll(); fill?.(); show(id); };
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', hideAll));
for (const id of ['index', 'help']) $(id).addEventListener('click', e => { if (e.target === $(id)) hideAll(); });
$('btnIdx').addEventListener('click', () => toggle('index', fillIndex));
$('btnSrc').addEventListener('click', () => toggle('sources', fillSources));
$('btnRead').addEventListener('click', () => setMode(mode === 'read' ? 'deck' : 'read'));
$('endRead').addEventListener('click', () => setMode('read'));

/* input: keys, wheel, swipe, hash */
const typing = t => t.closest('input,textarea,select,[contenteditable]');
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (k === 'Escape') { if (body.classList.contains('modal')) { hideAll(); e.preventDefault(); } return; }
  if (k === '?') { toggle('help'); return; }
  if (typing(e.target)) return;
  if (k === 'o' || k === 'O') return toggle('index', fillIndex);
  if (k === 'n' || k === 'N') return toggle('sources', fillSources);
  if (k === 'r' || k === 'R') return setMode(mode === 'read' ? 'deck' : 'read');
  if (mode !== 'deck' || body.classList.contains('modal')) return;
  const onButton = e.target.closest('button,a');
  if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(k) || (k === ' ' && !onButton)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(k)) { e.preventDefault(); prev(); }
  else if (k === 'Home') { e.preventDefault(); go(0); }
  else if (k === 'End') { e.preventDefault(); go(scenes.length - 1); }
  else if (/^[1-9]$/.test(k)) go(+k - 1);
});

// A scroll inside a panel that can still scroll belongs to the panel.
const canScroll = (t, dy) => {
  for (let el = t; el && el !== body; el = el.parentElement) {
    if (el.scrollHeight > el.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(el).overflowY)) {
      if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 2 : el.scrollTop > 2) return true;
    }
  }
  return false;
};
let wheelAcc = 0, wheelLock = false, wheelQuiet = 0, wheelLast = 0;
addEventListener('wheel', e => {
  if (mode !== 'deck' || body.classList.contains('modal')) return;
  if (canScroll(e.target, e.deltaY)) return;
  e.preventDefault();
  const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX, mag = Math.abs(d);
  clearTimeout(wheelQuiet);
  wheelQuiet = setTimeout(() => { wheelAcc = 0; wheelLock = false; wheelLast = 0; }, 200);
  // One gesture, one step. Trackpad inertia decays; a fresh push breaks the lock early.
  if (wheelLock && !(mag > 12 && mag > wheelLast * 1.8)) { wheelLast = mag; return; }
  wheelLock = false;
  wheelLast = mag;
  wheelAcc += d;
  if (Math.abs(wheelAcc) > 40) { wheelAcc > 0 ? next() : prev(); wheelAcc = 0; wheelLock = true; }
}, { passive: false });

let touch = null;
addEventListener('touchstart', e => { if (mode === 'deck' && e.touches.length === 1) touch = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: e.target }; }, { passive: true });
addEventListener('touchend', e => {
  if (!touch || mode !== 'deck' || body.classList.contains('modal')) return;
  const dx = e.changedTouches[0].clientX - touch.x, dy = e.changedTouches[0].clientY - touch.y;
  const t = touch.t; touch = null;
  if (t.closest('input[type=range]')) return;
  if (Math.abs(dy) > 46 && Math.abs(dy) > Math.abs(dx)) { if (!canScroll(t, -dy)) (dy < 0 ? next : prev)(); }
  else if (Math.abs(dx) > 60) (dx < 0 ? next : prev)();
}, { passive: true });

// The deck owns the screen; stop the page itself from scrolling under a swipe.
addEventListener('touchmove', e => { if (mode === 'deck' && !body.classList.contains('modal') && touch && !canScroll(touch.t, touch.y - e.touches[0].clientY)) e.preventDefault(); }, { passive: false });

function fromHash() {
  const [id, b] = decodeURIComponent(location.hash.slice(1)).split('/');
  const i = scenes.findIndex(s => s.id === id);
  return i < 0 ? [0, 0] : [i, +b || 0];
}
addEventListener('hashchange', () => { const [i, b] = fromHash(); if (i !== cur || b !== beat) go(i, b); });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const [id, b] = a.getAttribute('href').slice(1).split('/');
  const i = scenes.findIndex(s => s.id === id);
  if (i < 0) return;
  e.preventDefault();
  hideAll();
  go(i, +b || 0);
});

/* idle: the cursor and chrome step back while you watch */
let idleT = 0;
const wake = () => { body.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(() => { if (mode === 'deck' && !body.classList.contains('modal')) body.classList.add('idle'); }, 2600); };
addEventListener('pointermove', wake, { passive: true });
addEventListener('keydown', wake);

/* read mode: the same scenes as one long page; the camera follows the scroll */
const readSpy = new IntersectionObserver(es => {
  if (mode !== 'read') return;
  for (const e of es) {
    if (!e.isIntersecting) continue;
    const i = scenes.findIndex(s => s.el === e.target), s = scenes[i];
    cur = i;
    Sc.pose(s.pose);
    if (s.id === 'race') race(true);
    if (s.id === 'clock' || s.id === 'lights') { rate = userRate; cellsLive = true; update(); planet(powerAt(rate, view)); }
    else planet(s.id === 'end' ? T1 : P0);
    $('hudT').textContent = s.title;
    $('hudN').textContent = `${String(i + 1).padStart(2, '0')} / ${String(scenes.length).padStart(2, '0')}`;
  }
}, { rootMargin: '-45% 0px -50% 0px' });

function setMode(m, startBeat = 0) {
  mode = m;
  save();
  body.classList.toggle('read', m === 'read');
  body.classList.toggle('deck', m === 'deck');
  $('btnRead').textContent = m === 'read' ? 'Scenes' : 'Read';
  hideAll();
  const at = Math.max(cur, 0);
  if (m === 'read') {
    body.classList.remove('idle');
    scenes.forEach(s => { s.el.classList.remove('active'); s.parts.forEach(p => p.n.classList.add('on')); });
    rate = userRate; cellsLive = true; update(); race(false); drawRoute(D.gates.length);
    scenes.forEach(s => readSpy.observe(s.el));
    requestAnimationFrame(() => scenes[at].el.scrollIntoView());
  } else {
    scenes.forEach(s => { readSpy.unobserve(s.el); s.parts.forEach(p => p.n.classList.remove('on', 'past')); });
    scrollTo(0, 0);
    cur = -1;
    go(at, startBeat);
  }
}

/* ---------- start ---------- */
Sc.init($('scene'));
drawRoute(0);
const [i0, b0] = fromHash();
cur = i0;
setMode(mode, b0);
wake();
}
