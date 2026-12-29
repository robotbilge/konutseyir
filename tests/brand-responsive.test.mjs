import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {existsSync,readFileSync,mkdtempSync,rmSync,statSync} from 'node:fs';
import {resolve,join,extname} from 'node:path';
import {tmpdir} from 'node:os';
import {setTimeout as delay} from 'node:timers/promises';

const chrome=[process.env.CHROME_BIN,process.env.CHROME_PATH,'/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium'].find(p=>p&&existsSync(p));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff':'font/woff','.png':'image/png','.webp':'image/webp','.json':'application/json'};
async function until(fn,ms=12000){const end=Date.now()+ms;while(Date.now()<end){try{const v=await fn();if(v)return v}catch{}await delay(120)}throw Error('Browser readiness timed out')}

test('actual rendered brand and menu fit mobile, tablet and desktop widths', {timeout:120000,skip:!chrome&&!process.env.CI}, async()=>{
 assert.ok(chrome,'Chromium/Chrome required in CI');
 const root=resolve('dist'),profile=mkdtempSync(join(tmpdir(),'ks-brand-'));
 const server=createServer((req,res)=>{
  let file=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
  if(!file.startsWith(root+'/')&&file!==root){res.writeHead(403).end();return}
  if(existsSync(file)&&statSync(file).isDirectory())file=join(file,'index.html');
  if(!existsSync(file)){res.writeHead(404,{'Content-Type':'application/json'}).end('{}');return}
  res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Security-Policy':"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'"}).end(readFileSync(file));
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port;
 const proc=spawn(chrome,['--headless','--no-sandbox','--disable-dev-shm-usage','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
 let ws;
 try{
  const port=await until(()=>readFileSync(join(profile,'DevToolsActivePort'),'utf8').split('\n')[0]);
  const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
  await new Promise((r,j)=>{ws.addEventListener('open',r,{once:true});ws.addEventListener('error',j,{once:true})});
  let id=0;const pending=new Map();
  ws.addEventListener('message',event=>{const m=JSON.parse(event.data);if(m.id&&pending.has(m.id)){const {resolve,reject}=pending.get(m.id);pending.delete(m.id);m.error?reject(Error(m.error.message)):resolve(m.result)}});
  const call=(method,params={})=>new Promise((resolve,reject)=>{const i=++id;pending.set(i,{resolve,reject});ws.send(JSON.stringify({id:i,method,params}))});
  const run=async expression=>{const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value};
  await call('Page.enable');
  for(const path of ['/','/ev-analizi/','/rehber/kira-carpani-nedir/','/sehirler/istanbul/']){
   for(const width of [320,390,768,1024,1181,1440]){
    await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
    await call('Page.navigate',{url:base+path});
    await until(()=>run('location.pathname==='+JSON.stringify(path)+' && document.readyState==="complete" && !!document.querySelector(".brand-icon")'));
    const result=await run(`(async()=>{await document.fonts.ready;const h=document.querySelector('.site-header'),b=h.querySelector('.brand'),footer=document.querySelector('.footer-brand'),menu=h.querySelector('.menu-button'),nav=h.querySelector('nav'),box=e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,width:r.width}},visible=e=>getComputedStyle(e).display!=='none',icon=b.querySelector('img');return {width:innerWidth,header:box(h.querySelector('.topbar')),brand:box(b),footer:box(footer),menu:visible(menu),button:box(menu),nav:visible(nav),items:[...nav.querySelectorAll('a')].map(box),font:getComputedStyle(b).fontFamily,weight:getComputedStyle(b).fontWeight,fontLoaded:[...document.fonts].some(f=>f.family==='Manrope'&&f.status==='loaded'),color:getComputedStyle(b.querySelector('.brand-wordmark')).color,green:getComputedStyle(b.querySelector('b')).color,icon:icon.complete&&icon.naturalWidth>0}})()`);
    const label=path+' '+width;
    assert.equal(result.width,width,label);assert.ok(result.brand.left>=0&&result.brand.right<=width,label+' header brand fits');assert.ok(result.footer.left>=0&&result.footer.right<=width,label+' footer brand fits');
    assert.equal(result.weight,'800',label);assert.match(result.font,/Manrope/,label);assert.ok(result.fontLoaded,label+' actual font loaded');assert.equal(result.color,'rgb(16, 16, 16)',label);assert.equal(result.green,'rgb(13, 148, 136)',label);assert.ok(result.icon,label+' image loaded');
    if(width<=1180){
     assert.equal(result.menu,true,label);assert.equal(result.nav,false,label);assert.ok(result.button.left>=result.brand.right&&result.button.right<=width,label+' menu button fits');
     await until(async()=>{const open=await run('document.querySelector(".menu-button").getAttribute("aria-expanded")==="true"');if(open)return true;await run('document.querySelector(".menu-button").click()');return false});
     assert.ok(await run('getComputedStyle(document.querySelector(".topbar nav")).display!=="none"'),label+' mobile menu opens');
     await run('document.querySelector(".menu-button").click()');
     await until(()=>run('document.querySelector(".menu-button").getAttribute("aria-expanded")==="false"'));
    }else{assert.equal(result.nav,true,label);assert.equal(result.menu,false,label);assert.ok(result.items.every(i=>i.left>=result.brand.right&&i.right<=width),label+' navigation fits')}
    if(path==='/ev-analizi/'){
 const layout=await run(`(()=>{const p=document.querySelector('#analysis-price'),b=document.querySelector('.tcmb-submit'),r=p.getBoundingClientRect(),s=b.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,buttonLeft:s.left,buttonRight:s.right,buttonTop:s.top}})()`);
 assert.ok(layout.left>=0&&layout.right<=width&&layout.buttonLeft>=0&&layout.buttonRight<=width,label+' form fits');
 if(width===1440){assert.ok(layout.top<500&&layout.buttonTop<900,label+' form opens above the fold');
 await until(async()=>{await run('document.querySelector("button.ux-secondary").click()');return await run('document.querySelector("#analysis-price").value==="5000000"')});
 await until(async()=>{await run('document.querySelector(".ux-saved-homes button").click()');return await run('document.querySelector(".ux-saved-homes table")!==null')});
 assert.ok(await run('document.querySelector(".ux-saved-homes table").innerText.includes("40.000")'),label+' saved comparison mathematically correct');
 await run('localStorage.removeItem("konutseyir:decision-homes:v2")');
 }
}
    console.log('Brand responsive:',label,'OK');
   }
  }
 }finally{ws?.close();proc.kill();server.closeAllConnections();await new Promise(r=>server.close(r));await delay(200);rmSync(profile,{recursive:true,force:true})}
});

