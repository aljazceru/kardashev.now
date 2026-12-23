/* Search over every topic, entry and term. Opens with "/", Ctrl K, Cmd K or the header button.
   The index is fetched the first time it opens. */
(() => {
'use strict';
const base = document.documentElement.dataset.base;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
let index = null, sel = 0;

const box = document.createElement('dialog');
box.className = 'search';
box.setAttribute('aria-label', 'Search');
box.innerHTML = '<input type="search" placeholder="Search topics, entries and terms" aria-label="Search" aria-controls="found" autocomplete="off" spellcheck="false"><ul id="found" aria-label="Results"></ul>';
document.body.append(box);
const input = box.querySelector('input'), list = box.querySelector('ul');

const load = async () => index ??= (await (await fetch(`${base}assets/search.json`)).json()).map(r => ({
  ...r, in: [[norm(r.title), 9], [norm(r.aliases.join(' ')), 6], [norm(r.headings.join(' ')), 3], [norm(r.dek), 3], [norm(r.text), 1]]
}));
// Every word has to match somewhere; a match in the title counts most.
const score = (r, words) => words.reduce((sum, w) => {
  const hit = r.in.reduce((n, [t, weight]) => n + (t.includes(w) ? weight : 0), 0);
  return hit && sum >= 0 ? sum + hit + (r.in[0][0].startsWith(w) ? 4 : 0) : -1;
}, 0);

function render() {
  if (!index) return;
  const words = norm(input.value).split(/\s+/).filter(Boolean);
  const found = words.length
    ? index.map(r => [score(r, words), r]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 14).map(x => x[1])
    : index.filter(r => r.label === 'Topic');
  sel = 0;
  list.innerHTML = found.map((r, i) => `<li><a href="${base}${r.url}" aria-selected="${i === 0}"><b>${esc(r.title)}</b><span class="k">${esc(r.label)}</span><small>${esc(r.dek)}</small></a></li>`).join('')
    || '<li class="none">Nothing matches. Try another word.</li>';
}
async function open() {
  if (box.open) return;
  box.showModal();
  input.select();
  try { await load(); render(); } catch { list.innerHTML = '<li class="none">The search index did not load. Check the connection and open search again.</li>'; }
}
input.addEventListener('input', render);
box.addEventListener('click', e => { if (e.target === box || e.target.closest('a')) box.close(); });
box.addEventListener('keydown', e => {
  e.stopPropagation();
  if (e.key === 'Escape') { e.preventDefault(); box.close(); return; }  // a search field would only clear itself
  const links = [...list.querySelectorAll('a')], d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (d && links.length) {
    e.preventDefault();
    links[sel].setAttribute('aria-selected', false);
    sel = (sel + d + links.length) % links.length;
    links[sel].setAttribute('aria-selected', true);
    links[sel].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter' && e.target === input && links[sel]) { e.preventDefault(); links[sel].click(); }
});
document.addEventListener('keydown', e => {
  if (/^(input|textarea|select)$/i.test(e.target.tagName) && e.target.type !== 'range') return;
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey || e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); open(); }
});
for (const b of document.querySelectorAll('[data-search]')) b.addEventListener('click', open);
})();
