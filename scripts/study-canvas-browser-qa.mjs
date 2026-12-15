import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
const fixture=(placeholder=false)=>`<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/css/study-canvas.css"><style>body{margin:0;font:18px system-ui}main{margin:auto;width:90%;min-height:1200px}p{margin:25px 0}</style><main id="main"><h1>Study Canvas QA</h1><p>First paragraph for drawing and highlighting.</p><p>Second paragraph to test drawing across whitespace.</p>${placeholder?'<section class="preparation-banner">Coming soon</section>':''}</main><script type="module" src="/js/study-canvas.js"></script>`;
const server=createServer(async(req,res)=>{try{const path=new URL(req.url,'http://localhost').pathname;if(path==='/lesson/'||path==='/placeholder/'){res.setHeader('Content-Type','text/html');res.end(fixture(path==='/placeholder/'));return;}if(!['/css/study-canvas.css','/js/study-canvas.js','/js/study-canvas-model.mjs'].includes(path)){res.writeHead(404);res.end();return;}res.setHeader('Content-Type',path.endsWith('.css')?'text/css':'text/javascript');res.end(await readFile(new URL('..'+path,import.meta.url)));}catch(e){res.writeHead(500);res.end(String(e));}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch();try{
const page=await browser.newPage({viewport:{width:360,height:800},hasTouch:true,isMobile:true});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
await page.goto(base+'/lesson/');await page.getByRole('button',{name:'Study Canvas',exact:true}).click();await page.waitForFunction(()=>document.querySelector('.sc-status').textContent.includes('saved on this device'));await page.getByRole('button',{name:'Pen',exact:true}).click();
const box=await page.locator('.sc-toolbar').boundingBox();assert.ok(box.height<65&&box.width<=360,'compact toolbar fits mobile');
await page.locator('.sc-style > summary').click();await page.getByRole('button',{name:'Blue ink',exact:true}).click();await page.getByRole('button',{name:'4 pixel stroke',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Blue ink',exact:true}).getAttribute('aria-pressed'),'true');assert.equal(await page.getByRole('button',{name:'4 pixel stroke',exact:true}).getAttribute('aria-pressed'),'true');await page.locator('.sc-style > summary').click();
await page.locator('.sc-more > summary').click();await page.getByRole('button',{name:'Move palette to top'}).click();assert.ok(await page.locator('.sc-dock-top').count());await page.locator('.sc-more > summary').click();await page.getByRole('button',{name:'Move palette to bottom'}).click();
const p=await page.locator('main p').first().boundingBox(),x=Math.round(p.x+12),y=Math.round(p.y+5);
const cdp=await page.context().newCDPSession(page);const touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
await touch('touchStart',[{x,y}]);await touch('touchMove',[{x:x+60,y:y+30}]);await touch('touchEnd',[]);
await page.waitForFunction(()=>document.querySelector('.sc-overlay line')!==null);
const count=()=>page.evaluate(()=>new Promise((resolve,reject)=>{const open=indexedDB.open('biosins-study-canvas',1);open.onsuccess=()=>{const db=open.result;const req=db.transaction('annotations','readonly').objectStore('annotations').count();req.onsuccess=()=>{db.close();resolve(req.result)};req.onerror=reject};open.onerror=reject}));
for(let i=0;i<100&&(await count())!==1;i++)await page.waitForTimeout(50);assert.equal(await count(),1,'first touch draws without selecting a block');assert.equal(await page.locator('.sc-overlay line').first().getAttribute('stroke'),'#2168bb');
await page.getByRole('button',{name:'Undo',exact:true}).click();for(let i=0;i<100&&(await count())!==0;i++)await page.waitForTimeout(50);assert.equal(await count(),0);
await page.getByRole('button',{name:'Redo',exact:true}).click();for(let i=0;i<100&&(await count())!==1;i++)await page.waitForTimeout(50);assert.equal(await count(),1);
await page.reload();await page.getByRole('button',{name:'Study Canvas',exact:true}).click();await page.waitForFunction(()=>document.querySelector('.sc-overlay line')!==null);
assert.equal(await page.locator('.sc-ink-chip').evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(33, 104, 187)','ink preference survives reload');
const waitCount=async n=>{for(let i=0;i<100&&(await count())!==n;i++)await page.waitForTimeout(50);assert.equal(await count(),n);};
const stroke=async(x1,y1,x2,y2)=>{await touch('touchStart',[{x:x1,y:y1}]);await touch('touchMove',[{x:x2,y:y2}]);await touch('touchEnd',[]);};
await page.getByRole('button',{name:'Marker',exact:true}).click();await stroke(x,y+65,x+70,y+65);await waitCount(2);await page.waitForFunction(()=>document.querySelector('.sc-overlay path[opacity="0.35"]')!==null);
await page.locator('.sc-more > summary').click();await page.getByRole('button',{name:'Rectangle',exact:true}).click();await stroke(x+10,y+120,x+90,y+180);await waitCount(3);
await page.getByRole('button',{name:'Eraser',exact:true}).click();await touch('touchStart',[{x:x+10,y:y+150}]);await touch('touchEnd',[]);await waitCount(2);
await page.getByRole('button',{name:'Pen',exact:true}).click();for(let i=0;i<3;i++)await stroke(x,y+220+i*18,x+45,y+224+i*18);await waitCount(5);
await page.getByRole('button',{name:'Read / scroll',exact:true}).click();assert.equal(await page.locator('main').evaluate(n=>getComputedStyle(n).touchAction),'auto');
for(const width of [320,390,768,1024]){await page.setViewportSize({width,height:800});const rect=await page.locator('.sc-toolbar').boundingBox();assert.ok(rect.x>=0&&rect.x+rect.width<=width+1,'palette stays in viewport at '+width);await page.locator('.sc-style > summary').click();const popup=await page.locator('.sc-style-panel').boundingBox();assert.ok(popup.x>=0&&popup.x+popup.width<=width+1,'style popup stays in viewport at '+width);await page.locator('.sc-style > summary').click();}

await page.goto(base+'/placeholder/');assert.equal(await page.locator('.sc-launcher').count(),0);assert.deepEqual(errors,[]);
console.log('Study Canvas mobile touch, persistence, undo/redo, compact layout, placeholder gating passed');
}finally{await browser.close();await new Promise(r=>server.close(r));}
