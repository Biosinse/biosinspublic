// Test the generated Explore pages in an actual local Chromium browser.
// No external service, credentials, package installation or real email submission.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {mkdtemp,readFile,rm,stat} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';

const dist=path.resolve('dist');
const csp=(await readFile(path.join(dist,'_headers'),'utf8')).match(/Content-Security-Policy: ([^\n]+)/)[1];
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
const server=createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  let file=path.resolve(dist,'.'+pathname);
  if(file!==dist&&!file.startsWith(dist+path.sep)){res.writeHead(403).end();return;}
  if((await stat(file)).isDirectory())file=path.join(file,'index.html');
  const body=await readFile(file);
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store',...(file.endsWith('index.html')?{'Content-Security-Policy':csp}:{})}).end(body);
 }catch{res.writeHead(404).end('Not found');}
});
async function until(fn,label,timeout=15000){
 const end=Date.now()+timeout;let error;
 while(Date.now()<end){try{const v=await fn();if(v)return v;}catch(e){error=e;}await delay(100);}
 throw new Error('Timed out: '+label,{cause:error});
}
const profile=await mkdtemp(path.join(tmpdir(),'biosins-explore-browser-'));
let chrome,socket;
try{
 await stat(path.join(dist,'explore','biosinema','within-us','index.html'));
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 const origin='http://127.0.0.1:'+server.address().port;
 const executable=process.env.CHROME_BIN||'google-chrome';
 chrome=spawn(executable,['--headless=new','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--no-default-browser-check','--disable-background-networking','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1','--user-data-dir='+profile,...(process.getuid?.()===0?['--no-sandbox']:[]),'about:blank'],{stdio:'ignore'});
 let launchError;chrome.once('error',e=>{launchError=e;});
 const port=await until(async()=>{
  if(launchError)throw launchError;
  const data=await readFile(path.join(profile,'DevToolsActivePort'),'utf8');
  return Number(data.split('\n')[0]);
 },'Chromium DevTools port');
 const target=await until(async()=>{
  const list=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  return list.find(t=>t.type==='page'&&t.webSocketDebuggerUrl);
 },'browser page');
 socket=new WebSocket(target.webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true});});
 let nextId=0;const pending=new Map();
 socket.addEventListener('message',event=>{
  const msg=JSON.parse(event.data);const item=pending.get(msg.id);if(!item)return;
  pending.delete(msg.id);clearTimeout(item.timer);
  if(msg.error)item.reject(new Error(msg.error.message));else item.resolve(msg.result);
 });
 const send=(method,params={})=>new Promise((resolve,reject)=>{
  const id=++nextId;const timer=setTimeout(()=>{pending.delete(id);reject(new Error('CDP timeout: '+method));},15000);
  pending.set(id,{resolve,reject,timer});socket.send(JSON.stringify({id,method,params}));
 });
 const evaluate=async expression=>{
  const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true,userGesture:true});
  if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
  return r.result.value;
 };

 await send('Page.enable');
 const library=origin+'/explore/biosinema/', film=library+'within-us/';
 const go=async(url,selector)=>{await send('Page.navigate',{url});await until(()=>evaluate('location.href==='+JSON.stringify(url)+'&&document.readyState==="complete"&&!!document.querySelector('+JSON.stringify(selector)+')'),url,30000);};
 const fit=async selector=>{const a=await evaluate('(()=>{let e=document.querySelector('+JSON.stringify(selector)+'),b=e.getBoundingClientRect();return {l:b.left,r:b.right,w:document.documentElement.clientWidth,o:e.scrollWidth-e.clientWidth}})()');assert.ok(a.l>=-1&&a.r<=a.w+1&&a.o<=2,selector+' overflow '+JSON.stringify(a));};
 for(const width of [360,1280]){
  await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<681});
  await go(origin+'/explore/','.bs-gateway');await fit('.bs-gateway');
  assert.equal(await evaluate('document.querySelector(".bs-gateway").getAttribute("href")'),'/explore/biosinema/');
  assert.equal(await evaluate('document.querySelectorAll("audio").length'),0);
  await go(library,'.bs-film-card');await fit('.bs-cinema');
  assert.equal(await evaluate('document.querySelectorAll(".bs-film-card").length'),1);
  assert.equal(await evaluate('document.querySelectorAll("audio").length'),0);
  assert.equal(await evaluate('document.querySelector(".bs-brand-hero img").naturalWidth>0'),true);
  await go(film,'.bs-film');await fit('.bs-film');
  await until(()=>evaluate('document.querySelectorAll("#chapters button").length===8'),'eight initialized film chapters');
  assert.equal(await evaluate('document.querySelector("#audio").preload'),'none');
  assert.equal(await evaluate('document.querySelector("#audio").paused'),true);
  assert.ok(await evaluate('document.querySelector("#cv").getContext("2d").getImageData(640,360,1,1).data[3]>0'));
  await evaluate('document.querySelector("#start").click()');
  await until(()=>evaluate('document.querySelector("#audio").currentTime>0.3 && !document.querySelector("#audio").paused'),'audio playback',45000);
  assert.ok(await evaluate('Math.abs(document.querySelector("#audio").duration-180.775)<1'));
  await evaluate('document.querySelector("#toggle").click()');assert.equal(await evaluate('document.querySelector("#audio").paused'),true);
  await evaluate('document.querySelector("#mute").click()');assert.equal(await evaluate('document.querySelector("#audio").muted'),true);
  await evaluate('document.querySelector("#ccbtn").click()');assert.equal(await evaluate('document.querySelector("#ccbtn").getAttribute("aria-pressed")'),'false');
  await evaluate('document.querySelector("#ccbtn").click()');
  await evaluate('document.querySelector("#chapters button:nth-child(5)").click()');
  await until(()=>evaluate('document.querySelector("#audio").currentTime>=83.5&&document.querySelector("#chapterTitle").textContent.includes("power system")'),'chapter seeking',20000);
  await evaluate('document.querySelector("#toggle").click()');
  await evaluate('document.querySelector("#transcript").closest("details").open=true');assert.equal(await evaluate('document.querySelectorAll("#transcript p").length'),8);
  console.log('BioSinema playback and layout passed at '+width);
 }
 console.log('BioSinema verified with production CSP, real R2 audio, 8 chapters, mute, captions, responsive layout and transcript.');
}finally{
 if(socket)socket.close();
 if(chrome&&chrome.exitCode===null){chrome.kill();await Promise.race([new Promise(resolve=>chrome.once('exit',resolve)),delay(2000)]);}
 await new Promise(resolve=>server.close(resolve));
 await rm(profile,{recursive:true,force:true,maxRetries:3});
}
