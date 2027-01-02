import {randomBytes,createHash,createHmac,timingSafeEqual} from 'node:crypto';
import {generateRegistrationOptions,verifyRegistrationResponse,generateAuthenticationOptions,verifyAuthenticationResponse} from '@simplewebauthn/server';
import legacy from './worker.mjs';
const ORIGINS=new Set(['https://biosins.com','https://www.biosins.com']);
const HOSTS=new Set(['api.biosins.com']);
const COOKIE='__Host-biosins_session';
const LIFE=7*86400;
const now=()=>Math.floor(Date.now()/1000);
const sha=s=>createHash('sha256').update(s).digest('hex');
const random=()=>randomBytes(32).toString('hex');
const eq=(a,b)=>typeof a==='string'&&typeof b==='string'&&Buffer.byteLength(a)===Buffer.byteLength(b)&&timingSafeEqual(Buffer.from(a),Buffer.from(b));
const fail=(status,message)=>{throw Object.assign(new Error(message),{status})};
const invalid=()=>fail(401,'Invalid username or credential');
const name=x=>typeof x==='string'&&/^[A-Za-z][A-Za-z0-9_]{2,29}$/.test(x)?x.toLowerCase():fail(400,'Choose 3–30 letters, digits or underscores, starting with a letter');
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 32 equally likely symbols
export function recoveryKey(){return Array.from(randomBytes(20),b=>alphabet[b&31]).join('').match(/.{5}/g).join('-')}
const normalKey=k=>typeof k==='string'&&/^[A-HJ-NP-Z2-9]{5}(?:-?[A-HJ-NP-Z2-9]{5}){3}$/i.test(k)?k.toUpperCase().replaceAll('-',''):null;
const keyHash=k=>sha('biosins-recovery-v1:'+normalKey(k));
const sessionHash=t=>sha('biosins-session-v1:'+t);
const cookie=(t,max=LIFE)=>COOKIE+'='+t+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+max;
const statement=(db,q,...args)=>db.prepare(q).bind(...args);
const first=(db,q,...args)=>statement(db,q,...args).first();
const run=(db,q,...args)=>statement(db,q,...args).run();
const changes=r=>Number(r?.meta?.changes||0);
function json(req,data,status=200,extra={}){
  const h=new Headers({'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Vary':'Origin',...extra});
  const o=req.headers.get('Origin');if(ORIGINS.has(o)){h.set('Access-Control-Allow-Origin',o);h.set('Access-Control-Allow-Credentials','true')}
  return new Response(JSON.stringify(data),{status,headers:h});
}
async function body(req){
  if(!/^application\/json(?:;|$)/i.test(req.headers.get('Content-Type')||''))fail(415,'JSON required');
  const reader=req.body?.getReader();if(!reader)fail(400,'JSON required');
  const chunks=[];let size=0;
  for(;;){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>16384){await reader.cancel();fail(413,'Request too large')}chunks.push(value)}
  let data;try{data=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{fail(400,'Invalid JSON')}
  if(!data||typeof data!=='object'||Array.isArray(data))fail(400,'Invalid JSON object');return data;
}
function exactFields(b,allowed){if(Object.keys(b).some(k=>!allowed.includes(k)))fail(400,'Unexpected field; do not submit personal details')}
function tokenFrom(req){const m=(req.headers.get('Cookie')||'').match(/(?:^|;\s*)__Host-biosins_session=([a-f0-9]{64})(?:;|$)/);return m?.[1]||null}
async function account(req,db){
 const token=tokenFrom(req);if(!token)fail(401,'Sign in required');
 const a=await first(db,'SELECT a.id,a.username,a.created_at FROM sessions s JOIN accounts a ON a.id=s.account_id WHERE s.token_hash=? AND s.expires_at>? AND a.status=?',sessionHash(token),now(),'active');
 if(!a)fail(401,'Sign in required');return a;
}
async function limit(db,secret,scope,id,max,window){
 const t=now(),h=createHmac('sha256',secret).update(scope+'\0'+id).digest('hex');
 const row=await first(db,'INSERT INTO security_limits(scope,identifier_hash,attempt_count,window_started_at,blocked_until,expires_at) VALUES(?,?,1,?,0,?) ON CONFLICT(scope,identifier_hash) DO UPDATE SET attempt_count=CASE WHEN expires_at<=? THEN 1 ELSE attempt_count+1 END, window_started_at=CASE WHEN expires_at<=? THEN ? ELSE window_started_at END, expires_at=CASE WHEN expires_at<=? THEN ? ELSE expires_at END RETURNING attempt_count',scope,h,t,t+window,t,t,t,t,t+window);
 if(!row||row.attempt_count>max)fail(429,'Too many attempts; try later');
}
const resource=x=>typeof x==='string'&&/^[a-zA-Z0-9_./:-]{1,180}$/.test(x)?x:fail(400,'Invalid resource identifier');

const VERSION='1.2.2-passkey-pilot',RP='biosins.com',TTL=300;
const encode=b=>Buffer.from(b).toString('base64url');
const decode=b=>new Uint8Array(Buffer.from(b,'base64url'));
const handle=id=>encode(new TextEncoder().encode(id));
const marker='passkey-only:v1';
const isID=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{16,1400}$/.test(s);
const allowedTransports=new Set(['usb','nfc','ble','internal','hybrid','smart-card']);
const transports=x=>Array.isArray(x)?[...new Set(x.filter(t=>allowedTransports.has(t)))]:[];
const credential=b=>{if(!b||typeof b!=='object'||!isID(b.id)||b.rawId!==b.id||b.type!=='public-key'||!b.response||typeof b.response!=='object')fail(400,'Invalid passkey response');return b};
async function challenge(db,{purpose,username,id,origin,options,existing=false,authorizationHash=null}){
 const ticket=random();const t=now();
 await run(db,'INSERT INTO passkey_challenges(id,challenge,purpose,username,user_handle,account_id,origin,authorization_hash,created_at,expires_at) VALUES(?,?,?,?,?,?,?,?,?,?)',ticket,options.challenge,purpose,username,handle(id),existing?id:null,origin,authorizationHash,t,t+TTL);
 return {ticket,options};
}
async function consume(db,ticket,purpose,origin){
 if(typeof ticket!=='string'||!/^[a-f0-9]{64}$/.test(ticket))invalid();
 const c=await first(db,'DELETE FROM passkey_challenges WHERE id=? AND purpose=? AND origin=? AND expires_at>? RETURNING *',ticket,purpose,origin,now());if(!c)invalid();return c;
}
const idFromHandle=h=>new TextDecoder().decode(decode(h));
export default {async fetch(req,env){
 const url=new URL(req.url),p=url.pathname,db=env.DB,origin=req.headers.get('Origin');
 try{
 if(!HOSTS.has(url.hostname))fail(404,'Not found');
 if(origin&&!ORIGINS.has(origin))fail(403,'Origin not allowed');
 if(req.method==='OPTIONS')return json(req,{},200,{'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, X-BioSins-Test','Access-Control-Max-Age':'300'});
 if(p==='/'&&req.method==='GET'){
 const r=await first(db,"SELECT COUNT(*) AS total FROM sqlite_master WHERE type='table' AND name IN ('accounts','recovery_keys','sessions','learning_progress','exam_results','bookmarks','security_limits','passkey_credentials','passkey_challenges')");
 return json(req,{service:'BioSins Account API',version:VERSION,status:r.total===9?'online':'incomplete',database:'connected',tables_verified:r.total,registration_enabled:false,private_passkeys:true},r.total===9?200:503);}
 const secret=env.AUTH_TEST_TOKEN;
 if(typeof secret!=='string'||!/^[a-f0-9]{64}$/.test(secret)||!eq(req.headers.get('X-BioSins-Test'),secret))fail(503,'Accounts are not open yet');
 if(!ORIGINS.has(origin))fail(403,'Origin required');
 // Only selected existing session/learning routes are reused. Legacy password routes are inaccessible.
 if(['/v1/me','/v1/learning','/v1/progress','/v1/bookmark','/v1/logout'].includes(p))return legacy.fetch(req,env);
 if(p==='/v1/passkey/devices'&&req.method==='GET'){
  const a=await account(req,db);
  const rows=(await statement(db,'SELECT credential_id,device_type,backed_up,transports,created_at,last_used_at FROM passkey_credentials WHERE account_id=? ORDER BY created_at ASC LIMIT 20',a.id).all()).results;
  return json(req,{devices:rows.map(r=>({credential_id:r.credential_id,device_type:r.device_type,backed_up:Boolean(r.backed_up),transports:transports(JSON.parse(r.transports||'[]')),created_at:r.created_at,last_used_at:r.last_used_at}))});
 }
 if(req.method!=='POST'||!p.startsWith('/v1/passkey/'))fail(404,'Not found');
 await limit(db,secret,'passkey-global','all',60,60);
 await run(db,'DELETE FROM passkey_challenges WHERE id IN (SELECT id FROM passkey_challenges WHERE expires_at<=? LIMIT 100)',now());
 const b=await body(req);
 if(p==='/v1/passkey/devices/options'){
  exactFields(b,[]);
  const a=await account(req,db);
  await limit(db,secret,'passkey-add',a.id,10,3600);
  const existing=(await statement(db,'SELECT credential_id,transports FROM passkey_credentials WHERE account_id=? LIMIT 20',a.id).all()).results;
  if(existing.length>=10)fail(400,'Maximum of 10 passkeys per account');
  const options=await generateRegistrationOptions({rpName:'BioSins',rpID:RP,userName:a.username,userDisplayName:a.username,userID:new TextEncoder().encode(a.id),timeout:120000,attestationType:'none',supportedAlgorithmIDs:[-7],authenticatorSelection:{residentKey:'required',userVerification:'required'},excludeCredentials:existing.map(r=>({id:r.credential_id,transports:transports(JSON.parse(r.transports||'[]'))}))});
  return json(req,await challenge(db,{purpose:'add',username:a.username,id:a.id,origin,options,existing:true}));
 }
 if(p==='/v1/passkey/devices/verify'){
  exactFields(b,['ticket','credential']);
  const a=await account(req,db);
  const response=credential(b.credential);
  const c=await consume(db,b.ticket,'add',origin);
  if(c.account_id!==a.id)invalid();
  let v;try{v=await verifyRegistrationResponse({response,expectedChallenge:c.challenge,expectedOrigin:c.origin,expectedRPID:RP,requireUserVerification:true,supportedAlgorithmIDs:[-7]})}catch{invalid()}
  if(!v?.verified||!v.registrationInfo)invalid();const info=v.registrationInfo,cred=info.credential;
  if(cred.id!==response.id||!['singleDevice','multiDevice'].includes(info.credentialDeviceType))invalid();
  try{await run(db,'INSERT INTO passkey_credentials(credential_id,account_id,public_key,sign_count,transports,device_type,backed_up) VALUES(?,?,?,?,?,?,?)',cred.id,a.id,encode(cred.publicKey),cred.counter,JSON.stringify(transports(cred.transports)),info.credentialDeviceType,Number(info.credentialBackedUp));}
  catch(e){if(/unique constraint/i.test(String(e)))fail(409,'This passkey is already registered');throw e}
  return json(req,{ok:true,credential_id:cred.id,device_type:info.credentialDeviceType},201);
 }
 if(p==='/v1/passkey/devices/remove'){
  exactFields(b,['credential_id']);
  const a=await account(req,db);
  if(!isID(b.credential_id))fail(400,'Invalid credential identifier');
  const countRow=await first(db,'SELECT COUNT(*) AS n FROM passkey_credentials WHERE account_id=?',a.id);
  if(!countRow||countRow.n<=1)fail(409,'Cannot remove your last passkey');
  const r=await run(db,'DELETE FROM passkey_credentials WHERE credential_id=? AND account_id=? AND (SELECT COUNT(*) FROM passkey_credentials WHERE account_id=?)>1',b.credential_id,a.id,a.id);
  if(!changes(r))fail(404,'Passkey not found or cannot remove last passkey');
  return json(req,{ok:true});
 }
 if(p==='/v1/passkey/delete/options'){
  exactFields(b,[]);
  const a=await account(req,db);
  await limit(db,secret,'passkey-delete',a.id,5,900);
  const rows=(await statement(db,'SELECT credential_id,transports FROM passkey_credentials WHERE account_id=? LIMIT 20',a.id).all()).results;
  if(!rows.length)invalid();
  const options=await generateAuthenticationOptions({rpID:RP,timeout:120000,userVerification:'required',allowCredentials:rows.map(r=>({id:r.credential_id,transports:transports(JSON.parse(r.transports||'[]'))}))});
  return json(req,await challenge(db,{purpose:'delete',username:a.username,id:a.id,origin,options,existing:true}));
 }
 if(p==='/v1/passkey/delete/verify'){
  exactFields(b,['ticket','credential']);
  const a=await account(req,db);
  const response=credential(b.credential);
  const c=await consume(db,b.ticket,'delete',origin);
  if(c.account_id!==a.id)invalid();
  if(response.response.userHandle!=null&&response.response.userHandle!==c.user_handle)invalid();
  const r=await first(db,'SELECT k.* FROM passkey_credentials k JOIN accounts a ON a.id=k.account_id WHERE k.credential_id=? AND k.account_id=? AND a.status=? AND a.password_hash=?',response.id,a.id,'active',marker);
  if(!r)invalid();
  let v;try{v=await verifyAuthenticationResponse({response,expectedChallenge:c.challenge,expectedOrigin:c.origin,expectedRPID:RP,requireUserVerification:true,credential:{id:r.credential_id,publicKey:decode(r.public_key),counter:r.sign_count,transports:transports(JSON.parse(r.transports||'[]'))}})}catch{invalid()}
  if(!v?.verified||!v.authenticationInfo||v.authenticationInfo.credentialDeviceType!==r.device_type)invalid();
  const del=await run(db,'DELETE FROM accounts WHERE id=? AND password_hash=?',a.id,marker);
  if(!changes(del))invalid();
  return json(req,{ok:true,message:'Account and learning data deleted'},200,{'Set-Cookie':cookie('',0)});
 }
 if(p==='/v1/passkey/register/options'){
 exactFields(b,['username','privacyAcknowledged']);if(b.privacyAcknowledged!==true)fail(400,'Read the privacy commitment first');
 const u=name(b.username);await limit(db,secret,'passkey-register','all',10,3600);
 if(await first(db,'SELECT id FROM accounts WHERE username=?',u))fail(409,'Username unavailable');
 const id=crypto.randomUUID(),options=await generateRegistrationOptions({rpName:'BioSins',rpID:RP,userName:u,userDisplayName:u,userID:new TextEncoder().encode(id),timeout:120000,attestationType:'none',supportedAlgorithmIDs:[-7],authenticatorSelection:{residentKey:'required',userVerification:'required'}});
 return json(req,await challenge(db,{purpose:'register',username:u,id,origin,options}));}
 if(p==='/v1/passkey/register/verify'){
 exactFields(b,['ticket','credential']);const response=credential(b.credential);const c=await consume(db,b.ticket,'register',origin);
 let v;try{v=await verifyRegistrationResponse({response,expectedChallenge:c.challenge,expectedOrigin:c.origin,expectedRPID:RP,requireUserVerification:true,supportedAlgorithmIDs:[-7]})}catch{invalid()}
 if(!v?.verified||!v.registrationInfo)invalid();const info=v.registrationInfo,cred=info.credential;
 if(cred.id!==response.id||!['singleDevice','multiDevice'].includes(info.credentialDeviceType))invalid();
 const id=idFromHandle(c.user_handle),k=recoveryKey(),t=random();
 try{await db.batch([statement(db,'INSERT INTO accounts(id,username,password_hash) VALUES(?,?,?)',id,c.username,marker),statement(db,'INSERT INTO recovery_keys(account_id,key_hash) VALUES(?,?)',id,keyHash(k)),statement(db,'INSERT INTO passkey_credentials(credential_id,account_id,public_key,sign_count,transports,device_type,backed_up) VALUES(?,?,?,?,?,?,?)',cred.id,id,encode(cred.publicKey),cred.counter,JSON.stringify(transports(cred.transports)),info.credentialDeviceType,Number(info.credentialBackedUp)),statement(db,'INSERT INTO sessions(token_hash,account_id,expires_at) VALUES(?,?,?)',sessionHash(t),id,now()+LIFE)])}catch(e){if(/unique constraint/i.test(String(e)))fail(409,'Username or passkey unavailable');throw e}
 return json(req,{username:c.username,recovery_key:k},201,{'Set-Cookie':cookie(t)});}
 if(p==='/v1/passkey/recover/options'){
 exactFields(b,['username','recovery_key']);const u=name(b.username);
 await limit(db,secret,'passkey-recover',u,5,1800);
 if(!normalKey(b.recovery_key))invalid();
 const old=keyHash(b.recovery_key);
 const a=await first(db,'SELECT a.id FROM accounts a JOIN recovery_keys r ON r.account_id=a.id WHERE a.username=? AND a.status=? AND a.password_hash=? AND r.key_hash=?',u,'active',marker,old);if(!a)invalid();
 const options=await generateRegistrationOptions({rpName:'BioSins',rpID:RP,userName:u,userDisplayName:u,userID:new TextEncoder().encode(a.id),timeout:120000,attestationType:'none',supportedAlgorithmIDs:[-7],authenticatorSelection:{residentKey:'required',userVerification:'required'}});
 return json(req,await challenge(db,{purpose:'recover',username:u,id:a.id,origin,options,existing:true,authorizationHash:old}));}
 if(p==='/v1/passkey/recover/verify'){
 exactFields(b,['ticket','credential']);const response=credential(b.credential);const c=await consume(db,b.ticket,'recover',origin);
 if(!c.account_id||!c.authorization_hash)invalid();
 let v;try{v=await verifyRegistrationResponse({response,expectedChallenge:c.challenge,expectedOrigin:c.origin,expectedRPID:RP,requireUserVerification:true,supportedAlgorithmIDs:[-7]})}catch{invalid()}
 if(!v?.verified||!v.registrationInfo)invalid();const info=v.registrationInfo,cred=info.credential;
 if(cred.id!==response.id||!['singleDevice','multiDevice'].includes(info.credentialDeviceType))invalid();
 const id=c.account_id,k=recoveryKey(),next=keyHash(k),n=now();
 // Recovery requires a newly created credential, not reuse of any existing key.
 if(await first(db,'SELECT credential_id FROM passkey_credentials WHERE credential_id=?',cred.id))fail(409,'Create a new passkey for recovery');
 // All mutations are conditional on the newly rotated, unguessable recovery verifier.
 // A stale or competing recovery has no effect, and failed inserts roll back the batch.
 let result;
 try{result=await db.batch([
 statement(db,'UPDATE recovery_keys SET key_hash=?,created_at=? WHERE account_id=? AND key_hash=? AND EXISTS(SELECT 1 FROM accounts WHERE id=? AND status=? AND password_hash=?)',next,n,id,c.authorization_hash,id,'active',marker),
 statement(db,'DELETE FROM passkey_credentials WHERE account_id=? AND EXISTS(SELECT 1 FROM recovery_keys WHERE account_id=? AND key_hash=?)',id,id,next),
 statement(db,'INSERT INTO passkey_credentials(credential_id,account_id,public_key,sign_count,transports,device_type,backed_up) SELECT ?,?,?,?,?,?,? FROM recovery_keys WHERE account_id=? AND key_hash=?',cred.id,id,encode(cred.publicKey),cred.counter,JSON.stringify(transports(cred.transports)),info.credentialDeviceType,Number(info.credentialBackedUp),id,next),
 statement(db,'DELETE FROM sessions WHERE account_id=? AND EXISTS(SELECT 1 FROM recovery_keys WHERE account_id=? AND key_hash=?)',id,id,next),
 statement(db,'DELETE FROM passkey_challenges WHERE account_id=? AND EXISTS(SELECT 1 FROM recovery_keys WHERE account_id=? AND key_hash=?)',id,id,next)]);}
 catch(e){if(/unique constraint/i.test(String(e)))fail(409,'Create a new passkey for recovery');throw e}
 if(changes(result[0])!==1||changes(result[2])!==1)invalid();
 return json(req,{username:c.username,recovery_key:k,message:'Account recovered; save the new recovery key and sign in again'},200,{'Set-Cookie':cookie('',0)});}
 if(p==='/v1/passkey/login/options'){
 exactFields(b,['username']);const u=name(b.username);await limit(db,secret,'passkey-login',u,10,900);
 const a=await first(db,'SELECT id FROM accounts WHERE username=? AND status=? AND password_hash=?',u,'active',marker);if(!a)invalid();
 const rows=(await statement(db,'SELECT credential_id,transports FROM passkey_credentials WHERE account_id=? LIMIT 20',a.id).all()).results;if(!rows.length)invalid();
 const options=await generateAuthenticationOptions({rpID:RP,timeout:120000,userVerification:'required',allowCredentials:rows.map(r=>({id:r.credential_id,transports:transports(JSON.parse(r.transports))}))});
 return json(req,await challenge(db,{purpose:'login',username:u,id:a.id,origin,options,existing:true}));}
 if(p==='/v1/passkey/login/verify'){
 exactFields(b,['ticket','credential']);const response=credential(b.credential);const c=await consume(db,b.ticket,'login',origin);
 if(response.response.userHandle!=null&&response.response.userHandle!==c.user_handle)invalid();
 const r=await first(db,'SELECT k.* FROM passkey_credentials k JOIN accounts a ON a.id=k.account_id WHERE k.credential_id=? AND k.account_id=? AND a.status=? AND a.password_hash=?',response.id,c.account_id,'active',marker);if(!r)invalid();
 let v;try{v=await verifyAuthenticationResponse({response,expectedChallenge:c.challenge,expectedOrigin:c.origin,expectedRPID:RP,requireUserVerification:true,credential:{id:r.credential_id,publicKey:decode(r.public_key),counter:r.sign_count,transports:transports(JSON.parse(r.transports))}})}catch{invalid()}
 if(!v?.verified||!v.authenticationInfo)invalid();const info=v.authenticationInfo,t=random(),n=now();
 if(info.credentialDeviceType!==r.device_type)invalid();
 // Issue session only while credential and account remain unchanged, and advance counter atomically.
 const result=await db.batch([statement(db,'INSERT INTO sessions(token_hash,account_id,expires_at) SELECT ?,a.id,? FROM accounts a JOIN passkey_credentials k ON k.account_id=a.id WHERE a.id=? AND a.status=? AND a.password_hash=? AND k.credential_id=? AND k.sign_count=? AND k.public_key=?',sessionHash(t),n+LIFE,c.account_id,'active',marker,r.credential_id,r.sign_count,r.public_key),statement(db,'UPDATE passkey_credentials SET sign_count=?,backed_up=?,last_used_at=? WHERE credential_id=? AND account_id=? AND EXISTS(SELECT 1 FROM sessions WHERE token_hash=? AND account_id=?)',info.newCounter,Number(info.credentialBackedUp),n,r.credential_id,c.account_id,sessionHash(t),c.account_id)]);
 if(changes(result[0])!==1||changes(result[1])!==1)invalid();
 return json(req,{username:c.username},200,{'Set-Cookie':cookie(t)});}
 fail(404,'Not found');
 }catch(e){return json(req,{error:e.status?e.message:'Service temporarily unavailable'},e.status||503);}
}};
