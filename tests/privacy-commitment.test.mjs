import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../dist/'+p,import.meta.url),'utf8');
test('privacy commitment preserves open access, discourages identifiers, and distinguishes planned accounts',()=>{const html=read('privacy/index.html');for(const t of ['Zero personal identity requirements','Please do not enter personal details','Full access. With or without an account.','they are not yet available','cannot promise absolute anonymity','No readable passwords or recovery keys'])assert.ok(html.includes(t),t);assert.ok(html.includes('/css/privacy-commitment.css'));assert.doesNotMatch(html,/<form[^>]*>/);});
test('privacy commitment is discoverable on desktop and mobile, and My learning',()=>{for(const p of ['index.html','saved/index.html']){const html=read(p);assert.match(html,/href="\/privacy\/">Privacy commitment/);}assert.match(read('saved/index.html'),/Read our privacy commitment/);});

test('account routes are deferred and privacy remains accessible without credentials',()=>{for(const p of ['account/index.html','account/register/index.html','account/login/index.html'])assert.throws(()=>read(p),{code:'ENOENT'});for(const p of ['index.html','saved/index.html','privacy/index.html']){assert.doesNotMatch(read(p),/href="\/account\//);assert.doesNotMatch(read(p),/<input[^>]+type="password"/);}});
