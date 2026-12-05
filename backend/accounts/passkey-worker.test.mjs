import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker from './passkey-worker.mjs';
const sql=new DatabaseSync(':memory:');sql.exec('PRAGMA foreign_keys=ON');
for(const p of ['schema.sql','migrations/0002-passkeys.sql'])sql.exec(readFileSync(new URL(p,import.meta.url),'utf8'));
const DB={prepare(q){return {bind(...args){const s=sql.prepare(q);return {first:async()=>s.get(...args),run:async()=>({meta:{changes:Number(s.run(...args).changes)}}),all:async()=>({results:s.all(...args)})}}}},async batch(stmts){sql.exec('BEGIN');try{const out=[];for(const s of stmts)out.push(await s.run());sql.exec('COMMIT');return out}catch(e){sql.exec('ROLLBACK');throw e}}};
const secret='a'.repeat(64);
async function call(path,b,headers={}){const r=await worker.fetch(new Request('https://api.biosins.com'+path,{method:b===undefined?'GET':'POST',headers:{Origin:'https://www.biosins.com','X-BioSins-Test':secret,'Content-Type':'application/json',...headers},body:b===undefined?undefined:JSON.stringify(b)}),{DB,AUTH_TEST_TOKEN:secret});return {status:r.status,body:await r.json()}}
test('private pilot health, registration options, invalid credential, origin binding and single use challenges',async()=>{
 const h=await call('/');assert.equal(h.body.tables_verified,9);assert.equal(h.body.registration_enabled,false);
 assert.equal((await call('/v1/passkey/register/options',{username:'testuser',privacyAcknowledged:true},{'X-BioSins-Test':'invalid'})).status,503);
 assert.equal((await call('/v1/register',{})).status,404);
 assert.equal((await call('/v1/passkey/register/options',{username:'testuser',privacyAcknowledged:false})).status,400);
 const r=await call('/v1/passkey/register/options',{username:'testuser',privacyAcknowledged:true});assert.equal(r.status,200,JSON.stringify(r.body));const {ticket,options}=r.body;
 assert.equal(options.rp.id,'biosins.com');assert.equal(options.authenticatorSelection.userVerification,'required');assert.equal(options.attestation,'none');assert.deepEqual(options.pubKeyCredParams.map(x=>x.alg),[-7]);
 assert.equal(sql.prepare('SELECT COUNT(*) n FROM accounts').get().n,0);
 const credential={id:'abcdefghijklmnop',rawId:'abcdefghijklmnop',type:'public-key',response:{clientDataJSON:'e30',attestationObject:'AA'}};
 assert.equal((await call('/v1/passkey/register/verify',{ticket,credential},{Origin:'https://biosins.com'})).status,401);
 assert.equal(sql.prepare('SELECT COUNT(*) n FROM passkey_challenges').get().n,1);
 assert.equal((await call('/v1/passkey/register/verify',{ticket,credential})).status,401);
 assert.equal(sql.prepare('SELECT COUNT(*) n FROM passkey_challenges').get().n,0);
 assert.equal((await call('/v1/passkey/register/verify',{ticket,credential})).status,401);
 assert.equal(sql.prepare('SELECT COUNT(*) n FROM accounts').get().n,0);
 assert.equal((await call('/v1/passkey/login/options',{username:'testuser'})).status,401);
});
