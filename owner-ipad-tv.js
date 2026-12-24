(function () {
'use strict';
const API='https://script.google.com/macros/s/AKfycbwalftYKjNCmk-MouME75qmmruWPQQ42xOrxfWVbvbL19Wcy-2NYtDYSUgfCTwtZqaM/exec';
const byId=id=>document.getElementById(id);
const fmtDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'')?s.split('-').reverse().join('/'):'—';
const fmtTime=t=>/^\d{2}:\d{2}$/.test(t||'')?t:'—';
const keyPattern=/^[a-f0-9]{64}$/;
let secret='',generation=0,refreshTimer,expiryTimer,controller;
const params=new URLSearchParams(location.hash.slice(1));
const bootstrapKey=params.get('ownerToken')||'';
if(location.hash)history.replaceState(null,'',location.pathname+location.search);
function clearRender(){
  ['reservationName','reservationDates','reservationPeople','traffic','snow','trafficTime','snowTime','incidentNote'].forEach(id=>byId(id).textContent='');
  byId('incidentList').replaceChildren();byId('ownerWazeMap').replaceChildren();byId('dashboard').hidden=true;
}
function stop(){generation++;clearTimeout(refreshTimer);clearTimeout(expiryTimer);controller?.abort();clearRender();}
function lock(message=''){
  stop();secret='';byId('key').value='';byId('lock').hidden=false;byId('refresh').hidden=true;byId('logout').hidden=true;byId('status').textContent=message;
}
function render(data){
 const g=data.guest;
 byId('reservationName').textContent=g?('Bienvenido, '+(g.firstName||'huésped')):data.reservationState==='conflict'?'Conflicto de reservas':'Sin reserva activa';
 byId('reservationDates').textContent=g?fmtDate(g.checkin)+' · '+fmtTime(g.checkinTime)+'  →  '+fmtDate(g.checkout)+' · '+fmtTime(g.checkoutTime):'';
 byId('reservationPeople').textContent=g?g.people+' huésped'+(g.people===1?'':'es'):'';
 const s=data.ownerTraffic,age=s?Date.now()-Date.parse(s.capturedAt):Infinity,safe=s?.source==='Mobilitat'&&s.v===1&&Number.isFinite(age)&&age>=-30000&&s.fresh===true&&age<=900000;
 const stamp=s&&Number.isFinite(Date.parse(s.capturedAt))?new Intl.DateTimeFormat('es-ES',{dateStyle:'short',timeStyle:'short',timeZone:'Europe/Andorra'}).format(new Date(s.capturedAt)):null;
 const unavailable='Sin dato directo disponible';
 byId('traffic').textContent=safe&&s.trafficSummary?s.trafficSummary:'Tiempos oficiales no disponibles';
 byId('snow').textContent=safe&&s.snowSummary?s.snowSummary:unavailable;
 const timing=stamp?(safe?'Última captura: ':'Captura antigua, no en directo: ')+stamp:'Consulta Mobilitat para el estado actual.';
 byId('trafficTime').textContent=stamp?timing:'Consulta el mapa Waze más abajo y Mobilitat para los tiempos oficiales.';byId('snowTime').textContent=timing;
 const list=byId('incidentList');list.replaceChildren();
 const incidents=safe&&Array.isArray(s.incidents)?s.incidents:[];
 for(const p of incidents.slice(0,60)){if(typeof p.title==='string'&&typeof p.category==='string'){const li=document.createElement('li');li.textContent=p.category+' · '+p.title;list.append(li)}}
 byId('incidentNote').textContent=!safe?'No hay captura reciente validada. Consulta la fuente oficial.':incidents.length?'Fuente: Mobilitat · captura disponible.':'Sin incidencias en esta captura; no garantiza ausencia de restricciones.';
 const map=byId('ownerWazeMap');if(!map.firstChild){const frame=document.createElement('iframe');frame.title='Mapa Waze en directo · retenciones y cortes';frame.referrerPolicy='no-referrer';frame.setAttribute('allow','geolocation none');frame.src='https://embed.waze.com/es/iframe?zoom=11&lat=42.545&lon=1.575';frame.style.width='100%';frame.style.height='clamp(340px,55vh,550px)';frame.style.border='0';frame.style.borderRadius='12px';map.append(frame);}
 byId('dashboard').hidden=false;byId('lock').hidden=true;byId('refresh').hidden=false;byId('logout').hidden=false;
 byId('status').textContent='Última consulta: '+new Date().toLocaleTimeString('es-ES',{timeZone:'Europe/Andorra'})+' · Actualización automática cada 30 segundos.';
}
function validResponse(d){
 if(!d||d.ok!==true||d.mode!=='owner-tv'||!Number.isFinite(d.expiresAt)||!Number.isFinite(d.serverNow))return false;
 if(d.guest==null)return ['vacant','conflict'].includes(d.reservationState);
 const g=d.guest;
 return d.reservationState==='occupied'&&typeof g.firstName==='string'&&g.firstName.length<=80&&/^\d{4}-\d{2}-\d{2}$/.test(g.checkin)&&/^\d{4}-\d{2}-\d{2}$/.test(g.checkout)&&Number.isInteger(g.people)&&g.people>=1&&g.people<=20;
}
async function load(){
 if(!secret||document.hidden)return;
 const gen=++generation;clearTimeout(refreshTimer);controller?.abort();controller=new AbortController();const started=Date.now(),timeout=setTimeout(()=>controller.abort(),10000);
 try{
  const response=await fetch(API,{method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({mode:'owner-tv',token:secret}),signal:controller.signal});
  if(!response.ok)throw Error('offline');const d=await response.json();
  if(gen!==generation||document.hidden)return;
  if(!validResponse(d)){lock('No se pudo autorizar este dispositivo.');return;}
  const remaining=Math.min(45000,d.expiresAt-d.serverNow)-(Date.now()-started);
  if(remaining<=0){clearRender();return;}
  clearTimeout(expiryTimer);render(d);
  expiryTimer=setTimeout(()=>{clearRender();byId('status').textContent='Sesión pendiente de actualización.'},remaining);
 }catch(_){if(gen!==generation)return;clearRender();byId('status').textContent='Sin conexión con la reserva. Se reintentará automáticamente.';}
 finally{clearTimeout(timeout);if(gen===generation&&!document.hidden&&secret)refreshTimer=setTimeout(load,30000);}
}
function start(value){if(!keyPattern.test(value)){lock('Clave no válida.');return;}secret=value;byId('key').value='';byId('status').textContent='Verificando acceso…';load();}
byId('login').addEventListener('submit',e=>{e.preventDefault();start(byId('key').value.trim())});
byId('refresh').addEventListener('click',load);byId('logout').addEventListener('click',()=>lock('Acceso bloqueado.'));
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else if(secret)load()});
window.addEventListener('pagehide',()=>lock());
if(keyPattern.test(bootstrapKey))start(bootstrapKey);
})();
