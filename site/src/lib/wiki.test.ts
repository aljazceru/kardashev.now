import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { dayOfYear, loadSite, parseActionsFence, repoRoot } from './wiki.ts';

test('day of year is stable for 3 Dec 2026', () => {
  assert.equal(dayOfYear(new Date(Date.UTC(2026, 11, 3))), 337);
});

test('actions fence parses a visitor map', () => {
  const parsed = parseActionsFence(`
- who: "Hands / trades"
  refs: [small-1]
- who: 'Founder'
  refs: [company-1, company-2]
`);
  assert.deepEqual(parsed, [
    { who: 'Hands / trades', refs: ['small-1'] },
    { who: 'Founder', refs: ['company-1', 'company-2'] },
  ]);
});

test('the live wiki fills the instrument without invented numbers', () => {
  const site = loadSite(new Date(Date.UTC(2026, 11, 3)));
  const root = repoRoot();
  const scoreRaw = fs.readFileSync(path.join(root, 'wiki/pages/k-score.md'), 'utf8');
  const peopleRaw = fs.readFileSync(path.join(root, 'wiki/pages/where-to-point-people.md'), 'utf8');

  assert.ok(site.reading);
  assert.equal(site.reading.kValue, Number(site.reading.k));
  assert.ok(scoreRaw.includes(site.reading.k));
  assert.ok(scoreRaw.includes(site.reading.tw));
  assert.ok(scoreRaw.includes(site.reading.ej));
  assert.ok(scoreRaw.includes(site.reading.growth));
  assert.ok(site.reading.sourceHref.startsWith('https://'));
  // COMPAT-MAIN-OVERLAY: k-score.md frontmatter date moves as main updates.
  assert.match(site.reading.updated ?? '', /^\d{4}-\d{2}-\d{2}$/);

  assert.ok(site.extracts.years);
  assert.ok(scoreRaw.includes(site.extracts.years));
  assert.ok(site.extracts.typeILabel);
  assert.ok(scoreRaw.includes(site.extracts.typeILabel));
  assert.ok(site.extracts.stepTw && scoreRaw.includes(site.extracts.stepTw));
  assert.ok(site.extracts.formula && scoreRaw.includes('log10'));
  assert.equal(site.extracts.yearsAreArithmetic, true);

  assert.ok(site.boundaries);
  assert.ok(site.boundaries.headers.some((header) => header.toLowerCase() === 'k'));
  assert.ok(site.boundaries.rows.length >= 2);

  assert.ok(site.today);
  const segments = site.today.segments;
  const summary = segments.map((segment) => ({
    id: segment.id,
    audience: segment.audience,
    actions: segment.actions.map((action) => action.id),
  }));
  const welder = segments.find((segment) => segment.actions.some((action) => action.id === 'small-1'));
  const operator = segments.find((segment) => segment.actions.some((action) => action.id === 'small-2'));
  const engineer = segments.find((segment) => segment.actions.some((action) => action.id === 'small-3'));
  const coder = segments.find((segment) => segment.actions.some((action) => action.id === 'small-4'));
  const company = segments.find((segment) => segment.id === 'company');
  assert.ok(welder && operator && engineer && coder && company, JSON.stringify(summary));
  assert.equal(welder.audience, 'Hands, no capital');
  assert.match(operator.audience ?? '', /operate/i);
  assert.equal(engineer.audience, null);
  assert.match(engineer.headline, /engineer/i);
  assert.match(coder.audience ?? '', /code/i);
  assert.match(company.audience ?? '', /fund|firm/i);
  assert.ok(company.actions.length >= 5);
  assert.ok(site.today.myths.some((myth) => /less energy/i.test(myth.text)));
  assert.ok(site.today.myths.some((myth) => /logo/i.test(myth.text)));
  assert.ok(!segments.some((segment) => /logo/i.test(segment.audience ?? '')));

  for (const action of site.today.actionsFlat) {
    assert.ok(peopleRaw.includes(action.title.slice(0, 24)), action.title);
  }
  const operatorAction = site.today.actionsFlat.find((action) => action.id === 'small-2');
  assert.ok(operatorAction?.links.some((link) => link.inherited));
  const solar = site.today.actionsFlat.find((action) => action.id === 'company-2');
  assert.equal(solar?.links.length, 0);

  assert.equal(site.today.datedIndex, 337 % site.today.actionsFlat.length);
  const dated = site.today.actionsFlat[site.today.datedIndex];
  assert.match(dated.title, /repeat-build/i);

  assert.ok(site.path && site.path.binds.length >= 4);
  const nuclear = site.path.binds.find((item) => item.bar);
  assert.ok(nuclear?.bar);
  assert.ok(nuclear.text.includes(String(nuclear.bar.high)));
  assert.ok(nuclear.text.includes(String(nuclear.bar.recent)));

  assert.ok(site.approaches.length >= 8);
  assert.ok(site.approaches.some((group) => group.cells.some((cell) => cell.maturity === 'production')));
  assert.ok(site.questions.some((question) => question.priority === 'P2' && !question.answered));
  assert.ok(site.questions.some((question) => question.answered));
  assert.ok(site.logs.length >= 4);
  assert.ok(site.repoUrl?.startsWith('https://github.com/'));

  const critical = site.docs.find((doc) => doc.rel === 'wiki/pages/critical-path.md');
  assert.ok(critical?.html.includes('href="/read/k-score/"'));

  const forbidden = ['kg CO2', 'CO₂ saved', 'streak', 'planetary impact', 'sustainable sources'];
  const src = walk(path.join(root, 'site/src')).filter((file) => /\.(astro|css|ts|svg)$/.test(file));
  for (const file of src) {
    if (file.endsWith('wiki.test.ts')) continue;
    const text = fs.readFileSync(file, 'utf8');
    for (const phrase of forbidden) {
      assert.equal(text.includes(phrase), false, `${file} contains ${phrase}`);
    }
  }
});

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}
