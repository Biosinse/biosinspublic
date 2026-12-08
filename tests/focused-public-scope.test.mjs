import test from 'node:test';
import assert from 'node:assert/strict';
import {makePages} from '../components/pages.mjs';
import {buildExamSelection} from '../components/exam-selection.mjs';
import {isFocusRoute} from '../data/focus-scope.mjs';
test('production focus retains the four approved destinations and excludes deferred sections',()=>{const pages=makePages();const paths=new Set(pages.map(p=>p.path));for(const p of ['/exams/csir-net/life-sciences/','/subjects/general-kannada/','/exams/general/study/','/exams/general/central/ssc/','/exams/general/state/'])assert(paths.has(p),p);for(const p of ['/academics/','/exams/gate-xl/','/exams/general/central/banking/','/account/'])assert(!paths.has(p),p);assert(pages.every(p=>isFocusRoute(p.path)));assert(paths.has('/explore/'));assert(paths.has('/explore/daily-why/'));const home=pages.find(p=>p.path==='/').content;assert(home.includes('href="/explore/"'));for(const path of ['/subjects/general-kannada/','/exams/general/study/'])assert(!home.includes('href="'+path+'"'));const choices=JSON.stringify(buildExamSelection(pages));assert(!choices.includes('/exams/gate-xl/'));assert(!choices.includes('/central/banking/'));});
