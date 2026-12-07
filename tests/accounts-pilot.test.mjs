import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import worker from '../backend/accounts/worker.mjs';
const sql=new DatabaseSync(':memory:');sql.exec('PRAGMA foreign_keys=ON;');sql.exec(readFileSync(new URL('../backend/accounts/schema.sql',import.meta.url),'utf8'));
const DB={prepare(q){return {bind(...args){const s=sql.prepare(q);return {first:async()=>s.get(...args),run:async()=>({meta:{changes:Number(s.run(...args).changes)}}),all:async()=>({results:s.all(...args)})}}}},async batch(stmts){sql.exec('BEGIN');try{const out=[];for(const s of stmts){ // D1 batches return rows for SELECT and changes for mutations.
try{const r=await s.all();out.push(r.meta?r:{...r,meta:{changes:Number(sql.prepare('SELECT changes() AS n').get().n)}})}catch{out.push(await s.run())}
}sql.exec('COMMIT');return out}catch(e){sql.exec('ROLLBACK');throw e}}};
const secret='a'.repeat(64);const env={DB,AUTH_TEST_TOKEN:secret};
async function call(path,body,token='',options={}){const headers={'Origin':'https://www.biosins.com','X-BioSins-Test':secret,...options.headers};if(token)headers.Cookie=token;if(body!==undefined)headers['Content-Type']='application/json';const res=await worker.fetch(new Request('https://api.biosins.com'+path,{method:body===undefined?'GET':'POST',headers,body:body===undefined?undefined:JSON.stringify(body)}),options.env||env);return {status:res.status,body:await res.json(),cookie:res.headers.get('Set-Cookie')?.split(';')[0],headers:res.headers}}
const pass='synthetic-password-long-1',next='synthetic-password-long-2';
test('private account pilot lifecycle and privacy safeguards',async()=>{
 const health=await call('/');assert.equal(health.body.tables_verified,7);assert.equal(health.body.registration_enabled,false);
 assert.equal((await call('/v1/register',{username:'testone',password:pass,privacyAcknowledged:true},'',{headers:{'X-BioSins-Test':'invalid'}})).status,503);
 assert.equal((await call('/v1/register',{username:'testone',password:pass,privacyAcknowledged:true},'',{headers:{Origin:'https://evil.example'}})).status,403);
 assert.equal((await call('/v1/register',{username:'testone',password:pass,privacyAcknowledged:false})).status,400);
 assert.equal((await call('/v1/register',{username:'testone',password:pass,privacyAcknowledged:true,email:'fake@example.test'})).status,400);
 const a=await call('/v1/register',{username:'testone',password:pass,privacyAcknowledged:true});assert.equal(a.status,201,JSON.stringify(a.body));assert.match(a.body.recovery_key,/^[A-Z2-9]{5}(?:-[A-Z2-9]{5}){3}$/);assert.match(a.headers.get('Set-Cookie'),/HttpOnly; SameSite=Strict/);
 const row=sql.prepare('SELECT * FROM accounts').get();assert.notEqual(row.password_hash,pass);assert.match(row.password_hash,/^scrypt\$/);
 assert.notEqual(sql.prepare('SELECT key_hash FROM recovery_keys').get().key_hash,a.body.recovery_key);
 const b=await call('/v1/register',{username:'testtwo',password:pass,privacyAcknowledged:true});assert.equal(b.status,201);
 assert.equal((await call('/v1/login',{username:'TESTONE',password:'wrong-password-long'})).status,401);
 const l=await call('/v1/login',{username:'TESTONE',password:pass});assert.equal(l.status,200);
 assert.equal((await call('/v1/progress',{resource_id:'unit-1',progress:100,completed:true},l.cookie)).status,200);
 assert.equal((await call('/v1/bookmark',{resource_id:'unit-1',saved:true},l.cookie)).status,200);
 assert.equal((await call('/v1/learning',undefined,b.cookie)).body.progress.length,0);
 assert.equal((await call('/v1/learning',undefined,l.cookie)).body.progress[0].progress,100);
 const r=await call('/v1/recover',{username:'testone',recovery_key:a.body.recovery_key,new_password:next});assert.equal(r.status,200,JSON.stringify(r.body));assert.notEqual(r.body.recovery_key,a.body.recovery_key);
 assert.equal((await call('/v1/me',undefined,l.cookie)).status,401);
 assert.equal((await call('/v1/recover',{username:'testone',recovery_key:a.body.recovery_key,new_password:pass})).status,401);
 assert.equal((await call('/v1/login',{username:'testone',password:pass})).status,401);
 const m=await call('/v1/login',{username:'testone',password:next});assert.equal(m.status,200);
 assert.equal((await call('/v1/delete',{password:next},m.cookie)).status,200);
 assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM learning_progress').get().n,0);
 assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM bookmarks').get().n,0);
 assert.equal((await call('/v1/me',undefined,b.cookie)).status,200);
 assert.equal((await call('/v1/logout',{},b.cookie)).status,200);assert.equal((await call('/v1/me',undefined,b.cookie)).status,401);
});

test('private runtime probes compare full-strength async KDFs against independent known vectors',async()=>{for(const path of ['/v1/test/scrypt-async','/v1/test/pbkdf2-async']){assert.equal((await call(path,{},'',{headers:{'X-BioSins-Test':'invalid'}})).status,503);const r=await call(path,{});assert.equal(r.status,200,JSON.stringify(r.body));assert.equal(r.body.hashing,true);assert.equal(r.body.registration_enabled,false);}});

test('private native WebCrypto probe uses the full-strength independent vector and keeps registration closed',async()=>{const denied=await call('/v1/test/webcrypto',{},'',{headers:{'X-BioSins-Test':'invalid'}});assert.equal(denied.status,503);const r=await call('/v1/test/webcrypto',{});assert.equal(r.status,200,JSON.stringify(r.body));assert.equal(r.body.hashing,true);assert.equal(r.body.stage,'complete');assert.equal(r.body.registration_enabled,false);const broken=await call('/v1/test/webcrypto',{},'',{env:{...env,DB:{prepare(){throw Error('synthetic internal error')}}}});assert.equal(broken.status,503);assert.equal(broken.body.stage,'database-rate-limit');});

test('private passkey primitive probe accepts independent ES256 signature and rejects modified message',async()=>{assert.equal((await call('/v1/test/passkey',{},'',{headers:{'X-BioSins-Test':'invalid'}})).status,503);const r=await call('/v1/test/passkey',{});assert.equal(r.status,200,JSON.stringify(r.body));assert.equal(r.body.verified,true);assert.equal(r.body.tamper_rejected,true);assert.equal(r.body.registration_enabled,false);});
