/* Expiry regression through production entry point with synthetic CODETEST only.
 * Runs locally; all non-loopback HTTP requests blocked; no real API/token.
 * Usage: node tests/private-expiry-browser.cjs
 */
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const token='a'.repeat(64), expired='b'.repeat(64), other='c'.repeat(64), savedKey='refuge-installed-reservation-v1';
const initial=Date.now(), expiresAt=initial+120000;
let mode='online', delayed=false, finishRead, reads=0,writes=0;
function guest(){return {ok:true,serverNow:initial,expiresAt,guest:{firstName:'CODETEST FICTICIO',bookingCode:'CODETEST',checkin:'2026-12-01',checkout:'2027-01-09',people:1,lockerId:'sport-calbo-panini',lockerName:'Prueba',lockerNumber:'737',arrivalType:'presencial',wifi:{ssid:'RED FICTICIA',password:'+10000000000',security:'WPA'},wifiBackup:{ssid:'RESPALDO FICTICIO',username:'FICTICIO',password:'FICTICIO'},roatCheckin:{enabled:true,completed:1,completedSlots:[1],documentSlots:[],exemptDocumentSlots:[]}}}}
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.geojson':'application/json','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const server=http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1');
 function json(data,code=200){res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))}
 if(url.pathname==='/test-fixture-api'){
  if(req.method!=='POST')return json({ok:false},405);
  const chunks=[];for await(const c of req)chunks.push(c);
  const body=JSON.parse(Buffer.concat(chunks).toString());assert.equal(body.token,token);
  if(body.action==='roatTestRead'){
   reads++;if(delayed)await new Promise(r=>{finishRead=r});
   return json({ok:true,data:{givenNames:'FICTICIO',surname:'NO REAL',birth:'1990-01-01',nationality:'ESP',residence:'ESP',birthplace:'FICTICIO',documentType:'PASSPORT',documentNumber:'DEMO-123'}});
  }
  if(body.action){writes++;return json({ok:false});}
  return mode==='online'?json(guest()):mode==='denied'?json({ok:false}):json({ok:false},503);
 }
 const clean=url.pathname==='/'?'index.html':decodeURIComponent(url.pathname.slice(1));const target=path.resolve(root,clean);
 if(!target.startsWith(root+path.sep)){res.writeHead(404);res.end();return}
 try{
  let data=await fs.readFile(target);
  if(clean==='index.html'){let html=data.toString('utf8');const endpoint=/const REFUGE_RESERVATION_API='[^']+';/g;
   assert.equal([...html.matchAll(endpoint)].length,1);html=html.replace(endpoint,"const REFUGE_RESERVATION_API='/test-fixture-api';");data=Buffer.from(html)
  }
  res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream'});res.end(data)
 }catch(_){res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream'});res.end('')}
});
async function openDb(page){
 return page.evaluate(async()=>{const db=await refugeOfflineDb();try{return await new Promise((resolve,reject)=>{const tx=db.transaction('bookings'),r=tx.objectStore('bookings').getAllKeys();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}finally{db.close()}});
}
async function seed(page,key,expiry){
 await page.evaluate(async({key,expiry})=>{const db=await refugeOfflineDb();try{await new Promise((resolve,reject)=>{const tx=db.transaction('bookings','readwrite');tx.objectStore('bookings').put({expiresAt:expiry},key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}finally{db.close()}},{key,expiry});
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox'],headless:true});
 const context=await browser.newContext({serviceWorkers:'allow'});await context.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e.message)));
 try{
  await page.addInitScript(()=>{Object.defineProperty(navigator,'standalone',{value:true});window.__testHidden=false;Object.defineProperty(document,'hidden',{get:()=>window.__testHidden,configurable:true})});
  await page.clock.install({time:new Date(initial)});
  await page.goto(origin+'/?reserva='+token);
  await page.locator('.guest-welcome').first().waitFor({state:'attached'});
  assert.match(await page.locator('.guest-welcome').first().textContent(),/CODETEST FICTICIO/);
  await page.waitForFunction(()=>localStorage.getItem('refuge-installed-reservation-v1')!==null);
  await page.waitForFunction(async()=>{const db=await refugeOfflineDb();try{return await new Promise(r=>{const q=db.transaction('bookings').objectStore('bookings').get('a'.repeat(64));q.onsuccess=()=>r(!!q.result)})}finally{db.close()}});
  assert.equal(JSON.parse(await page.evaluate(k=>localStorage.getItem(k),savedKey)).expiresAt,expiresAt);
  await seed(page,expired,initial-1);await seed(page,other,expiresAt+1000000);
  await page.evaluate(()=>refugePurgeExpiredStorage());
  let keys=await openDb(page);assert(!keys.includes(expired)&&keys.includes(other)&&keys.includes(token));
  console.log('PASS active guest + installed token + IndexedDB expiry + selective sweep');
  mode='offline';await page.evaluate(()=>loadRefugeGuest());assert.match(await page.locator('.guest-welcome').first().textContent(),/CODETEST FICTICIO/);assert.match(await page.locator('.refuge-connection-status').first().textContent(),/Sin conexión/);
  mode='online';await page.evaluate(()=>loadRefugeGuest());
  console.log('PASS offline active stay preserved');
  await page.evaluate(()=>{show('stay');openRefugeRoatTest()});
  await page.locator('#refugeRoatDialog').waitFor({state:'visible'});
  await page.waitForFunction(()=>Array.from(document.querySelectorAll('#refugeRoatDialog input')).some(e=>e.value==='DEMO-123'));
  await page.evaluate(()=>{window.__testHidden=true;document.dispatchEvent(new Event('visibilitychange'))});
  assert.equal(await page.locator('#refugeRoatDialog').evaluate(e=>e.style.visibility),'hidden');
  await page.evaluate(()=>{window.__testHidden=false;document.dispatchEvent(new Event('visibilitychange'))});
  await page.waitForFunction(()=>document.querySelector('#refugeRoatDialog')?.style.visibility==='');
  assert(await page.locator('#refugeRoatDialog').count());
  console.log('PASS ROAT hidden/resume retains active form without disclosing while suspended');
  await page.evaluate(()=>refugeRoatSession.close());
  delayed=true;await page.evaluate(()=>openRefugeRoatTest());await page.waitForFunction(()=>!!document.querySelector('#refugeRoatDialog'));
  const limit=Date.now()+3000;while(!finishRead&&Date.now()<limit)await new Promise(r=>setTimeout(r,20));assert(finishRead,'mock read never started');
  mode='offline';await page.clock.fastForward(130000);
  await page.waitForFunction(()=>!document.querySelector('#refugeRoatDialog')&&!document.querySelector('.guest-welcome')&&!localStorage.getItem('refuge-installed-reservation-v1'));
  finishRead();delayed=false;
  await page.waitForFunction(async()=>{const db=await refugeOfflineDb();try{return await new Promise(r=>{const q=db.transaction('bookings').objectStore('bookings').get('a'.repeat(64));q.onsuccess=()=>r(!q.result)})}finally{db.close()}});
  assert((await openDb(page)).includes(other),'unexpired other snapshot removed');
  assert.equal(new URL(page.url()).searchParams.get('reserva'),token);
  assert(await page.locator('#home').count());
  assert.equal(await page.locator('#refugeRoatDialog').count(),0);
  assert.equal(writes,0,'must not modify ROAT or guest records');
  console.log('PASS timer expiry wipes token and private snapshot, aborts delayed ROAT, keeps other booking and URL/public guide');
  mode='denied';await page.reload();await page.waitForFunction(()=>!document.querySelector('.guest-welcome'));
  assert.equal(await page.locator('#refugeRoatDialog').count(),0);
  assert(!(await openDb(page)).includes(token));
  console.log('PASS reopen expired link, no private data restored');
  assert.deepEqual(errors,[]);
  console.log('PASS 0 uncaught page errors, '+reads+' synthetic ROAT reads, 0 writes');
 }finally{if(finishRead)finishRead();await context.close();await browser.close();await new Promise(r=>server.close(r))}
})().catch(err=>{console.error(err.message);server.close();process.exitCode=1});
