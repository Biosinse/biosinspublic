import { scrypt, pbkdf2, scryptSync, randomBytes, createHash, createHmac, timingSafeEqual } from 'node:crypto';

const VERSION='1.2.0-passkey-probe';
const ORIGINS=new Set(['https://biosins.com','https://www.biosins.com']);
const HOSTS=new Set(['api.biosins.com','biosins-api.hellobiogig.workers.dev']);
const COOKIE='__Host-biosins_session';
const LIFE=7*86400;
const now=()=>Math.floor(Date.now()/1000);
const sha=s=>createHash('sha256').update(s).digest('hex');
const random=()=>randomBytes(32).toString('hex');
const eq=(a,b)=>typeof a==='string'&&typeof b==='string'&&Buffer.byteLength(a)===Buffer.byteLength(b)&&timingSafeEqual(Buffer.from(a),Buffer.from(b));
const fail=(status,message)=>{throw Object.assign(new Error(message),{status})};
const invalid=()=>fail(401,'Invalid username or credential');
const name=x=>typeof x==='string'&&/^[A-Za-z][A-Za-z0-9_]{2,29}$/.test(x)?x.toLowerCase():fail(400,'Choose 3–30 letters, digits or underscores, starting with a letter');
const password=x=>typeof x==='string'&&[...x].length>=15&&Buffer.byteLength(x)<=512?x:fail(400,'Use a unique password of at least 15 characters (maximum 512 UTF-8 bytes)');
const derive=(p,s)=>scryptSync(p,Buffer.from(s,'hex'),32,{N:32768,r:8,p:3,maxmem:64*1024*1024}).toString('hex');
export function hashPassword(p){const s=randomBytes(16).toString('hex');return 'scrypt$32768$8$3$'+s+'$'+derive(p,s)}
export function verifyPassword(p,h){const m=/^scrypt\$32768\$8\$3\$([a-f0-9]{32})\$([a-f0-9]{64})$/.exec(h||'');return m?eq(derive(p,m[1]),m[2]):false}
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
export default {async fetch(req,env){
 const url=new URL(req.url),p=url.pathname,db=env.DB,origin=req.headers.get('Origin');
 try{
  if(!HOSTS.has(url.hostname))fail(404,'Not found');
  if(origin&&!ORIGINS.has(origin))fail(403,'Origin not allowed');
  if(req.method==='OPTIONS')return json(req,{},200,{'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, X-BioSins-Test','Access-Control-Max-Age':'300'});
  if(p==='/'&&req.method==='GET'){
   const r=await first(db,"SELECT COUNT(*) AS total FROM sqlite_master WHERE type='table' AND name IN ('accounts','recovery_keys','sessions','learning_progress','exam_results','bookmarks','security_limits')");
   return json(req,{service:'BioSins Account API',version:VERSION,status:r.total===7?'online':'incomplete',database:'connected',tables_verified:r.total,registration_enabled:false},r.total===7?200:503);
  }
  // Public registration is intentionally impossible in this release. Never put this secret in frontend code.
  const secret=env.AUTH_TEST_TOKEN;
  if(typeof secret!=='string'||!/^[a-f0-9]{64}$/.test(secret)||!eq(req.headers.get('X-BioSins-Test'),secret))fail(503,'Accounts are not open yet');
  if(!origin||!ORIGINS.has(origin))fail(403,'Origin required');
  if(p==='/v1/test/passkey'&&req.method==='POST'){
   try{await limit(db,secret,'passkey-probe','all',8,60)}catch(e){if(e.status)throw e;return json(req,{stage:'database-rate-limit',verified:false,registration_enabled:false},503)}
   try{
    // Fixed public key and signature generated independently with Python cryptography.
    const pub=Buffer.from('04d74073ba13d47f1bd449cdad86b498aec414041a61fa5b4c731a784cbabf8f05e0afb82dde54613ca82a1755342f8b978b6f356cd7daea4b240f863c1c2e7ab4','hex');
    const sig=Buffer.from('30c044d7706a802abb7b3603401466b24c9dd10cc8b58c82131ae822a47d336275d406bfbaf1052cce32bf8505ffadf1ab12df20d0b4261de20a9f8079aea3da','hex');
    const key=await crypto.subtle.importKey('raw',pub,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
    const verify=data=>crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,sig,new TextEncoder().encode(data));
    const verified=await verify('BioSins-passkey-runtime-probe-v1');
    const tamper_rejected=!(await verify('BioSins-passkey-runtime-probe-v1-tampered'));
    return json(req,{algorithm:'ES256',stage:'complete',verified,tamper_rejected,registration_enabled:false},verified&&tamper_rejected?200:503);
   }catch{return json(req,{algorithm:'ES256',stage:'signature-verification-failed',verified:false,registration_enabled:false},503)}
  }
  if(p==='/v1/test/webcrypto'&&req.method==='POST'){
   // Synthetic probe only. Never exposes exception text, request content or secrets.
   try{await limit(db,secret,'webcrypto-probe','all',8,60)}catch(e){if(e.status)throw e;return json(req,{stage:'database-rate-limit',hashing:false,registration_enabled:false},503)}
   const input=new TextEncoder().encode('BioSins-synthetic-runtime-test-v1'),salt=Buffer.from('00112233445566778899aabbccddeeff','hex');
   try{
    const key=await crypto.subtle.importKey('raw',input,'PBKDF2',false,['deriveBits']);
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},key,256);
    const hashing=eq(Buffer.from(bits).toString('hex'),'fd39de0a1bb11ceb84dcc7a76991f5558590702ad3ea1409930e18b60867414b');
    return json(req,{algorithm:'webcrypto-pbkdf2-sha256-600000',stage:'complete',hashing,registration_enabled:false},hashing?200:503);
   }catch(e){
    const reason=/iterations?|iteration count/i.test(String(e?.message||''))?'iteration-limit':e?.name==='NotSupportedError'?'not-supported':'crypto-operation-failed';
    return json(req,{algorithm:'webcrypto-pbkdf2-sha256-600000',stage:reason,hashing:false,registration_enabled:false},503);
   }
  }
  if(req.method==='POST'){
   await limit(db,secret,'pilot-global','all',120,60);
   await run(db,'DELETE FROM security_limits WHERE (scope,identifier_hash) IN (SELECT scope,identifier_hash FROM security_limits WHERE expires_at<=? LIMIT 100)',now());
   await run(db,'DELETE FROM sessions WHERE token_hash IN (SELECT token_hash FROM sessions WHERE expires_at<=? LIMIT 100)',now());
  }
  if(p==='/v1/test/crypto'&&req.method==='POST'){
   const h=hashPassword('synthetic-test-password-123');
   return json(req,{hashing:verifyPassword('synthetic-test-password-123',h)&&!verifyPassword('different-test-password',h),registration_enabled:false});
  }
  if(p==='/v1/test/scrypt-async'&&req.method==='POST'){
   const input='BioSins-synthetic-runtime-test-v1', salt=Buffer.from('00112233445566778899aabbccddeeff','hex');
   const derived=await new Promise((resolve,reject)=>scrypt(input,salt,32,{N:32768,r:8,p:3,maxmem:64*1024*1024},(err,out)=>err?reject(err):resolve(out)));
   return json(req,{algorithm:'scrypt-async',hashing:eq(derived.toString('hex'),'05158c34aa9b07df0d18d05ecc48e4d05f49072ea8c44aefc426bc493d5df700'),registration_enabled:false});
  }
  if(p==='/v1/test/pbkdf2-async'&&req.method==='POST'){
   const input='BioSins-synthetic-runtime-test-v1', salt=Buffer.from('00112233445566778899aabbccddeeff','hex');
   const derived=await new Promise((resolve,reject)=>pbkdf2(input,salt,600000,32,'sha256',(err,out)=>err?reject(err):resolve(out)));
   return json(req,{algorithm:'pbkdf2-sha256-600000',hashing:eq(derived.toString('hex'),'fd39de0a1bb11ceb84dcc7a76991f5558590702ad3ea1409930e18b60867414b'),registration_enabled:false});
  }
  if(p==='/v1/register'&&req.method==='POST'){
   const b=await body(req);exactFields(b,['username','password','privacyAcknowledged']);if(b.privacyAcknowledged!==true)fail(400,'Read the privacy commitment first');
   const u=name(b.username),pass=password(b.password);await limit(db,secret,'register','all',8,3600);
   const id=crypto.randomUUID(),h=hashPassword(pass),k=recoveryKey(),t=random(),n=now();
   try{await db.batch([statement(db,'INSERT INTO accounts(id,username,password_hash) VALUES(?,?,?)',id,u,h),statement(db,'INSERT INTO recovery_keys(account_id,key_hash) VALUES(?,?)',id,keyHash(k)),statement(db,'INSERT INTO sessions(token_hash,account_id,expires_at) VALUES(?,?,?)',sessionHash(t),id,n+LIFE)])}catch(e){if(/unique constraint/i.test(String(e)))fail(409,'Username unavailable');throw e}
   return json(req,{username:u,recovery_key:k},201,{'Set-Cookie':cookie(t)});
  }
  if(p==='/v1/login'&&req.method==='POST'){
   const b=await body(req);exactFields(b,['username','password']);const u=name(b.username),pass=password(b.password);
   await limit(db,secret,'login',u,8,900);
   const a=await first(db,'SELECT id,password_hash,status FROM accounts WHERE username=?',u);
   const valid=verifyPassword(pass,a?.password_hash||'scrypt$32768$8$3$00000000000000000000000000000000$'+'0'.repeat(64));
   if(!a||!valid||a.status!=='active')invalid();
   const t=random(),r=await run(db,'INSERT INTO sessions(token_hash,account_id,expires_at) SELECT ?,id,? FROM accounts WHERE id=? AND password_hash=? AND status=?',sessionHash(t),now()+LIFE,a.id,a.password_hash,'active');
   if(!changes(r))invalid();return json(req,{username:u},200,{'Set-Cookie':cookie(t)});
  }
  if(p==='/v1/recover'&&req.method==='POST'){
   const b=await body(req);exactFields(b,['username','recovery_key','new_password']);const u=name(b.username),pass=password(b.new_password);
   await limit(db,secret,'recover',u,5,1800);
   if(!normalKey(b.recovery_key))invalid();const old=keyHash(b.recovery_key);
   const a=await first(db,'SELECT a.id FROM accounts a JOIN recovery_keys r ON a.id=r.account_id WHERE a.username=? AND a.status=? AND r.key_hash=?',u,'active',old);
   if(!a)invalid();const h=hashPassword(pass),k=recoveryKey();
   // Batch is transactional; a racing request cannot reuse a consumed recovery key.
   const result=await db.batch([statement(db,'UPDATE accounts SET password_hash=?,password_updated_at=? WHERE id=? AND status=? AND EXISTS(SELECT 1 FROM recovery_keys WHERE account_id=? AND key_hash=?)',h,now(),a.id,'active',a.id,old),statement(db,'UPDATE recovery_keys SET key_hash=?,created_at=? WHERE account_id=? AND key_hash=? AND EXISTS(SELECT 1 FROM accounts WHERE id=? AND password_hash=?)',keyHash(k),now(),a.id,old,a.id,h),statement(db,'DELETE FROM sessions WHERE account_id=? AND EXISTS(SELECT 1 FROM accounts WHERE id=? AND password_hash=?)',a.id,a.id,h)]);
   if(changes(result[0])!==1||changes(result[1])!==1)invalid();
   return json(req,{recovery_key:k,message:'Password reset; sign in again'},200,{'Set-Cookie':cookie('',0)});
  }
  if(p==='/v1/logout'&&req.method==='POST'){
   const t=tokenFrom(req);if(t)await run(db,'DELETE FROM sessions WHERE token_hash=?',sessionHash(t));return json(req,{ok:true},200,{'Set-Cookie':cookie('',0)});
  }
  const a=await account(req,db);
  if(p==='/v1/me'&&req.method==='GET')return json(req,{username:a.username,created_at:a.created_at});
  if(p==='/v1/learning'&&req.method==='GET'){
   const rawLimit=url.searchParams.get('limit'),rawOffset=url.searchParams.get('offset');
   const parseIntBound=(v,def,min,max)=>{if(v===null)return def;if(!/^\d+$/.test(v))fail(400,'Invalid pagination parameter');const n=Number(v);if(!Number.isSafeInteger(n)||n<min||n>max)fail(400,'Invalid pagination parameter');return n;};
   const lim=parseIntBound(rawLimit,null,1,500),off=parseIntBound(rawOffset,0,0,100000);
   const pLim=lim??500,eLim=lim??200;
   const data=await db.batch([
    statement(db,'SELECT resource_id,progress,completed,updated_at FROM learning_progress WHERE account_id=? ORDER BY updated_at DESC LIMIT ? OFFSET ?',a.id,pLim,off),
    statement(db,'SELECT resource_id,created_at FROM bookmarks WHERE account_id=? ORDER BY created_at DESC LIMIT ? OFFSET ?',a.id,pLim,off),
    statement(db,'SELECT id,exam_id,total_questions,correct_answers,wrong_answers,skipped_questions,score,max_score,duration_seconds,attempted_at FROM exam_results WHERE account_id=? ORDER BY attempted_at DESC LIMIT ? OFFSET ?',a.id,eLim,off),
    statement(db,'SELECT COUNT(*) AS n FROM learning_progress WHERE account_id=?',a.id),
    statement(db,'SELECT COUNT(*) AS n FROM bookmarks WHERE account_id=?',a.id),
    statement(db,'SELECT COUNT(*) AS n FROM exam_results WHERE account_id=?',a.id)
   ]);
   const meta=(idx,limitVal)=>{const total=Number(data[idx]?.results?.[0]?.n||0);return {total,limit:limitVal,offset:off,has_more:off+limitVal<total};};
   return json(req,{progress:data[0].results,bookmarks:data[1].results,exam_results:data[2].results,pagination:{progress:meta(3,pLim),bookmarks:meta(4,pLim),exam_results:meta(5,eLim)}});
  }
  if(p==='/v1/progress'&&req.method==='POST'){
   const b=await body(req);exactFields(b,['resource_id','progress','completed']);const r=resource(b.resource_id);
   if(!Number.isInteger(b.progress)||b.progress<0||b.progress>100||typeof b.completed!=='boolean')fail(400,'Invalid progress');
   await run(db,'INSERT INTO learning_progress(account_id,resource_id,progress,completed,updated_at) VALUES(?,?,?,?,?) ON CONFLICT(account_id,resource_id) DO UPDATE SET progress=excluded.progress,completed=excluded.completed,updated_at=excluded.updated_at',a.id,r,b.progress,Number(b.completed),now());return json(req,{ok:true});
  }
  if(p==='/v1/bookmark'&&req.method==='POST'){
   const b=await body(req);exactFields(b,['resource_id','saved']);const r=resource(b.resource_id);if(typeof b.saved!=='boolean')fail(400,'Invalid bookmark state');
   if(b.saved)await run(db,'INSERT OR IGNORE INTO bookmarks(account_id,resource_id) VALUES(?,?)',a.id,r);else await run(db,'DELETE FROM bookmarks WHERE account_id=? AND resource_id=?',a.id,r);return json(req,{ok:true});
  }
  if(p==='/v1/delete'&&req.method==='POST'){
   const b=await body(req);exactFields(b,['password']);const pass=password(b.password);await limit(db,secret,'delete',a.id,5,900);
   const row=await first(db,'SELECT password_hash FROM accounts WHERE id=?',a.id);if(!row||!verifyPassword(pass,row.password_hash))invalid();
   const r=await run(db,'DELETE FROM accounts WHERE id=? AND password_hash=?',a.id,row.password_hash);if(!changes(r))invalid();
   return json(req,{ok:true},200,{'Set-Cookie':cookie('',0)});
  }
  fail(404,'Not found');
 }catch(e){return json(req,{error:e.status?e.message:'Service temporarily unavailable'},e.status||503)}
}};
