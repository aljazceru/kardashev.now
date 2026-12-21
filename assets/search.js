// Client-side search palette. Opens with "/", Ctrl-K or Cmd-K, or any [data-search-open] button.
(function () {
  var base = document.documentElement.getAttribute('data-base') || '/';
  var idx = null, loading = null;
  var wrap = document.createElement('div');
  wrap.className = 'sp';
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.setAttribute('aria-label', 'Search');
  wrap.innerHTML = '<div class="box"><input type="search" placeholder="Search entries, guides, data and topics…" aria-label="Search" autocomplete="off"><ul role="listbox"></ul><div class="hint">↑ ↓ to move · Enter to open · Esc to close</div></div>';
  document.body.appendChild(wrap);
  var input = wrap.querySelector('input'), list = wrap.querySelector('ul'), sel = 0, results = [];

  function load() {
    if (idx) return Promise.resolve(idx);
    if (!loading) loading = fetch(base + 'assets/search.json').then(function (r) { return r.json(); }).then(function (d) { idx = d; return d; });
    return loading;
  }
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function score(rec, terms) {
    var t = norm(rec.title), d = norm(rec.dek), a = norm((rec.aliases || []).join(' ')), h = norm((rec.headings || []).join(' ')), b = norm(rec.text);
    var s = 0;
    for (var i = 0; i < terms.length; i++) {
      var q = terms[i], hit = 0;
      if (t.indexOf(q) >= 0) hit += t.indexOf(q) === 0 ? 12 : 8;
      if (a.indexOf(q) >= 0) hit += 6;
      if (h.indexOf(q) >= 0) hit += 3;
      if (d.indexOf(q) >= 0) hit += 3;
      if (b.indexOf(q) >= 0) hit += 1;
      if (!hit) return 0;
      s += hit;
    }
    return s;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render() {
    var q = input.value.trim();
    var terms = norm(q).split(/\s+/).filter(Boolean);
    if (!idx) { list.innerHTML = ''; return; }
    if (!terms.length) {
      results = idx.filter(function (r) { return r.kind === 'topic' || r.kind === 'page'; }).slice(0, 10);
    } else {
      results = idx.map(function (r) { return [score(r, terms), r]; }).filter(function (x) { return x[0] > 0; })
        .sort(function (a, b) { return b[0] - a[0]; }).slice(0, 12).map(function (x) { return x[1]; });
    }
    sel = 0;
    list.innerHTML = results.length ? results.map(function (r, i) {
      return '<li role="option"><a href="' + esc(base + r.url) + '" class="' + (i === 0 ? 'sel' : '') + '"><span class="k">' + esc(r.label || r.kind) + '</span><b>' + esc(r.title) + '</b><small>' + esc(r.dek || '') + '</small></a></li>';
    }).join('') : '<li><a>No matches. Try another word.</a></li>';
  }
  function open() {
    wrap.classList.add('open');
    load().then(render);
    setTimeout(function () { input.focus(); input.select(); }, 10);
  }
  function close() { wrap.classList.remove('open'); }
  function move(d) {
    var as = list.querySelectorAll('a[href]');
    if (!as.length) return;
    as[sel] && as[sel].classList.remove('sel');
    sel = (sel + d + as.length) % as.length;
    as[sel].classList.add('sel');
    as[sel].scrollIntoView({ block: 'nearest' });
  }
  input.addEventListener('input', render);
  wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
  document.addEventListener('keydown', function (e) {
    var typing = /^(input|textarea|select)$/i.test((e.target.tagName || '')) && e.target !== input;
    if (wrap.classList.contains('open')) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { var a = list.querySelectorAll('a[href]')[sel]; if (a) { e.preventDefault(); location.href = a.href; } }
      e.stopPropagation();
      return;
    }
    if (typing) return;
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); open(); }
    else if (e.key === '/' && !e.ctrlKey && !e.metaKey) { e.preventDefault(); open(); }
  }, true);
  document.querySelectorAll('[data-search-open]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); open(); }); });
  window.kbSearch = { open: open, close: close };
})();
