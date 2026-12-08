// Original feature tests are preserved verbatim at archive/pre-focus-2026-12-08:tests/daily-why.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
test('Deferred daily-why.test.mjs routes are absent from public generation',()=>{const pages=makePages();assert.ok(!pages.some(p=>p.path.startsWith('/daily-why/')||p.pillar==='explore'));});
import {dailyQuestions,dailyWhyPath,questionPath,featuredQuestion,indiaDate} from '../data/daily-why.mjs';
test('featured selection uses India calendar and retains latest after queue ends',()=>{assert.equal(indiaDate(new Date('2026-12-06T18:31:00Z')),'2026-12-07');assert.equal(featuredQuestion('2026-12-06').slug,'why-is-space-black');assert.equal(featuredQuestion('2026-12-07').slug,'why-is-seawater-salty');assert.equal(featuredQuestion('2027-01-01').slug,'why-is-seawater-salty');});
