
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const code=html.slice(html.indexOf('let refugeOwnerTrafficSnapshot=null;'),html.indexOf('function refugeSyncBusAccess(){'));
const token='a'.repeat(64);
function createState(){
 let card=null;const rendering=[];
 const root={querySelector:()=>card};
 const x={refugeGuest:null,refugePaymentDataFresh:false,refugeToken:()=>token,refugeSessionToken:token,refugeSessionRemaining:()=>1000,
 document:{hidden:false,getElementById:()=>root,querySelector:()=>card},
 window:{RefugeTraffic:{snapshotKey:()=>"",render:(r,lang,access)=>{assert.equal(r,root);rendering.push(access);card={lang:'es',dataset:{trafficGuest:String(access.confirmed),ownerTraffic:String(access.ownerTraffic),ownerSnapshot:""}};}}}};
 vm.createContext(x);vm.runInContext(code,x);return {x,rendering};
}
test('owner traffic only with currently authenticated CODETEST, never public/ordinary/offline/expired/hidden',()=>{
 const {x}=createState();assert.ok(!x.refugeOwnerTrafficAccess());
 x.refugeGuest={bookingCode:'OTHER'};x.refugePaymentDataFresh=true;assert.equal(x.refugeOwnerTrafficAccess(),false);
 x.refugeGuest.bookingCode='CODETEST';assert.equal(x.refugeOwnerTrafficAccess(),true);
 x.refugePaymentDataFresh=false;assert.equal(x.refugeOwnerTrafficAccess(),false);x.refugePaymentDataFresh=true;
 x.refugeToken=()=> 'CODETEST';assert.equal(x.refugeOwnerTrafficAccess(),false);x.refugeToken=()=>token;
 x.refugeSessionToken='b'.repeat(64);assert.equal(x.refugeOwnerTrafficAccess(),false);x.refugeSessionToken=token;
 x.refugeSessionRemaining=()=>0;assert.equal(x.refugeOwnerTrafficAccess(),false);x.refugeSessionRemaining=()=>1000;
 x.document.hidden=true;assert.equal(x.refugeOwnerTrafficAccess(),false);
});
test('existing public card updates on CODETEST auth and removes private panel on revocation/offline',()=>{
 const {x,rendering}=createState();x.refugeRenderTraffic();
 x.refugeGuest={bookingCode:'CODETEST'};x.refugePaymentDataFresh=true;x.refugeSyncTrafficAccess();
 assert.equal(rendering.at(-1).ownerTraffic,true);x.refugePaymentDataFresh=false;x.refugeSyncTrafficAccess();
 assert.equal(rendering.at(-1).ownerTraffic,false);
 x.refugeGuest={bookingCode:'OTHER'};x.refugePaymentDataFresh=true;x.refugeSyncTrafficAccess();
 assert.equal(rendering.at(-1).ownerTraffic,false);
});
class El{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.attributes={};this.listeners={};this.style={};}
 append(...n){this.children.push(...n)}
 replaceChildren(...n){this.children=[...n]}
 setAttribute(k,v){this.attributes[k]=v}
 addEventListener(k,v){this.listeners[k]=v}
 querySelector(s){if(s==='select')return this.select??=new El('select');return null}
}
test('render entry keeps normal guest unchanged, private tabs/links and no fabricated live status',()=>{
 const ctx={window:{RefugeI18n:{register(){},language:'es'}},document:{createElement:t=>new El(t)}};
 vm.createContext(ctx);vm.runInContext(fs.readFileSync('traffic.js','utf8'),ctx);
 const root=new El('root');
 const render=access=>{ctx.window.RefugeTraffic.render(root,'es',access);return root.children[0]};
 assert.equal(render(null).children.length,0);assert.equal(render({confirmed:true}).children.length,0);
 const owner=render({confirmed:true,ownerTraffic:true});assert.equal(owner.children.length,1);
 const [title,tabs,status,links,live,incidents]=owner.children[0].children;assert.equal(live.children[1].className,'traffic-andorra-map');
 assert.match(title.textContent,/privado/);assert.match(status.textContent,/no disponible/);
 assert.equal(tabs.children[0].attributes['aria-pressed'],'true');
 assert.deepEqual(links.children.map(x=>x.href),['https://www.mobilitat.ad/','https://www.mobilitat.ad/temps-recorregut','https://www.mobilitat.ad/totes-incidencies','https://t.me/MobilitatAndorra','https://whatsapp.com/channel/0029VakPMSR9Gv7XYi0uAP1P']);
 tabs.children[1].listeners.click();assert.equal(live.children[4].children.length,0);assert.equal(tabs.children[1].attributes['aria-pressed'],'true');
 assert.deepEqual(links.children.map(x=>x.href),['https://www.mobilitat.ad/totes-incidencies','https://www.mobilitat.ad/','https://www.mobilitat.ad/colors-neu','https://t.me/MobilitatAndorra','https://whatsapp.com/channel/0029VakPMSR9Gv7XYi0uAP1P']);
 assert.equal(render({confirmed:true,ownerTraffic:false}).children.length,0);
});


 test('fresh authorized snapshot shows each source summary and stale snapshot does not appear current',()=>{
 const ctx={window:{RefugeI18n:{register(){},language:'es'}},document:{createElement:t=>new El(t)}};vm.createContext(ctx);vm.runInContext(fs.readFileSync('traffic.js','utf8'),ctx);const root=new El('root');const s={v:1,source:'Mobilitat',capturedAt:new Date().toISOString(),fresh:true,trafficSummary:'Prueba tráfico',snowSummary:'Prueba nieve',incidents:[{title:"FASE GROGA CG2 - A partir del Port d'Envalira",category:'Color de la neu groc',lat:42.54001776083412,lng:1.719275976635255}],journeys:[['Frontera Hispano-Andorrana','Km 0',13],['Km 0','Frontera Hispano-Andorrana',14],['Km 0','Soldeu',21],['Soldeu','Km 0',22],['Frontera Franco-Andorrana','Km 0',39],['Km 0','Frontera Franco-Andorrana',40],['el Tarter','Km 0',18],['Km 0','el Tarter',19],['Encamp','Km 0',8]].map(([from,to,minutes])=>({from,to,minutes,updatedAt:'2026-12-24T02:08:00'}))};
 ctx.window.RefugeTraffic.render(root,'es',{ownerTraffic:true,snapshot:s});let [,tabs,status]=root.children[0].children[0].children;assert.match(status.textContent,/1 avisos de nieve o corte/);const rows=root.children[0].children[0].children[4].children[4].children.slice(2);assert.equal(rows.length,4);assert.deepEqual(rows.map(r=>r.children[0].textContent),['Frontera española → Incles','Incles → Frontera española','Frontera francesa → Incles','Incles → Frontera francesa']);assert.deepEqual(rows.map(r=>r.children[1].textContent),['≈ 33 min','≈ 35 min','Túnel: ≈ 20 min','Túnel: ≈ 20 min']);assert.equal(rows[2].children[2].textContent,'Puerto: ≈ 38 min');assert.equal(rows[3].children[2].textContent,'Puerto: ≈ 38 min');tabs.children[1].listeners.click();assert.match(status.textContent,/1 avisos de nieve o corte/);
 s.capturedAt=new Date(Date.now()-1000000).toISOString();ctx.window.RefugeTraffic.render(root,'es',{ownerTraffic:true,snapshot:s});[,tabs,status]=root.children[0].children[0].children;assert.match(status.textContent,/NO utilizar/);assert.doesNotMatch(status.textContent,/Prueba tráfico/);
 ctx.window.RefugeTraffic.render(root,'es',{ownerTraffic:false,snapshot:s});assert.equal(root.children[0].children.length,0);
 });

test('border estimates with missing, conflicting, stale, or inconsistent data fail closed',()=>{
 const ctx={window:{RefugeI18n:{register(){},language:'es'}},document:{createElement:t=>new El(t)}};vm.createContext(ctx);vm.runInContext(fs.readFileSync('traffic.js','utf8'),ctx);const root=new El('root');
 const t='2026-12-24T02:08:00';
 const s={v:1,source:'Mobilitat',capturedAt:new Date().toISOString(),fresh:true,trafficSummary:'6 incidencias publicadas como activas. 17 recorridos publicados; no son tiempos directos hasta Incles.',snowSummary:'Aviso activo',journeys:[{from:'Frontera Hispano-Andorrana',to:'Km 0',minutes:13,updatedAt:t},{from:'Km 0',to:'Soldeu',minutes:21,updatedAt:t},{from:'Frontera Franco-Andorrana',to:'Km 0',minutes:5,updatedAt:t},{from:'el Tarter',to:'Km 0',minutes:18,updatedAt:t}]};
 function values(){ctx.window.RefugeTraffic.render(root,'es',{ownerTraffic:true,snapshot:s});return root.children[0].children[0].children[4].children[4].children.slice(2).map(r=>r.children[1].textContent);}
 assert.deepEqual(values(),['≈ 33 min','Sin dato','Sin dato','Sin dato']);
 s.journeys[1].updatedAt='2026-12-24T02:45:00';assert.deepEqual(values(),Array(4).fill('Sin dato'));
 s.journeys[1].updatedAt=t;s.journeys.push({...s.journeys[0]});assert.deepEqual(values(),Array(4).fill('Sin dato'));
 s.journeys.pop();s.fresh=false;assert.deepEqual(values(),Array(4).fill('Sin dato'));
});

test('Only snow and closures produce blue/black road paths, projected from point to known end',()=>{
 const ctx={window:{RefugeI18n:{register(){},language:'es'}},document:{createElement:t=>new El(t)}};vm.createContext(ctx);
 const code=fs.readFileSync('traffic.js','utf8').replace('window.RefugeTraffic={render,snapshotKey};','window.RefugeTraffic={render,snapshotKey,ownerRoadShape,roadStatus,personalPoints,portCondition};');vm.runInContext(code,ctx);
 const R=ctx.window.RefugeTraffic;
 const a={title:"FASE GROGA CG2 - A partir del Port d'Envalira",category:'Color de la neu groc',lat:42.54001776083412,lng:1.719275976635255};
 const b={title:'FASE NEGRA CG4- Accés al Port de Cabús',category:'Color de la neu Negra',lat:42.5471860431847,lng:1.4526846539229155};
 const c={title:'Equipaments especials obligatoris a la RN320 - Coll de Pimorent',category:'Equipaments especials',lat:42.55946951823443,lng:1.8114566902978124};
 const work={title:'Obres d’Embelliment CG2',category:'Obres',lat:42.54001776083412,lng:1.719275976635255};
 const point=(p)=>(R.ownerRoadShape(p)||[]).at(-1)?.map(x=>+x.toFixed(5)).join(',');
 assert.equal(R.roadStatus(a),0);assert.equal(R.roadStatus(b),1);assert.equal(R.roadStatus(c),0);assert.equal(R.roadStatus(work),null);
 assert.equal(point(a),'42.54341,1.73566');assert.equal(point(b),'42.54636,1.41974');assert.equal(point(c),'42.53603,1.8234');
 assert.ok(R.ownerRoadShape(a).length>100);assert.ok(R.ownerRoadShape(b).length>100);assert.ok(R.ownerRoadShape(c).length>100);
 assert.equal(R.ownerRoadShape({...a,lat:42.58,lng:1.66}),null);assert.equal(R.ownerRoadShape({...a,title:'FASE GROGA CG2a - túnel'}),null);
 const s={v:1,source:'Mobilitat',capturedAt:new Date().toISOString(),fresh:true,trafficSummary:'x',snowSummary:'y',incidents:[a,b,c,work]};
 assert.equal(R.personalPoints(s).length,3);assert.equal(R.portCondition(s),'snow');s.incidents=[{...a,title:"FASE NEGRA CG2 - Port d'Envalira",category:'Color de la neu Negra'}];assert.equal(R.portCondition(s),'closed');s.incidents=[work];assert.equal(R.portCondition(s),'normal');
});

test('map draws only road polylines, black over blue, and clears on stale data',()=>{
 const shapes=[],markers=[];let cleared=0;const fakeMap={invalidateSize(){},fitBounds(){}};
 const layer={clearLayers(){cleared++;shapes.length=0;markers.length=0;},addTo(){return this}};
 const L={divIcon:o=>o,marker:(point,options)=>({addTo(){markers.push({point,options});return this},bindPopup(){return this}}),layerGroup:()=>layer,polyline:(points,options)=>({addTo(){shapes.push({points,options});return this},bindPopup(){return this}})};
 const ctx={L,window:{L,RefugeI18n:{register(){},language:'es'}},document:{createElement:t=>new El(t)}};vm.createContext(ctx);
 const code=fs.readFileSync('traffic.js','utf8').replace('window.RefugeTraffic={render,snapshotKey};','window.RefugeTraffic={render,snapshotKey,mountOwnerMarkers,setTestMap:x=>{map=x}};');vm.runInContext(code,ctx);
 const R=ctx.window.RefugeTraffic;R.setTestMap(fakeMap);
 const s={v:1,source:'Mobilitat',capturedAt:new Date().toISOString(),fresh:true,trafficSummary:'x',snowSummary:'y',incidents:[{title:'FASE NEGRA CG4- Accés al Port de Cabús',category:'Color de la neu Negra',lat:42.5471860431847,lng:1.4526846539229155},{title:"FASE GROGA CG2 - A partir del Port d'Envalira",category:'Color de la neu groc',lat:42.54001776083412,lng:1.719275976635255},{title:'Obres CG2',category:'Obres',lat:42.54001776083412,lng:1.719275976635255}]};
 R.mountOwnerMarkers(s);assert.deepEqual(shapes.map(x=>x.options.color),['#ffffff','#0564c8','#ffffff','#111111']);assert.ok(shapes.every(x=>x.points.length>100));assert.equal(markers.length,1);assert.deepEqual(markers[0].point,shapes[1].points[0]);assert.match(markers[0].options.icon.html,/<svg/);assert.match(markers[0].options.title,/FASE GROGA/);
 R.mountOwnerMarkers({...s,fresh:false});assert.equal(cleared,1);assert.equal(shapes.length,0);assert.equal(markers.length,0);
});
