import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { loadSite, repoRoot } from './wiki.ts';
import { collectCopy, present, speakAction } from './voice.ts';

const BANNED = [
  'parent-checked',
  'the wiki',
  'excluded frame',
  'point them',
  'do not point',
  'not a measurement',
  'binding facts',
  'feeling of participation',
  'seed-stage',
  'rotation through',
  'seed',
];

test('public copy uses visitor language and only numbers from the source', () => {
  const site = loadSite(new Date(Date.UTC(2026, 11, 3)));
  const view = present(site);
  const copy = collectCopy(view).toLowerCase();
  for (const phrase of BANNED) {
    assert.equal(copy.includes(phrase), false, phrase);
  }
  assert.match(view.heroLine ?? '', /19\.023/);
  assert.match(view.heroLine ?? '', /451/);
  assert.match(view.todayLine, /1\.4%/);
  // COMPAT-MAIN-OVERLAY: the featured action rotates by day over the action list, which grew on main.
  assert.ok(site.today?.actionsFlat.some((action) => action.id === view.featured?.id));
  assert.match(view.featured?.title ?? '', /reactor/i);
  assert.equal(view.segments.some((segment) => /logo/i.test(segment.who)), false);

  const score = fs.readFileSync(path.join(repoRoot(), 'wiki/pages/k-score.md'), 'utf8');
  for (const token of numbers(view.heroLine ?? '')) {
    assert.ok(score.includes(token), `hero number ${token} not in k-score`);
  }

  for (const action of site.today?.actionsFlat ?? []) {
    const spoken = speakAction(action);
    for (const token of numbers(spoken.body)) {
      assert.ok(digitsOf(action.text).includes(digitsOf(token)), `${action.id} body uses ${token} which is not in the source`);
    }
  }
});

function numbers(text: string): string[] {
  return text.match(/\d[\d,]*(?:\.\d+)?/g) ?? [];
}

function digitsOf(text: string): string {
  return text.replace(/[^\d.]/g, '');
}
