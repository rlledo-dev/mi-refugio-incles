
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
 const ctx={window:{RefugeI18n:{register(){},language:'es'}},document:{createElement:t=>new El(t)}};vm.createContext(ctx);vm.runInContext(fs.readFileSync('traffic.js','utf8'),ctx);const root=new El('root');const s={v:1,source:'Mobilitat',capturedAt:new Date().toISOString(),fresh:true,trafficSummary:'Prueba tráfico',snowSummary:'Prueba nieve',incidents:[{title:'FASE GROGA CG2',category:'Color de la neu groc',lat:42.55,lng:1.55}],journeys:[{from:'Soldeu',to:'Km 0',minutes:22,updatedAt:'2026-12-24T02:08:00'}]};
 ctx.window.RefugeTraffic.render(root,'es',{ownerTraffic:true,snapshot:s});let [,tabs,status]=root.children[0].children[0].children;assert.match(status.textContent,/Prueba tráfico/);assert.match(root.children[0].children[0].children[4].children[4].children[2].children[1].textContent,/22 min/);tabs.children[1].listeners.click();assert.match(status.textContent,/Prueba nieve/);
 s.capturedAt=new Date(Date.now()-1000000).toISOString();ctx.window.RefugeTraffic.render(root,'es',{ownerTraffic:true,snapshot:s});[,tabs,status]=root.children[0].children[0].children;assert.match(status.textContent,/NO utilizar/);assert.doesNotMatch(status.textContent,/Prueba tráfico/);
 ctx.window.RefugeTraffic.render(root,'es',{ownerTraffic:false,snapshot:s});assert.equal(root.children[0].children.length,0);
 });
