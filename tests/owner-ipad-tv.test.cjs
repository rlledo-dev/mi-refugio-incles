const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync('owner-ipad-tv.js','utf8');
const ids=['lock','login','key','refresh','logout','status','dashboard','reservationName','reservationDates','reservationPeople','traffic','snow','trafficTime','snowTime','incidentNote','incidentList','ownerWazeMap'];
function node(){return {get firstChild(){return this.children[0]},style:{},setAttribute(){},textContent:'',hidden:false,value:'',listeners:{},children:[],addEventListener(k,f){this.listeners[k]=f},replaceChildren(){this.children=[]},append(x){this.children.push(x)}}}
const nodes=Object.fromEntries(ids.map(id=>[id,node()]));nodes.dashboard.hidden=true;
const doc={hidden:false,listeners:{},getElementById:id=>nodes[id],addEventListener(k,f){this.listeners[k]=f},createElement:()=>node()};
let lastBody,fetchCount=0,mode='allow',historyCleared=false;
const now=Date.now();
let sample={ok:true,mode:'owner-tv',reservationState:'occupied',serverNow:now,expiresAt:now+45000,guest:{firstName:'Example',checkin:'2026-12-22',checkout:'2026-12-26',people:2,checkinTime:'15:30',checkoutTime:'10:00'},ownerTraffic:{v:1,source:'Mobilitat',capturedAt:new Date(now-300000).toISOString(),fresh:true,trafficSummary:'Traffic fixture',snowSummary:'Snow fixture',incidents:[{title:'Fixture',category:'Snow'}]}};
const ctx=vm.createContext({document:doc,window:{addEventListener(){}},location:{hash:'#ownerToken='+('a'.repeat(64)),pathname:'/owner-ipad-tv.html',search:''},history:{replaceState(){historyCleared=true}},URLSearchParams,Date,JSON,Intl,AbortController,setTimeout:()=>123,clearTimeout(){},fetch:async(url,options)=>{fetchCount++;lastBody=JSON.parse(options.body);return {ok:true,json:async()=>mode==='allow'?sample:{ok:false}}}});
vm.runInContext(script,ctx);
const tick=()=>new Promise(resolve=>setImmediate(resolve));
(async()=>{
await tick();assert.equal(historyCleared,true);assert.equal(lastBody.mode,'owner-tv');assert.equal(lastBody.token,'a'.repeat(64));assert.equal(nodes.dashboard.hidden,false);assert.equal(nodes.ownerWazeMap.children.length,1);assert.match(nodes.ownerWazeMap.children[0].src,/embed\.waze\.com/);assert.equal(nodes.reservationName.textContent,'Bienvenido, Example');assert.equal(nodes.traffic.textContent,'Traffic fixture');assert.equal(nodes.snow.textContent,'Snow fixture');assert.equal(nodes.incidentList.children.length,1);
doc.hidden=true;doc.listeners.visibilitychange();assert.equal(nodes.dashboard.hidden,true);assert.equal(nodes.ownerWazeMap.children.length,0);assert.equal(nodes.reservationName.textContent,'');
doc.hidden=false;doc.listeners.visibilitychange();await tick();assert.equal(nodes.dashboard.hidden,false);
sample={...sample,ownerTraffic:{...sample.ownerTraffic,fresh:false}};await nodes.refresh.listeners.click();assert.equal(nodes.traffic.textContent,'Tiempos oficiales no disponibles');assert.equal(nodes.incidentList.children.length,0);
mode='deny';await nodes.refresh.listeners.click();assert.equal(nodes.dashboard.hidden,true);assert.equal(nodes.ownerWazeMap.children.length,0);assert.equal(nodes.reservationName.textContent,'');assert.equal(nodes.lock.hidden,false);
const before=fetchCount;nodes.key.value='bad';nodes.login.listeners.submit({preventDefault(){}});assert.equal(fetchCount,before);
console.log('PASS: iPad entry credential, fragment removal, render, visibility clearing, stale source, rejection');
})().catch(err=>{console.error(err);process.exit(1)});
