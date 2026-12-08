// Original feature tests are preserved verbatim at archive/pre-focus-2026-12-08:tests/explore-content-migration.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
test('Deferred explore-content-migration.test.mjs routes are absent from public generation',()=>{const pages=makePages();assert.ok(!pages.some(p=>p.path.startsWith('/explore/')));});
