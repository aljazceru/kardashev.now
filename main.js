/* Renders the site from window.KDATA (built by build.py from the research wiki).
   Text from the data file is always escaped before it reaches the page. */
{
'use strict';
const D = window.KDATA;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

/* ---------- evidence: signal strength, sources ---------- */
const GRADE = { checked: [4, 'Verified'], derived: [4, 'Derived'], extract: [3, 'Extract'], scan: [2, 'Scan note'], claim: [1, 'Company claim'] };
const GRADE_HELP = {
  checked: 'Re-read from the primary source in a research session.',
  derived: 'Arithmetic on verified figures, shown with its formula.',
  extract: 'Quoted from a deep-dive fetch of the source, not re-opened since.',
  scan: 'From the first scan of the source; not yet re-read.',
  claim: 'What a company says about itself.'
};
const sig = g => { const [n, l] = GRADE[g] || [0, g || '']; return `<span class="sig s${n}" title="${esc(GRADE_HELP[g] || '')}"><i></i><i></i><i></i><i></i><b>${esc(l)}</b></span>`; };
const wikiRef = p => !p ? '' : D.wiki_base ? `<a href="${esc(D.wiki_base + p)}" rel="noopener">${esc(p.split('/').pop())}</a>` : `<span>${esc(p.split('/').pop())}</span>`;
const meta = i => `<div class="meta">${i.grade ? sig(i.grade) : ''}${i.url ? `<a href="${esc(i.url)}" rel="noopener noreferrer">Source</a>` : ''}${wikiRef(i.page)}</div>`;

/* ---------- the arithmetic of the climb ---------- */
const H = D.headline, P0 = H.tw * 1e12, Y0 = +(H.year || 2025), T1 = H.type1_w, K0 = H.k;
const kOf = W => (Math.log10(W) - 6) / 10;
const yearsTo = r => Math.log(T1 / P0) / Math.log(1 + r / 100);
const powerAt = (r, y) => Math.min(T1, P0 * Math.pow(1 + r / 100, y - Y0));
const fmtW = W => W >= 1e15 ? `${(W / 1e15).toFixed(W >= 9.95e15 ? 0 : 1)} PW` : `${(W / 1e12).toFixed(W >= 1e14 ? 0 : W >= 9.95e12 ? 0 : 1)} TW`;
const fmtX = m => m >= 100 ? Math.round(m).toLocaleString('en') : m >= 10 ? m.toFixed(0) : m.toFixed(1);
const CELLS = Math.ceil(T1 / P0);

const saved = store.get('kardashev-climb', {});
let rate = +saved.rate || H.growth;
let view = (D.view_years || [2100]).includes(+saved.view) ? +saved.view : 2100;
let shownYear = null;

/* ---------- hero ---------- */
$('pill').innerHTML = `<b>Updated</b><span>${esc(new Date(D.built + 'T12:00:00').toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' }))} · ${D.log.length} research sessions<span class="pg"> · ${D.pages.length} pages</span></span>`;
$('presets').innerHTML = D.rates.map(p => `<button type="button" data-r="${+p.rate}">${esc(p.rate)}%${p.label ? `<small>${esc(p.label)}</small>` : ''}</button>`).join('');
$('years').innerHTML = (D.view_years || [2100]).map(y => `<button type="button" data-y="${+y}">${+y}</button>`).join('');

function countYear(to) {
  const el = $('yr');
  if (shownYear === null || reduce) { el.textContent = to; shownYear = to; return; }
  const from = shownYear, t0 = performance.now();
  shownYear = to;
  const step = now => {
    const k = Math.min(1, (now - t0) / 650), e = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(from + (to - from) * e);
    if (k < 1 && shownYear === to) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function update() {
  const ya = yearsTo(rate), arrive = Math.round(Y0 + ya);
  const today = Math.abs(rate - H.growth) < .05;
  $('pre').textContent = today ? `At today's ${H.growth}% a year, humanity reaches` : `At ${rate.toFixed(1)}% a year, humanity reaches`;
  countYear(arrive);
  $('rateOut').textContent = `${rate.toFixed(1)}% a year`;
  const r = $('rate');
  r.value = rate;
  r.style.setProperty('--v', `${(rate - r.min) / (r.max - r.min) * 100}%`);
  r.setAttribute('aria-valuetext', `${rate.toFixed(1)}% a year, Type I in ${arrive}`);
  for (const b of $('presets').children) b.setAttribute('aria-pressed', Math.abs(+b.dataset.r - rate) < .05);
  for (const b of $('years').children) b.setAttribute('aria-pressed', +b.dataset.y === view);
  const W = powerAt(rate, view), k = kOf(W), dbl = Math.log(2) / Math.log(1 + rate / 100);
  $('readout').innerHTML = `<span>In ${view}</span><b>${esc(fmtW(W))}</b><span class="num">K ${k.toFixed(3)}</span><span>${W >= T1 ? 'Type I reached' : `${esc(fmtX(W / P0))}× today`}</span><span>Power doubles every ${dbl.toFixed(dbl < 10 ? 1 : 0)} years</span>`;
  if (window.Scene) Scene.set((k - K0) / (1 - K0));
  drawTraj();
  drawCells();
  save();
}
function save() { store.set('kardashev-climb', { rate, view, role }); }

$('rate').addEventListener('input', e => { rate = +e.target.value; update(); });
$('presets').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { rate = +b.dataset.r; update(); } });
$('years').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { view = +b.dataset.y; update(); } });

/* trajectory chart: K over 500 years at several rates */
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
  for (const k of [.7, .8, .9]) s += `<line x1="${l}" x2="${W - r}" y1="${y(k)}" y2="${y(k)}" stroke="rgba(170,190,240,.12)"/><text x="${l - 8}" y="${y(k) + 4}" text-anchor="end" font-size="13" fill="rgba(200,212,240,.6)">${k.toFixed(1)}</text>`;
  s += `<line x1="${l}" x2="${W - r}" y1="${y(1)}" y2="${y(1)}" stroke="rgba(255,226,178,.55)" stroke-dasharray="5 6"/><text x="${l - 8}" y="${y(1) + 4}" text-anchor="end" font-size="13" fill="#ffe2b2">1.0</text>`;
  s += `<text class="h" x="${W - r}" y="${y(1) - 9}" text-anchor="end" font-size="13" fill="#ffe2b2">Type I · 10¹⁶ W</text>`;
  for (let v = 0; v <= span; v += narrow ? 250 : 100) s += `<text x="${x(v)}" y="${Hh - 6}" text-anchor="${v === 0 ? 'start' : v === span ? 'end' : 'middle'}" font-size="13" fill="rgba(200,212,240,.6)">${Y0 + v}</text>`;
  // reference rates, labelled above the Type I line where they reach it; skip a label that would crowd
  let lastX = -1e9;
  for (const g of [10, 7, 5, 3]) {
    s += `<path d="${path(g)}" fill="none" stroke="rgba(190,210,255,.2)" stroke-width="1.3"/>`;
    const gx = x(yearsTo(g));
    if (gx - lastX > 26 && gx < W - r - 130 && Math.abs(g - rate) > .3) { s += `<text class="h" x="${gx}" y="${y(1) - 7}" text-anchor="middle" font-size="12" fill="rgba(200,212,240,.6)">${g}%</text>`; lastX = gx; }
  }
  s += `<path d="${path(H.growth)}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.6" stroke-dasharray="2 5"/>`;
  s += `<path d="${path(rate)}" fill="none" stroke="url(#tg)" stroke-width="3.2" stroke-linecap="round" filter="url(#gl)"/>`;
  const ya = yearsTo(rate);
  if (ya <= span) s += `<circle cx="${x(ya)}" cy="${y(1)}" r="9" fill="rgba(255,200,120,.25)"/><circle cx="${x(ya)}" cy="${y(1)}" r="5" fill="#fff"/>`;
  else s += `<text x="${W - r}" y="${y(kAt(rate, span)) - 10}" text-anchor="end" font-size="13" fill="#ffe2b2">Type I after ${Y0 + span}</text>`;
  const vv = view - Y0, kv = kAt(rate, vv);
  s += `<line x1="${x(vv)}" x2="${x(vv)}" y1="${t}" y2="${Hh - b}" stroke="rgba(120,200,255,.5)" stroke-dasharray="3 4"/>`;
  s += `<circle cx="${x(vv)}" cy="${y(kv)}" r="6" fill="#78c8ff" stroke="#03040a" stroke-width="2"/>`;
  s += `<circle cx="${x(0)}" cy="${y(K0)}" r="5" fill="#fff"/><text class="h" x="${x(0) + 10}" y="${y(K0) + 19}" font-size="13" fill="#fff">Today ${K0.toFixed(3)}</text>`;
  traj.innerHTML = s;
  $('kView').textContent = `Planet shows ${view}`;
}
const trajRO = new ResizeObserver(drawTraj);
trajRO.observe(traj);

/* ---------- scale: 526 cells ---------- */
const cells = $('cells');
cells.innerHTML = Array.from({ length: CELLS }, (_, i) => `<i style="--i:${i}"></i>`).join('');
cells.setAttribute('aria-label', `${CELLS} cells; each is today's total human power use. Type I needs all of them.`);
function drawCells() {
  const m = powerAt(rate, view) / P0, kids = cells.children;
  for (let i = 0; i < CELLS; i++) {
    const f = Math.max(0, Math.min(1, m - i));
    kids[i].className = f >= 1 ? 'on' : f > 0 ? 'part' : '';
    if (f > 0 && f < 1) kids[i].style.setProperty('--f', f.toFixed(3));
  }
  const at = r => fmtX(powerAt(r, view) / P0);
  const others = [[H.growth, `today's ${H.growth}%`], [7, '7%']].filter(([r]) => Math.abs(r - rate) > .05).map(([r, l]) => `At ${l}: ${esc(at(r))}.`).join(' ');
  $('cellsCap').innerHTML = `<span>At ${rate.toFixed(1)}% a year, ${view} runs on <b>${esc(fmtX(m))}</b> of them${m >= CELLS ? ': Type I' : ''}.</span><span>${others}</span>`;
}
const RO = [
  { v: `${H.tw} TW`, p: `Average power, all energy, ${Y0}`, grade: 'checked', url: H.source },
  { v: K0.toFixed(4), p: 'Kardashev score, K = (log₁₀W − 6) / 10', grade: 'derived', url: H.source },
  { v: `${H.growth}%`, p: 'Growth a year, 2015 to 2025', grade: 'checked', url: H.source },
  { v: `${H.elec_tw} TW`, p: `Electricity, growing ${H.elec_growth}% a year`, grade: 'checked', url: H.source },
  { v: `+${H.k_step_tw} TW`, p: 'Needed for each 0.01 step in K', grade: 'derived', url: H.source }
];
$('readouts').innerHTML = RO.map(o => `<div class="ro"><div class="v">${esc(o.v)}</div><p>${esc(o.p)}</p>${meta(o)}</div>`).join('');

/* ---------- instruments ---------- */
function dial(g) {
  const R = 80, C = 2 * Math.PI * R, A = .75 * C, f = v => Math.max(0, Math.min(1, v / g.max));
  const ang = v => (135 + 270 * f(v)) * Math.PI / 180;
  let ticks = '';
  for (let i = 0; i <= 27; i++) { const a = (135 + i * 10) * Math.PI / 180, r1 = i % 9 === 0 ? 62 : 66; ticks += `<line class="tick" x1="${100 + r1 * Math.cos(a)}" y1="${100 + r1 * Math.sin(a)}" x2="${100 + 70 * Math.cos(a)}" y2="${100 + 70 * Math.sin(a)}"/>`; }
  const arc = (cls, v, w) => `<circle class="${cls}" cx="100" cy="100" r="${R}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${A * f(v)} ${C}" transform="rotate(135 100 100)"/>`;
  const tgt = g.target != null ? `<line class="tgt" x1="${100 + 70 * Math.cos(ang(g.target))}" y1="${100 + 70 * Math.sin(ang(g.target))}" x2="${100 + 92 * Math.cos(ang(g.target))}" y2="${100 + 92 * Math.sin(ang(g.target))}"/>` : '';
  const valLen = A * f(g.value);
  return `<svg viewBox="0 0 200 200" aria-hidden="true">${ticks}<circle class="trk" cx="100" cy="100" r="${R}" fill="none" stroke-width="10" stroke-dasharray="${A} ${C}" transform="rotate(135 100 100)"/>
    ${g.ghost != null ? arc('gh', g.ghost, 3) : ''}
    <circle class="val" cx="100" cy="100" r="${R}" fill="none" stroke-width="10" stroke-linecap="round" stroke-dasharray="${Math.max(valLen, .01)} ${C}" stroke-dashoffset="${reduce ? 0 : valLen}" data-off="0" transform="rotate(135 100 100)"/>${tgt}</svg>`;
}
$('gauges').innerHTML = D.gauges.map(g => `<article class="gauge glass rv ${esc(g.status.replace(/\s/g, ''))}">
  <div class="dial">${dial(g)}<div class="dial-read"><b>${esc(g.display)}</b><span>${esc(g.unit)}</span></div></div>
  <div><h3>${esc(g.name)}</h3><span class="status"><i></i>${esc(g.status[0].toUpperCase() + g.status.slice(1))}</span></div>
  <ul class="marks">${g.target_label ? `<li class="m-t">${esc(g.target_label)}</li>` : ''}${g.ghost_label ? `<li class="m-g">${esc(g.ghost_label)}</li>` : ''}</ul>
  <p>${esc(g.note)}</p>${meta(g)}</article>`).join('');

/* ---------- forces ---------- */
const bt = D.buildtimes, btMax = Math.max(...bt.rows.map(r => r[1]));
const btCol = v => v === Math.min(...bt.rows.map(r => r[1])) ? 'var(--sun)' : v === btMax ? 'var(--red)' : 'var(--air)';
$('race').innerHTML = `<div class="race-head"><h3>Years from first concrete to grid connection</h3><p>${esc(bt.note)}</p></div>
  ${bt.rows.map(([who, v, n]) => `<div class="lane"><span class="who">${esc(who)}<small>${esc(n)} unit${n === 1 ? '' : 's'}</small></span><div class="beam"><i style="--w:${(v / btMax * 100).toFixed(1)}%;--c:${btCol(v)}"></i></div><b>${esc(v)} yr</b></div>`).join('')}
  ${meta(bt)}`;
const mini = i => !i.bars ? '' : (() => {
  const mx = Math.max(...i.bars.map(b => b[1])) || 1;
  return `<div class="mini">${i.bars.map(([l, v]) => `<div class="lane"><span class="who">${esc(l)}</span><div class="beam"><i style="--w:${Math.max(v / mx * 100, v ? 1.5 : 0).toFixed(1)}%"></i></div><b>${esc(v.toLocaleString('en'))} ${esc(i.bar_unit)}</b></div>`).join('')}</div>`;
})();
const force = i => `<article class="force rv"><div class="fm"><b>${esc(i.metric)}</b><span>${esc(i.unit)}</span></div><h4>${esc(i.title)}</h4><p>${esc(i.body)}</p>${mini(i)}${meta(i)}</article>`;
$('thrust').innerHTML = D.thrust.map(force).join('');
$('drag').innerHTML = D.drag.map(force).join('');

/* ---------- gates: an orbital transfer diagram ---------- */
const orbit = $('orbit');
let hotGate = 0;
function drawOrbit() {
  const W = orbit.clientWidth, Hh = orbit.clientHeight;
  if (!W || !Hh) return;
  const cx = W * .16, cy = Hh * .84, S = Math.min(W * .95, Hh * 1.05);
  const radii = [.3, .55, .8].map(f => f * S), angs = [-.32, -.62, -.95];
  const nodes = radii.map((r, i) => [cx + r * Math.cos(angs[i]), cy + r * Math.sin(angs[i])]);
  const end = [cx + .98 * S * Math.cos(-1.25), cy + .98 * S * Math.sin(-1.25)];
  const pts = [[cx + 28, cy - 10], ...nodes, end];
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += `C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  let s = `<defs><radialGradient id="pg" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffe9c8"/><stop offset=".35" stop-color="#ffb45c"/><stop offset="1" stop-color="#7a2e0c"/></radialGradient>
   <radialGradient id="ph" r=".5"><stop offset="0" stop-color="rgba(255,170,80,.45)"/><stop offset="1" stop-color="rgba(255,170,80,0)"/></radialGradient>
   <linearGradient id="tr" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ff9b48"/><stop offset="1" stop-color="#fff"/></linearGradient>
   <filter id="og"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${S * .22}" fill="url(#ph)"/>`;
  radii.forEach((r, i) => {
    const hot = i === hotGate;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${hot ? 'rgba(255,196,107,.8)' : 'rgba(160,190,240,.22)'}" stroke-width="${hot ? 2 : 1.2}" ${i ? 'stroke-dasharray="2 7"' : ''}/>`;
  });
  s += `<circle cx="${cx}" cy="${cy}" r="${S * .075}" fill="url(#pg)"/>`;
  s += `<path d="${d}" fill="none" stroke="url(#tr)" stroke-width="2.4" stroke-dasharray="7 7" filter="url(#og)"><animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.6s" repeatCount="${reduce ? 0 : 'indefinite'}"/></path>`;
  nodes.forEach(([x, y], i) => {
    const hot = i === hotGate, c = i === 0 ? '#ff5f52' : '#ffc46b';
    s += `<g class="gnode" data-g="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${hot ? 26 : 20}" fill="rgba(3,4,10,.85)" stroke="${c}" stroke-width="${hot ? 2.5 : 1.5}" filter="url(#og)"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Unbounded,sans-serif" font-size="17" fill="#fff">${i + 1}</text></g>`;
  });
  s += `<circle cx="${end[0]}" cy="${end[1]}" r="7" fill="#fff" filter="url(#og)"/><text x="${end[0] - 14}" y="${end[1] + 5}" text-anchor="end" font-family="Unbounded,sans-serif" font-size="15" fill="#ffe2b2">Type I</text>`;
  s += `<text x="${cx + S * .1}" y="${cy + 26}" font-size="13" fill="rgba(200,212,240,.75)">Today · 19 TW</text>`;
  orbit.innerHTML = s;
}
$('gateList').innerHTML = D.gates.map((g, i) => `<li class="gate rv" data-g="${i}"><span class="n">${esc(g.rank)}</span><div><div class="when">${esc(g.when)}</div><h3>${esc(g.title)}</h3><p>${esc(g.body)}</p>${meta(g)}</div></li>`).join('');
const setGate = i => { hotGate = i; for (const li of $('gateList').children) li.classList.toggle('hot', +li.dataset.g === i); drawOrbit(); };
$('gateList').addEventListener('pointerover', e => { const li = e.target.closest('.gate'); if (li && +li.dataset.g !== hotGate) setGate(+li.dataset.g); });
orbit.addEventListener('click', e => { const g = e.target.closest('.gnode'); if (g) setGate(+g.dataset.g); });
const orbitRO = new ResizeObserver(drawOrbit);
orbitRO.observe(orbit);
setGate(0);

/* ---------- crew ---------- */
const ICON = {
  hands: '<path d="M3.5 17.5h17M5.5 17.5v-1.5a6.5 6.5 0 0 1 13 0v1.5M10 10V5.8h4V10M3.5 17.5c0 1.4 1 2.2 2.4 2.2h12.2c1.4 0 2.4-.8 2.4-2.2"/>',
  operate: '<circle cx="12" cy="12" r="1.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/>',
  study: '<path d="M9 3h6M10 3v6.2L4.6 18.8A1.5 1.5 0 0 0 5.9 21h12.2a1.5 1.5 0 0 0 1.3-2.2L14 9.2V3M7 15h10"/>',
  code: '<path d="M8 7.5 3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5M13.8 4.5l-3.6 15"/>',
  found: '<path d="M12 2.5c3 2.4 4.4 5.8 4.2 10.2L14 17h-4l-2.2-4.3C7.6 8.3 9 4.9 12 2.5z"/><circle cx="12" cy="9.2" r="1.7"/><path d="M7.9 12.6 4.6 15l.9 3 3.6-1.1M16.1 12.6l3.3 2.4-.9 3-3.6-1.1M10.2 17.2l-.6 3.8L12 19.6l2.4 1.4-.6-3.8"/>',
  research: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.4 15.4 5.1 5.1M10.5 7.2l1 2.1 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z"/>'
};
const HINT = { hands: 'Trades, apprenticeship', operate: '18 to 24 months', study: 'Labs and universities', code: 'Open source', found: 'Firms and capital', research: 'Primary sources' };
const roles = [...new Map(D.actions.map(a => [a.who, a.label])).entries()];
let role = roles.some(r => r[0] === saved.role) ? saved.role : roles[0][0];
function drawRoles() {
  $('roles').innerHTML = roles.map(([k, l]) => `<button type="button" data-k="${esc(k)}" aria-pressed="${k === role}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k] || ICON.research}</svg><span>${esc(l)}<small>${esc(HINT[k] || '')}</small></span></button>`).join('');
  $('briefs').innerHTML = D.actions.filter(a => a.who === role).map(a => `<article class="brief glass"><div><h3>${esc(a.title)}</h3><p>${esc(a.body)}</p></div>
    <div class="side"><div class="kv"><span>Why it matters</span><b>${esc(a.fact)}</b></div><div class="kv"><span>Time to first contribution</span><b>${esc(a.time)}</b></div>
    ${a.url ? `<a class="navcta" href="${esc(a.url)}" rel="noopener noreferrer">First step</a>` : `<div class="kv"><span>Where</span><b>${esc(a.page)}</b></div>`}</div></article>`).join('');
}
$('roles').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; role = b.dataset.k; save(); drawRoles(); });
drawRoles();
$('avoid').innerHTML = D.avoid.map(t => `<li>${esc(t)}</li>`).join('');

/* ---------- transmissions ---------- */
const clean = t => { const s = t.replace(/^\d{4}-\d\d-\d\d\s*[—-]\s*/, ''); return s.charAt(0).toUpperCase() + s.slice(1); };
const SHOW = 5;
let feedAll = false;
function drawFeed() {
  const list = feedAll ? D.log : D.log.slice(0, SHOW);
  $('feed').innerHTML = list.map((l, i) => `<li class="rv in"><time datetime="${esc(l.date)}">${esc(l.date)}</time>${i === 0 ? '<span class="new">Latest</span>' : ''}<h3>${esc(clean(l.title))}</h3><p>${esc(l.summary)}</p>${l.bullets.length ? `<ul>${l.bullets.slice(0, 2).map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}</li>`).join('');
  const more = $('feedMore');
  more.hidden = D.log.length <= SHOW;
  more.textContent = feedAll ? 'Show fewer' : `Show all ${D.log.length} transmissions`;
}
$('feedMore').addEventListener('click', () => { feedAll = !feedAll; drawFeed(); });
drawFeed();
$('watch').innerHTML = D.watch.map(w => `<div class="w"><time datetime="${esc(w.date)}">${esc(w.date)}</time><span>${esc(w.text)}</span>${meta(w)}</div>`).join('');

/* ---------- frontier: open questions as a star chart ---------- */
const open = D.questions.filter(q => !q.answered), done = D.questions.filter(q => q.answered);
const stars = $('stars');
let hotQ = -1;
function drawStars() {
  const W = stars.clientWidth, Hh = stars.clientHeight;
  if (!W || !Hh) return;
  const all = [...open, ...done], n = all.length, pr = { P1: 7, P2: 5, P3: 3.6 };
  const pos = all.map((q, i) => {
    const a = i * 2.39996 + .6, rr = Math.sqrt((i + .7) / n);
    return [W / 2 + Math.cos(a) * rr * W * .44, Hh / 2 + Math.sin(a) * rr * Hh * .42];
  });
  let s = '<defs><filter id="sg"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
  // constellations: each star joins its nearest neighbour of the same priority
  const seen = new Set(), d2 = (a, b) => (pos[a][0] - pos[b][0]) ** 2 + (pos[a][1] - pos[b][1]) ** 2;
  for (const P of ['P1', 'P2', 'P3']) {
    const idx = all.map((q, i) => q.p === P ? i : -1).filter(i => i >= 0);
    for (const i of idx) {
      const j = idx.filter(k => k !== i).sort((a, b) => d2(i, a) - d2(i, b))[0];
      const key = `${Math.min(i, j)}-${Math.max(i, j)}`;
      if (j === undefined || seen.has(key)) continue;
      seen.add(key);
      s += `<line x1="${pos[i][0]}" y1="${pos[i][1]}" x2="${pos[j][0]}" y2="${pos[j][1]}" stroke="rgba(150,185,245,.22)"/>`;
    }
  }
  all.forEach((q, i) => {
    const [x, y] = pos[i], r = pr[q.p] || 4, hot = i === hotQ;
    s += q.answered
      ? `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc46b" filter="url(#sg)"/>`
      : `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="none" stroke="rgba(120,200,255,.35)">${reduce ? '' : `<animate attributeName="r" values="${r + 3};${r + 9};${r + 3}" dur="${3 + i % 4}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;.2;1" dur="${3 + i % 4}s" repeatCount="indefinite"/>`}</circle><circle cx="${x}" cy="${y}" r="${r}" fill="${hot ? '#fff' : 'rgba(3,4,10,.9)'}" stroke="#cfe8ff" stroke-width="1.6"/>`;
    s += `<text x="${x + r + 7}" y="${y + 4}" font-size="13" fill="${hot ? '#fff' : 'rgba(200,215,245,.7)'}">${i + 1}</text>`;
  });
  s += `<text x="16" y="${Hh - 16}" font-size="13" fill="rgba(200,215,245,.7)">Hollow: open · Gold: charted · Larger: higher priority</text>`;
  stars.innerHTML = s;
}
const qItem = (q, i) => `<li data-q="${i}"><span class="qn">${i + 1}</span><span class="qp ${q.p === 'P1' ? 'p1' : ''}">${esc(q.p)}</span><span>${esc(q.q)}</span></li>`;
$('qlist').innerHTML = open.map(qItem).join('') || '<li>Every question is charted. The next session will open new ones.</li>';
$('qdone').innerHTML = done.map((q, i) => qItem(q, i + open.length)).join('');
$('chartedSum').textContent = `Charted: ${done.length} answered question${done.length === 1 ? '' : 's'}`;
$('charted').hidden = !done.length;
for (const ol of [$('qlist'), $('qdone')]) ol.addEventListener('pointerover', e => {
  const li = e.target.closest('li[data-q]'); if (!li || +li.dataset.q === hotQ) return;
  hotQ = +li.dataset.q; document.querySelectorAll('.qlist li').forEach(x => x.classList.toggle('hot', x === li)); drawStars();
});
const starsRO = new ResizeObserver(drawStars);
starsRO.observe(stars);

/* ---------- footer ---------- */
$('legend').innerHTML = Object.keys(GRADE).map(g => `<li>${sig(g)}<span>${esc(GRADE_HELP[g])}</span></li>`).join('');
$('built').textContent = `Rebuilt ${D.built} from the research wiki: ${D.pages.length} pages, ${D.log.length} sessions, ${D.questions.length} questions. Fonts load from Google Fonts in this prototype; nothing else leaves the page.`;

/* ---------- motion, navigation ---------- */
const io = new IntersectionObserver(es => {
  for (const e of es) {
    if (!e.isIntersecting) continue;
    e.target.classList.add('in');
    e.target.querySelectorAll('.dial .val').forEach(c => { c.style.strokeDashoffset = '0'; });
    io.unobserve(e.target);
  }
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.rv,.race,.force').forEach(el => io.observe(el));
const nav = $('nav'), links = [...document.querySelectorAll('.links a')];
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 30), { passive: true });
nav.classList.toggle('solid', scrollY > 30);
const spy = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) links.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id));
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

/* ---------- start ---------- */
const heroGap = $('heroGap'), hero = heroGap.parentElement;
// The planet's horizon sits in the gap the layout leaves for it; the canvas may be shorter than the hero.
const placeHorizon = () => { if (window.Scene) Scene.horizon(Math.max(.25, Math.min(.75, (heroGap.offsetTop + heroGap.offsetHeight * .2) / ($('scene').clientHeight || hero.offsetHeight)))); };
const heroRO = new ResizeObserver(placeHorizon);
heroRO.observe(hero);
if (window.Scene) Scene.init($('scene'));
placeHorizon();
if (!reduce && window.Scene) Scene.set(0, true);
update();
}
