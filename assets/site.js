/* What moves on a page. Every figure is already in the HTML; this file only animates it.
   1. The world: one power in watts drives the planet and the scale line under the header.
   2. The instruments, wherever they appear: rate slider, build race, roles, bars.
   3. The climb: the scroll moves each chapter's beats and the camera, and the lap of the Earth.
   4. The contents list of an entry. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, body = document.body;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mark = (el, on) => on ? el.setAttribute('aria-current', 'true') : el.removeAttribute('aria-current');

/* ---------- 1. the world ---------- */
const C = JSON.parse($('#climb').textContent), P0 = C.tw * 1e12;
const kOf = W => (Math.log10(W) - 6) / 10;
const yearsTo = (r, W = C.type1) => Math.log(W / P0) / Math.log(1 + r / 100);
const yearOf = (r, W) => Math.max(C.now, Math.round(C.year + yearsTo(r, W)));
const powerAt = (r, y) => Math.min(C.type1, P0 * Math.pow(1 + r / 100, y - C.year));
const fmtW = W => W >= 1e15 ? `${(W / 1e15).toFixed(W >= 9.95e15 ? 0 : 1)} PW` : `${(W / 1e12).toFixed(W >= 9.95e13 ? 0 : 1)} TW`;
const fmtX = m => m >= 100 ? Math.round(m).toLocaleString('en') : m.toFixed(m >= 10 ? 0 : 1);

const planet = $('#scene'), Sc = window.Scene;
if (planet && Sc) {
  Sc.pose(planet.dataset.pose);
  root.classList.toggle('flat', !Sc.init(planet));
  // The story opens on one fire. Coming back to it, or following a link into it, the lights are already on.
  if (body.classList.contains('is-story') && !location.hash && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') Sc.ignite();
}

const kline = $('#kline');
let shown = P0, goal = P0, tick = 0;
function world(W) {
  goal = clamp(W, P0, C.type1);
  Sc?.set((kOf(goal) - C.k) / (1 - C.k));
  if (!tick) tick = requestAnimationFrame(follow);
}
function follow() {
  tick = 0;
  const a = Math.log(shown), b = Math.log(goal);
  shown = reduce || Math.abs(b - a) < .002 ? goal : Math.exp(a + (b - a) * .09);
  kline.style.setProperty('--k', ((kOf(shown) - C.low) / (1 - C.low)).toFixed(4));
  $('#hudW').textContent = shown === P0 ? `${C.tw} TW` : fmtW(shown);
  $('#hudK').textContent = `K ${kOf(shown).toFixed(4)}`;
  kline.setAttribute('aria-label', `World power ${$('#hudW').textContent}, Kardashev score ${kOf(shown).toFixed(4)}. The scale runs from K 0.7 to Type I.`);
  if (shown !== goal) tick = requestAnimationFrame(follow);
}

/* ---------- 2. instruments ---------- */
const dial = $('#rate'), LIFE = 84;  // years: life expectancy in South Korea, 2023
let rate = C.growth, view = 2100, touched = false;
const counting = new Map();
function countYear(el, to) {
  const from = +el.textContent;
  cancelAnimationFrame(counting.get(el));
  if (from === to || reduce) { el.textContent = to; return; }
  const t0 = performance.now(), dur = Math.min(1400, 400 + Math.abs(to - from) * 2.5);
  const step = now => {
    const k = Math.min(1, (now - t0) / dur);
    el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 4)));
    if (k < 1) counting.set(el, requestAnimationFrame(step));
  };
  counting.set(el, requestAnimationFrame(step));
}
function setRate(r) {
  rate = r;
  const lo = +dial.min, hi = +dial.max, today = Math.abs(r - C.growth) < .05, child = $('#child');
  dial.value = r;
  dial.style.setProperty('--v', (r - lo) / (hi - lo));
  let said = `${r.toFixed(1)}% a year, Type I in ${yearOf(r)}`;
  $('#rateOut').textContent = `${r.toFixed(1)}% a year`;
  for (const b of $$('.ticks button')) b.setAttribute('aria-pressed', Math.abs(+b.dataset.r - r) < .05);
  if (child) {   // on the climb: when each step comes within reach, and for whom
    for (const s of $$('.step')) {
      const y = yearOf(r, +s.dataset.w);
      countYear($('.when', s), y);
      s.classList.toggle('ours', y - C.now <= LIFE);
    }
    const age = yearOf(r, +child.dataset.w) - C.now;
    child.textContent = age > 110 ? 'At this pace, nobody alive today sees plenty for everyone.' : `At this pace, a child born today is ${age} when everyone has plenty.`;
    said += `. ${child.textContent}`;
  } else {
    $('#pre').textContent = `At ${today ? "today's " : ''}${r.toFixed(1)}% a year, Type I arrives in`;
    countYear($('#yr'), yearOf(r));
    drawLights();
    drawChart();
  }
  dial.setAttribute('aria-valuetext', said);
  // On the climb the world follows while the chapter is on screen; on a topic page once it is touched.
  if (scenes.length ? scenes[cur]?.id === 'for' : touched) world(powerAt(rate, view));
}
function drawLights() {
  const cells = $('#cells'), m = powerAt(rate, view) / P0, all = cells.children.length;
  [...cells.children].forEach((c, i) => {
    const f = clamp(m - i, 0, 1);
    c.className = f >= 1 ? 'on' : f > 0 ? 'part' : '';
    c.style.cssText = f > 0 && f < 1 ? `--f:${f.toFixed(2)}` : '';
  });
  for (const b of $$('#years button')) b.setAttribute('aria-pressed', +b.dataset.y === view);
  $('#cellsCap').innerHTML = m >= all - 1 ? `In ${view} we would run <b>all ${all}</b> of them: Type I.` : `In ${view} we would run <b>${fmtX(m)}</b> of them.`;
}
function drawChart() {
  const svg = $('#traj'), W = svg.clientWidth, Hh = svg.clientHeight;
  if (!W || !Hh) return;
  const l = 34, r = 8, t = 24, b = 26, span = 500, kmin = .7;
  const x = v => l + v / span * (W - l - r), y = k => t + (1 - (Math.min(k, 1) - kmin) / (1 - kmin)) * (Hh - t - b);
  const kAt = (g, v) => kOf(P0 * Math.pow(1 + g / 100, v));
  const path = g => { const end = Math.min(span, yearsTo(g)); return `M${x(0)} ${y(C.k)}L${x(end).toFixed(1)} ${y(kAt(g, end)).toFixed(1)}`; };
  const text = (px, py, s, anchor, fill = '#94a1bb') => `<text x="${px}" y="${py}" text-anchor="${anchor}" font-size="13" fill="${fill}">${s}</text>`;
  let s = '';
  for (const k of [.7, .8, .9, 1]) s += `<line x1="${l}" x2="${W - r}" y1="${y(k)}" y2="${y(k)}" stroke="${k === 1 ? '#ffe2b2' : 'rgba(170,190,240,.16)'}" ${k === 1 ? 'stroke-dasharray="4 6"' : ''}/>${text(l - 8, y(k) + 4, k.toFixed(1), 'end')}`;
  s += text(W - r, y(1) - 9, 'Type I', 'end', '#ffe2b2');
  for (let v = 0; v <= span; v += W < 520 ? 250 : 100) s += text(x(v), Hh - 5, C.year + v, v === 0 ? 'start' : v === span ? 'end' : 'middle');
  for (const b of $$('.ticks button')) {   // the preset rates, faint, for comparison
    const g = +b.dataset.r, today = Math.abs(g - C.growth) < .05, steep = g > 8;
    s += `<path d="${path(g)}" fill="none" stroke="${today ? '#c6d0e4' : 'rgba(170,190,240,.3)'}" stroke-width="1.4" stroke-dasharray="2 6"/>`;
    if (!today && Math.abs(g - rate) > .4 && (W > 520 || g !== 5)) s += text(x(yearsTo(g)) - (steep ? 9 : 0), y(1) + 17, `${g}%`, steep ? 'end' : 'start');
  }
  s += `<path d="${path(rate)}" fill="none" stroke="#ffc46b" stroke-width="3" stroke-linecap="round"/><circle cx="${x(0)}" cy="${y(C.k)}" r="5" fill="#fff"/>`;
  if (yearsTo(rate) <= span) s += `<circle cx="${x(yearsTo(rate))}" cy="${y(1)}" r="6" fill="#fff"/>`;
  svg.innerHTML = s;
}
const race = $('[data-race]');
let raceRaf = 0;
function runRace() {
  cancelAnimationFrame(raceRaf);
  const top = +race.dataset.top, lanes = $$('.lane', race), out = $('.race-clock b', race), t0 = performance.now();
  const step = now => {
    const yrs = Math.min(top, (now - t0) / 260);  // about a quarter second a year
    out.textContent = yrs.toFixed(1);
    for (const l of lanes) {
      $('.beam i', l).style.width = `${Math.min(yrs, +l.dataset.v) / top * 100}%`;
      l.classList.toggle('done', yrs >= +l.dataset.v);
    }
    if (yrs < top) raceRaf = requestAnimationFrame(step);
  };
  step(t0);
}
for (const box of $$('[data-roles]')) {
  const tabs = $$('[role=tab]', box);
  const pick = (t, focus) => {
    for (const x of tabs) {
      const on = x === t;
      x.setAttribute('aria-selected', on);
      x.tabIndex = on ? 0 : -1;
      $('#' + x.getAttribute('aria-controls')).classList.toggle('on', on);
    }
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); e.stopPropagation(); pick(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  pick(tabs[0]);
}

/* ---------- 3. the climb ---------- */
const scenes = $$('.scene'), library = $('#library'), STEP = .8;
let cur = -1, beat = -1;
// The power the planet shows in each chapter. One follows the slider; the three moves climb to Type I.
const POWER = {
  open: b => b === 2 ? C.type1 : P0,
  for: () => powerAt(rate, view),
  gates: b => P0 * Math.pow(C.type1 / P0, b / 2),
  end: () => C.type1
};
const pinned = s => root.classList.contains('pin') && !s.classList.contains('flow');
const beatTop = (s, b) => Math.round(s.getBoundingClientRect().top + scrollY + b * innerHeight * STEP);

// The lap of the Earth: the globe turns to the place on show.
const tour = $('#tour'), stops = $$('.stop'), route = $$('#route button');
let here = 0;
function visit(i) {
  here = i;
  route.forEach((b, j) => mark(b, j === i));
  $('#route').scrollLeft = route[i].offsetLeft - route[0].offsetLeft - 90;   // a row that scrolls, on a phone
  Sc?.pose('world', stops[i].dataset.at.split(',').map(Number));
}
if (tour) {
  const chapter = tour.closest('.scene');
  tour.addEventListener('scroll', () => {
    const i = clamp(Math.round(tour.scrollLeft / (stops[1].offsetLeft - stops[0].offsetLeft)), 0, stops.length - 1);
    if (!pinned(chapter) && i !== here && scenes[cur] === chapter) visit(i);
  }, { passive: true });
  route.forEach((b, i) => b.addEventListener('click', () => {
    const behavior = reduce ? 'auto' : 'smooth';
    if (pinned(chapter)) scrollTo({ top: beatTop(chapter, i), behavior });
    else tour.scrollTo({ left: stops[i].offsetLeft - stops[0].offsetLeft, behavior });
  }));
}

function apply(i, b) {
  const s = scenes[i], fresh = i !== cur;
  cur = i;
  beat = b;
  body.dataset.scene = s ? s.id : 'library';
  if (s) {
    s.classList.add('seen');
    s.dataset.beat = b;
    for (const n of $$('[data-b]', s)) {
      const [from, to = 99] = n.dataset.b.split('-').map(Number);
      n.classList.toggle('on', b >= from && b <= to);
    }
    if (s.id === 'for' && !touched) setRate(b ? C.fast : C.growth);
    const poses = s.dataset.pose.split(' ');
    if (s.id === 'world') visit(pinned(s) ? b : here);
    else if (fresh || poses[1]) Sc?.pose(poses[Math.min(b, poses.length - 1)]);
  }
  world((POWER[s?.id] || (() => P0))(b));
  const at = s ? $(`.chapters a[href="#${s.id === 'end' ? 'library' : s.id}"]`) : null;
  let past = true;
  for (const a of $$('.chapters a')) {
    if (a === at) past = false;
    mark(a, a === at);
    a.style.setProperty('--f', a === at ? (b + 1) / +s.dataset.beats : past ? 1 : 0);
  }
}
function read() {
  const mid = innerHeight * .5;
  if (library.getBoundingClientRect().top < mid) { if (cur !== scenes.length) apply(scenes.length, 0); return; }
  let i = scenes.length - 1;
  while (i > 0 && scenes[i].getBoundingClientRect().top > mid) i--;
  const s = scenes[i];
  let b = clamp(Math.round(-s.getBoundingClientRect().top / (innerHeight * (pinned(s) ? STEP : .3))), 0, s.dataset.beats - 1);
  // A chapter that is not pinned shows all its text; a beat then waits until its words are well in view.
  const cues = pinned(s) ? [] : $$('[data-b]', s).filter(n => n.getClientRects().length);
  if (cues.length) b = Math.min(b, Math.max(0, ...cues.filter(n => n.getBoundingClientRect().top < innerHeight * .7).map(n => parseInt(n.dataset.b))));
  if (i !== cur || b !== beat) apply(i, b);
}
// Hold a chapter still only where all of it fits on the screen; otherwise it scrolls like any page.
function layout() {
  root.classList.toggle('pin', !reduce && innerWidth >= 1000 && innerHeight >= 560);
  for (const s of scenes) {
    s.classList.remove('flow');
    const st = $('.stage', s), cs = getComputedStyle(st);
    s.classList.toggle('flow', $('.inner', s).scrollHeight > innerHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) + 2);
  }
  cur = beat = -1;
  read();
}
if (scenes.length) {
  if (!reduce) for (const el of $$('.say', $('#main'))) {   // words rise one by one
    let n = 0;
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), texts = [];
    while (walk.nextNode()) if (!walk.currentNode.parentElement.closest('sup')) texts.push(walk.currentNode);
    for (const t of texts) t.replaceWith(...t.textContent.split(/([ \n]+)/).filter(Boolean).map(p => {
      if (!p.trim()) return ' ';
      const w = Object.assign(document.createElement('span'), { className: 'w', textContent: p });
      w.style.setProperty('--i', n++);
      return w;
    }));
  }
  // Pinning changes the length of the page, so a link to a chapter is followed again once it is set.
  // Coming back to the page keeps the place the browser restores.
  const settle = () => {
    layout();
    const at = document.getElementById(location.hash.slice(1).split('/')[0]);  // #race/1 is how the old deck wrote it
    if (at && performance.getEntriesByType('navigation')[0]?.type === 'navigate') at.scrollIntoView();
  };
  settle();
  document.fonts.ready.then(settle);
  let seenW = innerWidth, seenH = innerHeight, queued = 0;
  addEventListener('scroll', () => { queued ||= requestAnimationFrame(() => { queued = 0; read(); }); }, { passive: true });
  addEventListener('resize', () => {   // a phone hiding its address bar is not a new layout
    if (innerWidth !== seenW || Math.abs(innerHeight - seenH) > 120) { seenW = innerWidth; seenH = innerHeight; layout(); }
  });
  // A beat still to come can be read by a screen reader; focus moving into it brings it on screen.
  addEventListener('focusin', e => {
    const n = e.target.closest('[data-b]:not(.on)'), s = n?.closest('.scene');
    if (s && pinned(s)) scrollTo({ top: beatTop(s, parseInt(n.dataset.b)), behavior: 'instant' });
  });
  // Right and left arrows step through the beats, for presenting.
  addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d || e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input,[role=tablist],dialog')) return;
    e.preventDefault();
    const stops = [...scenes, library].flatMap(s => Array.from({ length: pinned(s) ? +(s.dataset.beats || 1) : 1 }, (_, b) => beatTop(s, b)));
    const to = d > 0 ? stops.find(y => y > scrollY + 4) : stops.findLast(y => y < scrollY - 4);
    if (to != null) scrollTo({ top: to, behavior: reduce ? 'auto' : 'smooth' });
  });
}

if (dial) {
  dial.addEventListener('input', () => { touched = true; setRate(+dial.value); });
  $('.ticks').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { touched = true; setRate(+b.dataset.r); } });
  $('#years')?.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { view = +b.dataset.y; setRate(rate); } });
  if (!scenes.length) setRate(C.growth);
  if ($('#traj')) new ResizeObserver(drawChart).observe($('#traj'));
}

// Bars grow, and the race runs, the first time they come into view.
const arrive = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) {
    arrive.unobserve(e.target);
    e.target.classList.add('in');
    if (e.target === race && !reduce) runRace();
  }
}, { threshold: .35 });
for (const el of [...$$('.chart'), race]) if (el) arrive.observe(el);
if (race && reduce) for (const l of $$('.lane', race)) l.classList.add('done');

addEventListener('load', () => setTimeout(() => root.classList.add('ready'), 100));

/* ---------- 4. contents ---------- */
const toc = new Map($$('.toc a').map(a => [a.hash.slice(1), a]));
if (toc.size) {
  const spy = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) for (const [id, a] of toc) mark(a, id === e.target.id);
  }, { rootMargin: '-90px 0px -70% 0px' });
  for (const id of toc.keys()) spy.observe(document.getElementById(id));
}
})();
