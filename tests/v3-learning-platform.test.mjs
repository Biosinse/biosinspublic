import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import {
  calcMolarity, calcMassForMolarity, calcDilution,
  calcHardyWeinberg, analyzeSequence, calcBeerLambert,
  calcAgeAndCountdown, comparisonTopics
} from '../js/bio-tools-model.mjs';
import { scheduleCard, recordActivity, computeStreak, sanitiseDeck, sanitiseActivity, DAY_MS } from '../js/review-model.mjs';

const root = new URL('../', import.meta.url);

test('bio-tools calculations are mathematically accurate and reject invalid inputs', () => {
  const m = calcMolarity({ massGrams: 5.844, mw: 58.44, volumeMl: 100 });
  assert.ok(Math.abs(m.molarityM - 1) < 1e-6);
  assert.equal(calcMolarity({ massGrams: 1, mw: 0, volumeMl: 100 }), null);

  const mass = calcMassForMolarity({ molarityM: 0.1, mw: 58.44, volumeMl: 500 });
  assert.ok(Math.abs(mass.grams - 2.922) < 1e-6);

  const dil = calcDilution({ c1: 10, c2: 1, v2: 100 });
  assert.equal(dil.v1, 10);
  assert.equal(dil.diluent, 90);
  assert.equal(calcDilution({ c1: 1, c2: 5, v2: 100 }), null);

  const hwEq = calcHardyWeinberg({ aa: 49, ab: 42, bb: 9 });
  assert.ok(Math.abs(hwEq.p - 0.7) < 1e-6);
  assert.ok(Math.abs(hwEq.q - 0.3) < 1e-6);
  assert.equal(hwEq.inEquilibrium, true);

  const hwDev = calcHardyWeinberg({ aa: 80, ab: 10, bb: 10 });
  assert.equal(hwDev.inEquilibrium, false);

  const hwMono = calcHardyWeinberg({ aa: 50, ab: 0, bb: 0 });
  assert.equal(hwMono.chiSquare, null);
  assert.equal(hwMono.inEquilibrium, null);

  const beerZero = calcBeerLambert({ absorbance: 0, epsilon: 6600, pathCm: 1, concentrationM: '' });
  assert.equal(beerZero.solved, 'concentrationM');
  assert.equal(beerZero.value, 0);

  const seq = analyzeSequence('atgcgatc', false);
  assert.equal(seq.length, 8);
  assert.equal(seq.gc, 50);
  assert.equal(seq.reverseComplement, 'GATCGCAT');
  assert.equal(seq.tmC, 2 * 4 + 4 * 4);

  const rna = analyzeSequence('AUGC', true);
  assert.equal(rna.reverseComplement, 'GCAU');

  const beerA = calcBeerLambert({ absorbance: '', epsilon: 6600, pathCm: 1, concentrationM: 0.0001 });
  assert.equal(beerA.solved, 'absorbance');
  assert.ok(Math.abs(beerA.value - 0.66) < 1e-6);
  assert.ok(calcBeerLambert({ absorbance: '', epsilon: '', pathCm: 1, concentrationM: 1 }).error);

  const age = calcAgeAndCountdown({ birthDate: '2000-01-15', targetDate: '2027-02-20' }, new Date('2027-01-02T00:00:00Z'));
  assert.deepEqual(age.age, { years: 27, months: 1, days: 5 });
  assert.equal(age.daysUntil, 49);

  assert.ok(comparisonTopics.length >= 4);
});

test('spaced-repetition scheduler, streaks and deck sanitizer behave safely', () => {
  const base = { id: 'c1', front: 'Q', back: 'A', reps: 0, intervalDays: 0, ease: 2.5, dueAt: 0 };
  const t0 = 1_700_000_000_000;
  const g1 = scheduleCard(base, 'good', t0);
  assert.equal(g1.reps, 1);
  assert.equal(g1.intervalDays, 1);
  assert.equal(g1.dueAt, t0 + DAY_MS);

  const g2 = scheduleCard(g1, 'good', t0);
  assert.equal(g2.reps, 2);
  assert.equal(g2.intervalDays, 3);

  const easy = scheduleCard(base, 'easy', t0);
  assert.equal(easy.intervalDays, 4);
  assert.ok(easy.ease > 2.5);

  const again = scheduleCard(g2, 'again', t0);
  assert.equal(again.reps, 0);
  assert.equal(again.intervalDays, 0);
  assert.ok(again.ease < 2.5);

  const now = new Date(2027, 0, 2);
  let act = {};
  act = recordActivity(act, new Date(2027, 0, 2), 2);
  act = recordActivity(act, new Date(2027, 0, 1), 1);
  act = recordActivity(act, new Date(2026, 11, 31), 3);
  assert.equal(computeStreak(act, now), 3);

  const clean = sanitiseDeck([{ id: 'ok', front: '  Hi ', back: ' There ' }, { bad: true }, null]);
  assert.equal(clean.length, 1);
  assert.equal(clean[0].front, 'Hi');

  const unchanged = scheduleCard(base, 'invalid-grade', t0);
  assert.deepEqual(unchanged, base);

  assert.deepEqual(
    sanitiseActivity({ '2027-01-02': 3.9, '2027-01-01': -2, 'bad-key': 5, '2026-12-30': NaN, '2026-12-29': '4' }),
    { '2027-01-02': 3, '2026-12-29': 4 }
  );
});

test('PWA manifest, service worker, RSS feed, routes and contributing kit exist after build', async () => {
  const manifest = JSON.parse(await readFile(new URL('assets/manifest.webmanifest', root), 'utf8'));
  assert.equal(manifest.name.startsWith('BioSins'), true);
  assert.ok(manifest.shortcuts.length >= 3);
  assert.ok(existsSync(new URL('CONTRIBUTING.md', root)));
  assert.ok(existsSync(new URL('scripts/check-lesson.mjs', root)));

  if (!existsSync(new URL('dist/sw.js', root))) return;
  const sw = await readFile(new URL('dist/sw.js', root), 'utf8');
  assert.doesNotMatch(sw, /__BIOSINS_SW_VERSION__/);
  const feed = await readFile(new URL('dist/feed.xml', root), 'utf8');
  assert.match(feed, /<rss version="2\.0"/);
  assert.match(feed, /Bio-Calculators &amp; Study Tools/);
  for (const route of ['dist/tools/index.html', 'dist/saved/review/index.html', 'dist/offline/index.html']) {
    assert.ok(existsSync(new URL(route, root)), 'Missing ' + route);
  }
});
