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
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
const server=createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  let file=path.resolve(dist,'.'+pathname);
  if(file!==dist&&!file.startsWith(dist+path.sep)){res.writeHead(403).end();return;}
  if((await stat(file)).isDirectory())file=path.join(file,'index.html');
  const body=await readFile(file);
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'}).end(body);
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
 await stat(path.join(dist,'explore','contribute','idea','index.html'));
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
  const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
  if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
  return r.result.value;
 };
 const page=async kind=>{
  const url=origin+'/explore/contribute/'+kind+'/';
  await send('Page.navigate',{url});
  await until(()=>evaluate('location.href==='+JSON.stringify(url)+' && !!document.querySelector("[data-explore-draft]:not([hidden])")'),'initialized '+kind+' editor');
 };
 const setBody=text=>evaluate('(()=>{const el=document.querySelector("[data-draft-field=body]");el.value='+JSON.stringify(text)+';el.dispatchEvent(new Event("input",{bubbles:true}));})()');
 const click=action=>evaluate('document.querySelector("[data-draft-'+action+']").click()');
 const text=action=>evaluate('document.querySelector("[data-draft-'+action+']").textContent');
 const body=()=>evaluate('document.querySelector("[data-draft-field=body]").value');

 await send('Page.enable');
 await send('Emulation.setDeviceMetricsOverride',{width:360,height:800,deviceScaleFactor:1,mobile:true});
 const daily=origin+'/explore/daily-why/';
 await send('Page.navigate',{url:daily});
 await until(()=>evaluate('location.href==='+JSON.stringify(daily)+' && !!document.querySelector(".dw-grid")'),'Daily Why archive');
 const dailyLayout=await evaluate(`(()=>{const b=document.querySelector('.dw-publication').getBoundingClientRect();return {left:b.left,right:b.right,width:document.documentElement.clientWidth,visible:document.querySelectorAll('[data-dw-date]:not([hidden])').length,cards:document.querySelectorAll('.dw-card').length}})()`);
 assert.ok(dailyLayout.left>=-1&&dailyLayout.right<=dailyLayout.width+1,'Daily Why overflows mobile viewport');
 assert.equal(dailyLayout.visible,1);assert.equal(dailyLayout.cards,2);
 await evaluate(`import('/js/daily-why.js').then(m=>m.updateDailyFeature(document,new Date('2026-12-07T02:00:00Z')))`);
 assert.equal(await evaluate('document.querySelector("[data-dw-date]:not([hidden])").dataset.dwDate'),'2026-12-07');
 await send('Page.navigate',{url:daily+'why-is-space-black/'});
 await until(()=>evaluate('!!document.querySelector(".dw-flow")'),'Daily Why article');
 assert.equal(await evaluate('document.querySelectorAll(".dw-flow li").length'),4);
 const inspectExperiences=async width=>{
  for(const key of ['wonders','visual-science','unanswered','discoveries','scale','read','trails','notebook']){
   const url=origin+'/explore/'+key+'/';await send('Page.navigate',{url});
   await until(()=>evaluate('location.href==='+JSON.stringify(url)+' && !!document.querySelector("[data-ex-page]")'),'experience '+key);
   const layout=await evaluate(`(()=>{const el=document.querySelector('[data-ex-page]'),b=el.getBoundingClientRect();return {left:b.left,right:b.right,width:document.documentElement.clientWidth,overflow:el.scrollWidth-el.clientWidth}})()`);
   assert.ok(layout.left>=-1&&layout.right<=layout.width+1&&layout.overflow<=2,key+' overflow at '+width);
   const visible=await evaluate('document.querySelector("[data-ex-page]").innerText');
   assert.doesNotMatch(visible,/https?:\/\/|↗/,key+' exposes URLs or decorative arrows');
   if(key==='scale'){await until(()=>evaluate(`document.querySelector('[data-scale-dot="3"]').getAttribute('r')==='9'`),'scale selector initialized');await evaluate(`(()=>{const el=document.querySelector('[data-scale-select]');el.value='6';el.dispatchEvent(new Event('change'));})()`);assert.equal(await evaluate('document.querySelector("[data-scale-panel=\\\"6\\\"]").hidden'),false);}
   if(key==='read'){await until(()=>evaluate('!document.querySelector("[data-ex-filter]").hidden'),'search enabled');await evaluate(`(()=>{const el=document.querySelector('[data-ex-query]');el.value='regeneration';el.dispatchEvent(new Event('input'));})()`);assert.ok(await evaluate('document.querySelectorAll("[data-ex-search]:not([hidden])").length>0 && document.querySelectorAll("[data-ex-search][hidden]").length>0'));}
   if(key==='visual-science'){await until(()=>evaluate('document.readyState==="complete"'),'visual science scripts initialized',30000);await evaluate('document.querySelector("[data-component=channel]").click()');assert.equal(await evaluate('document.querySelector("[data-component=channel]").getAttribute("aria-pressed")'),'true');}
  }
 };
 const magazineUrl=origin+'/explore/';
 const magazine=async width=>{
  await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<681});
  await send('Page.navigate',{url:magazineUrl});
  await until(()=>evaluate('location.href==='+JSON.stringify(magazineUrl)+' && !!document.querySelector(".ep-magazine")'),'magazine landing');
  const result=await evaluate(`(()=>{const root=document.querySelector('.ep-magazine'),nav=root.querySelector('.ep-issue-nav');const b=root.getBoundingClientRect();const cover=root.querySelector('.ex-cover-link');return {left:b.left,right:b.right,width:document.documentElement.clientWidth,overflow:root.scrollWidth-root.clientWidth,headings:[...root.querySelectorAll('h1')].map(x=>x.textContent),anchors:[...nav.querySelectorAll('a[href^="#"]')].every(a=>document.getElementById(a.hash.slice(1))),daily:!!root.querySelector('a[href="/explore/daily-why/"]'),dailyArticles:root.querySelectorAll('a[href^="/explore/daily-why/why-"]').length,stories:root.querySelectorAll('[data-ex-gateway]').length,columns:getComputedStyle(cover).gridTemplateColumns.split(' ').length}})()`);
  assert.ok(result.left>=-1&&result.right<=result.width+1&&result.overflow<=2,'magazine overflows viewport at '+width);
  assert.doesNotMatch(await evaluate('document.querySelector(".ep-magazine").innerText'),/https?:\/\/|↗/,'magazine exposes URLs or decorative arrows');
  assert.equal(result.headings.length,1);assert.equal(result.anchors,true);assert.equal(result.daily,true);assert.equal(result.dailyArticles,0);assert.equal(result.stories,9);assert.equal(result.columns,width<681?1:2);
 };
 await magazine(360);
 await inspectExperiences(360);
 await page('idea');
 const fixture='ಒಂದು ಪ್ರಶ್ನೆ — <script>literal</script>';
 await setBody(fixture);
 assert.equal(await text('preview'),fixture);
 assert.match(await text('state'),/Unsaved changes/);
 const layout=await evaluate(`(()=>{
  const root=document.querySelector('[data-explore-draft]');
  const box=root.getBoundingClientRect();
  const buttons=[...root.querySelectorAll('button')].filter(b=>b.getClientRects().length);
  return {left:box.left,right:box.right,width:document.documentElement.clientWidth,buttons:buttons.map(b=>b.getBoundingClientRect().height),previewElements:root.querySelector('[data-draft-preview]').childElementCount};
 })()`);
 assert.ok(layout.left>=-1&&layout.right<=layout.width+1,'editor overflows mobile viewport');
 assert.ok(layout.buttons.every(h=>h>=43),'visible action is too small for touch');
 assert.equal(layout.previewElements,0,'preview interpreted markup');
 await click('save');
 assert.match(await text('status'),/Draft saved/);
 await send('Page.reload');
 await until(async()=>await body()===fixture,'saved idea restored after reload');
 await page('article');
 assert.equal(await body(),'','idea draft leaked into article editor');
 await setBody('Article draft');await click('save');
 await page('idea');assert.equal(await body(),fixture,'article draft replaced idea');
 await setBody('Unsaved replacement');
 await evaluate('window.confirm=()=>false');await click('restore');
 assert.equal(await body(),'Unsaved replacement','cancelled restore changed writing');
 await evaluate('window.confirm=()=>true');await click('restore');
 assert.equal(await body(),fixture);
 await evaluate(`(()=>{
  const file=new File([JSON.stringify({format:'biosins-explore-draft',version:1,kind:'idea',draft:{title:'',body:'Imported draft',credit:'',references:''}})],'draft.json',{type:'application/json'});
  const picker=document.querySelector('[data-draft-import]');
  const transfer=new DataTransfer();transfer.items.add(file);picker.files=transfer.files;picker.dispatchEvent(new Event('change',{bubbles:true}));
 })()`);
 await until(async()=>await body()==='Imported draft','local backup imported');
 assert.match(await text('status'),/Nothing has been uploaded or submitted/);
 await click('restore');assert.equal(await body(),fixture,'import saved without permission');
 await setBody('x'.repeat(4000));await click('email');
 assert.match(await text('email-feedback'),/too long/);
 await click('restore');
 await evaluate(`(()=>{const preview=document.querySelector('[data-draft-preview]');preview.closest('details').open=true;preview.focus();})()`);
 assert.equal(await evaluate('document.activeElement===document.querySelector("[data-draft-preview]")'),true);
 await send('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
 await page('article');assert.equal(await body(),'Article draft');
 await magazine(1280);
 await inspectExperiences(1280);
 console.log('Explore Chromium smoke passed: mobile controls, keyboard focus, plain-text preview, saved draft reload, draft separation, restore, local import and long-email fallback.');
}finally{
 if(socket)socket.close();
 if(chrome&&chrome.exitCode===null){chrome.kill();await Promise.race([new Promise(resolve=>chrome.once('exit',resolve)),delay(2000)]);}
 await new Promise(resolve=>server.close(resolve));
 await rm(profile,{recursive:true,force:true,maxRetries:3});
}
