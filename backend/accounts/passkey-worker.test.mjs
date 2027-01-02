import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash,generateKeyPairSync,randomBytes,sign} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker from './passkey-worker.mjs';
const sql=new DatabaseSync(':memory:');sql.exec('PRAGMA foreign_keys=ON');
for(const p of ['schema.sql','migrations/0002-passkeys.sql'])sql.exec(readFileSync(new URL(p,import.meta.url),'utf8'));
const DB={prepare(q){return {bind(...args){const s=sql.prepare(q);return {first:async()=>s.get(...args),run:async()=>({meta:{changes:Number(s.run(...args).changes)}}),all:async()=>({results:s.all(...args)})}}}},async batch(stmts){sql.exec('BEGIN');try{const out=[];for(const s of stmts){try{const r=await s.all();out.push({...r,meta:{changes:Number(sql.prepare('SELECT changes() AS n').get().n)}})}catch{out.push(await s.run())}}sql.exec('COMMIT');return out}catch(e){sql.exec('ROLLBACK');throw e}}};
const secret='a'.repeat(64);
async function call(path,b,headers={}){const r=await worker.fetch(new Request('https://api.biosins.com'+path,{method:b===undefined?'GET':'POST',headers:{Origin:'https://www.biosins.com','X-BioSins-Test':secret,'Content-Type':'application/json',...headers},body:b===undefined?undefined:JSON.stringify(b)}),{DB,AUTH_TEST_TOKEN:secret});return {status:r.status,body:await r.json(),cookie:r.headers.get('Set-Cookie')?.split(';')[0]}}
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

const b64=x=>Buffer.from(x).toString('base64url');
const digest=x=>createHash('sha256').update(x).digest();
const int=n=>n>=0?Buffer.from([n]):Buffer.from([0x20+(-1-n)]);
const bytes=b=>Buffer.concat([b.length<24?Buffer.from([0x40+b.length]):Buffer.from([0x58,b.length]),b]);
const str=s=>Buffer.concat([Buffer.from([0x60+Buffer.byteLength(s)]),Buffer.from(s)]);
const longBytes=b=>Buffer.concat([Buffer.from([0x59,b.length>>8,b.length&255]),b]);
const client=(type,challenge)=>Buffer.from(JSON.stringify({type,challenge,origin:'https://www.biosins.com',crossOrigin:false}));
test('software authenticator verifies real ES256 registration and login, rejects replay, reads learning on second session',async()=>{
 const {publicKey,privateKey}=generateKeyPairSync('ec',{namedCurve:'prime256v1'}),jwk=publicKey.export({format:'jwk'}),id=randomBytes(32),cid=b64(id);
 const cose=Buffer.concat([Buffer.from([0xa5]),int(1),int(2),int(3),int(-7),int(-1),int(1),int(-2),bytes(Buffer.from(jwk.x,'base64url')),int(-3),bytes(Buffer.from(jwk.y,'base64url'))]);
 const opts=await call('/v1/passkey/register/options',{username:'software_test',privacyAcknowledged:true});assert.equal(opts.status,200,JSON.stringify(opts.body));
 const {ticket,options}=opts.body;
 const auth=Buffer.concat([digest('biosins.com'),Buffer.from([0x45,0,0,0,0]),Buffer.alloc(16),Buffer.from([0,id.length]),id,cose]);
 const att=Buffer.concat([Buffer.from([0xa3]),str('fmt'),str('none'),str('attStmt'),Buffer.from([0xa0]),str('authData'),longBytes(auth)]);
 const registration={id:cid,rawId:cid,type:'public-key',clientExtensionResults:{},response:{clientDataJSON:b64(client('webauthn.create',options.challenge)),attestationObject:b64(att),transports:['internal']}};
 const a=await call('/v1/passkey/register/verify',{ticket,credential:registration});assert.equal(a.status,201,JSON.stringify(a.body));assert.ok(a.cookie);assert.match(a.body.recovery_key,/^[A-Z2-9]{5}(?:-[A-Z2-9]{5}){3}$/);
 assert.equal(sql.prepare("SELECT password_hash FROM accounts WHERE username='software_test'").get().password_hash,'passkey-only:v1');
 assert.equal((await call('/v1/passkey/register/verify',{ticket,credential:registration})).status,401);
 assert.equal((await call('/v1/progress',{resource_id:'test/lesson',progress:75,completed:false},{Cookie:a.cookie})).status,200);
 const login=await call('/v1/passkey/login/options',{username:'software_test'});assert.equal(login.status,200,JSON.stringify(login.body));
 const data=client('webauthn.get',login.body.options.challenge),ad=Buffer.concat([digest('biosins.com'),Buffer.from([0x05,0,0,0,1])]);
 const signature=sign('sha256',Buffer.concat([ad,digest(data)]),privateKey);
 const assertion={id:cid,rawId:cid,type:'public-key',clientExtensionResults:{},response:{clientDataJSON:b64(data),authenticatorData:b64(ad),signature:b64(signature),userHandle:options.user.id}};
 const l=await call('/v1/passkey/login/verify',{ticket:login.body.ticket,credential:assertion});assert.equal(l.status,200,JSON.stringify(l.body));assert.notEqual(l.cookie,a.cookie);
 assert.equal((await call('/v1/passkey/login/verify',{ticket:login.body.ticket,credential:assertion})).status,401);
 const progress=await call('/v1/learning',undefined,{Cookie:l.cookie});assert.equal(progress.status,200,JSON.stringify(progress.body));assert.equal(progress.body.progress[0].progress,75);
});

function makeAuthenticator(){
 const {publicKey,privateKey}=generateKeyPairSync('ec',{namedCurve:'prime256v1'}),jwk=publicKey.export({format:'jwk'}),id=randomBytes(32),cid=b64(id);
 const cose=Buffer.concat([Buffer.from([0xa5]),int(1),int(2),int(3),int(-7),int(-1),int(1),int(-2),bytes(Buffer.from(jwk.x,'base64url')),int(-3),bytes(Buffer.from(jwk.y,'base64url'))]);
 let counter=0;
 return {cid,register(options){const auth=Buffer.concat([digest('biosins.com'),Buffer.from([0x45,0,0,0,0]),Buffer.alloc(16),Buffer.from([0,id.length]),id,cose]);const att=Buffer.concat([Buffer.from([0xa3]),str('fmt'),str('none'),str('attStmt'),Buffer.from([0xa0]),str('authData'),longBytes(auth)]);return {id:cid,rawId:cid,type:'public-key',clientExtensionResults:{},response:{clientDataJSON:b64(client('webauthn.create',options.challenge)),attestationObject:b64(att),transports:['internal']}}},login(options,handle){const data=client('webauthn.get',options.challenge),ad=Buffer.alloc(37);digest('biosins.com').copy(ad);ad[32]=5;ad.writeUInt32BE(++counter,33);return {id:cid,rawId:cid,type:'public-key',clientExtensionResults:{},response:{clientDataJSON:b64(data),authenticatorData:b64(ad),signature:b64(sign('sha256',Buffer.concat([ad,digest(data)]),privateKey)),userHandle:handle}}}};
}
test('recovery creates a replacement passkey, rotates recovery key, revokes old sessions and preserves learning',async()=>{
 const username='recovery_test',one=makeAuthenticator(),two=makeAuthenticator();
 const o=await call('/v1/passkey/register/options',{username,privacyAcknowledged:true});assert.equal(o.status,200,JSON.stringify(o.body));
 const a=await call('/v1/passkey/register/verify',{ticket:o.body.ticket,credential:one.register(o.body.options)});assert.equal(a.status,201,JSON.stringify(a.body));
 assert.equal((await call('/v1/progress',{resource_id:'recovery/lesson',progress:88,completed:false},{Cookie:a.cookie})).status,200);
 assert.equal((await call('/v1/bookmark',{resource_id:'recovery/lesson',saved:true},{Cookie:a.cookie})).status,200);
 const before=sql.prepare('SELECT id FROM accounts WHERE username=?').get(username).id;
 const oldLogin=await call('/v1/passkey/login/options',{username});assert.equal(oldLogin.status,200);
 assert.equal((await call('/v1/passkey/recover/options',{username,recovery_key:'AAAAA-AAAAA-AAAAA-AAAAA'})).status,401);
 const r=await call('/v1/passkey/recover/options',{username,recovery_key:a.body.recovery_key});assert.equal(r.status,200,JSON.stringify(r.body));assert.equal(r.body.options.user.id,o.body.options.user.id);
 const stale=await call('/v1/passkey/recover/options',{username,recovery_key:a.body.recovery_key});assert.equal(stale.status,200);
 const payload={ticket:r.body.ticket,credential:two.register(r.body.options)};
 const done=await call('/v1/passkey/recover/verify',payload);assert.equal(done.status,200,JSON.stringify(done.body));assert.notEqual(done.body.recovery_key,a.body.recovery_key);
 assert.equal((await call('/v1/passkey/recover/verify',payload)).status,401);
 assert.equal((await call('/v1/passkey/recover/verify',{ticket:stale.body.ticket,credential:makeAuthenticator().register(stale.body.options)})).status,401);
 assert.equal((await call('/v1/passkey/recover/options',{username,recovery_key:a.body.recovery_key})).status,401);
 assert.equal((await call('/v1/me',undefined,{Cookie:a.cookie})).status,401);
 assert.equal((await call('/v1/passkey/login/verify',{ticket:oldLogin.body.ticket,credential:one.login(oldLogin.body.options,o.body.options.user.id)})).status,401);
 const l=await call('/v1/passkey/login/options',{username});assert.equal(l.status,200);assert.deepEqual(l.body.options.allowCredentials.map(x=>x.id),[two.cid]);
 const login=await call('/v1/passkey/login/verify',{ticket:l.body.ticket,credential:two.login(l.body.options,o.body.options.user.id)});assert.equal(login.status,200,JSON.stringify(login.body));
 const data=await call('/v1/learning',undefined,{Cookie:login.cookie});assert.equal(data.status,200);assert.equal(data.body.progress[0].progress,88);assert.equal(data.body.bookmarks[0].resource_id,'recovery/lesson');
 assert.equal(sql.prepare('SELECT id FROM accounts WHERE username=?').get(username).id,before);
 assert.equal(sql.prepare('SELECT count(*) n FROM passkey_credentials WHERE account_id=?').get(before).n,1);
});

test('multi-device enrollment, last-device protection, paginated learning and passkey-verified account deletion',async()=>{
 const username='lifecycle_test',primary=makeAuthenticator(),secondary=makeAuthenticator();
 const regOpts=await call('/v1/passkey/register/options',{username,privacyAcknowledged:true});
 const reg=await call('/v1/passkey/register/verify',{ticket:regOpts.body.ticket,credential:primary.register(regOpts.body.options)});
 assert.equal(reg.status,201);
 for(let i=1;i<=3;i++){
  assert.equal((await call('/v1/progress',{resource_id:'unit-'+i,progress:i*25,completed:i===3},{Cookie:reg.cookie})).status,200);
 }
 // Pagination checks (backward-compatible default + explicit limit/offset).
 const page1=await call('/v1/learning?limit=2&offset=0',undefined,{Cookie:reg.cookie});
 assert.equal(page1.status,200);
 assert.equal(page1.body.progress.length,2);
 assert.equal(page1.body.pagination.progress.total,3);
 assert.equal(page1.body.pagination.progress.has_more,true);
 const page2=await call('/v1/learning?limit=2&offset=2',undefined,{Cookie:reg.cookie});
 assert.equal(page2.body.progress.length,1);
 assert.equal(page2.body.pagination.progress.has_more,false);
 // Cannot remove sole passkey.
 assert.equal((await call('/v1/passkey/devices/remove',{credential_id:primary.cid},{Cookie:reg.cookie})).status,409);
 // Add second passkey without revoking existing session.
 const addOpts=await call('/v1/passkey/devices/options',{},{Cookie:reg.cookie});
 assert.equal(addOpts.status,200,JSON.stringify(addOpts.body));
 const addRes=await call('/v1/passkey/devices/verify',{ticket:addOpts.body.ticket,credential:secondary.register(addOpts.body.options)},{Cookie:reg.cookie});
 assert.equal(addRes.status,201,JSON.stringify(addRes.body));
 const list=await call('/v1/passkey/devices',undefined,{Cookie:reg.cookie});
 assert.equal(list.status,200);
 assert.equal(list.body.devices.length,2);
 assert.equal('public_key' in list.body.devices[0],false);
 // Remove primary passkey now that secondary exists.
 assert.equal((await call('/v1/passkey/devices/remove',{credential_id:primary.cid},{Cookie:reg.cookie})).status,200);
 // Now secondary is the last passkey and cannot be removed.
 assert.equal((await call('/v1/passkey/devices/remove',{credential_id:secondary.cid},{Cookie:reg.cookie})).status,409);
 // Passkey-verified account deletion removes account and cascades data.
 const delOpts=await call('/v1/passkey/delete/options',{},{Cookie:reg.cookie});
 assert.equal(delOpts.status,200,JSON.stringify(delOpts.body));
 const delRes=await call('/v1/passkey/delete/verify',{ticket:delOpts.body.ticket,credential:secondary.login(delOpts.body.options,regOpts.body.options.user.id)},{Cookie:reg.cookie});
 assert.equal(delRes.status,200,JSON.stringify(delRes.body));
 assert.equal((await call('/v1/me',undefined,{Cookie:reg.cookie})).status,401);
 assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM accounts WHERE username=?').get(username).n,0);
 assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM learning_progress WHERE resource_id IN (?,?,?)').get('unit-1','unit-2','unit-3').n,0);
});
