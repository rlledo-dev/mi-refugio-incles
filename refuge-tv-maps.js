/* Mi Refugio: un visor y un mando para los mapas de TV. */
(function(){
'use strict';
if(new URLSearchParams(location.search).get('modo')!=='tv')return;
const strings={
es:['Entrar al mapa','Volver al apartado','Flechas: mover · OK: zoom · Atrás: volver','Acercar','Alejar','Mover mapa','Vista de mapa','Cargando mapa…','No se pudo cargar el mapa. Vuelve al apartado e inténtalo otra vez.'],
en:['Open map','Back to section','Arrows: pan · OK: zoom · Back: return','Zoom in','Zoom out','Pan map','Map view','Loading map…','Map unavailable. Go back and try again.'],
ca:['Entrar al mapa','Tornar a la secció','Fletxes: moure · OK: zoom · Enrere: tornar','Apropar','Allunyar','Moure mapa','Vista del mapa','Carregant el mapa…','No s’ha pogut carregar el mapa. Torna i prova-ho de nou.'],
fr:['Ouvrir la carte','Retour à la rubrique','Flèches : déplacer · OK : zoom · Retour : quitter','Agrandir','Réduire','Déplacer la carte','Vue de la carte','Chargement de la carte…','Carte indisponible. Revenez en arrière et réessayez.']
};
const labels=()=>strings[document.documentElement.lang]||strings.es;
const css=document.createElement('style');css.textContent=
'.tv-map-launcher{display:flex;align-items:center;gap:14px;width:100%;margin:12px 0;padding:16px 20px;min-height:62px;border:1px solid #ace0ed99;border-radius:16px;background:#16384a;color:#fff;text-align:left;font:inherit;font-weight:700;font-size:20px;cursor:pointer}.tv-map-preview{position:relative;display:grid;grid-template-columns:1fr;padding:0;overflow:hidden}.tv-map-preview img{display:block;width:100%;height:clamp(170px,34vh,330px);object-fit:cover}.tv-map-preview-label{position:absolute;left:0;right:0;bottom:0;padding:16px 21px;background:linear-gradient(transparent,#071a29 65%);color:white}.tv-map-actions[data-mode=move] button{opacity:.9}.tv-map-actions[data-mode=move] button:last-child{outline:2px solid #6bd8fb}.tv-map-launcher:focus-visible,.tv-map-actions button:focus-visible{outline:3px solid #72dcff;outline-offset:3px}.tv-map-parked{display:none!important}.tv-map-screen{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482000;background:#112732;color:white;outline:none}.tv-map-surface{position:absolute;inset:0}.tv-map-surface>div,.tv-map-surface>iframe{width:100%!important;height:100%!important;max-height:none!important;margin:0!important;border:0!important;display:block!important}.tv-map-surface iframe{pointer-events:none}.tv-map-hud{position:absolute;top:18px;left:20px;z-index:1200;display:grid;gap:7px;max-width:90vw}.tv-map-hint,.tv-map-status{padding:10px 14px;border:1px solid #b7ecff77;border-radius:12px;background:#10293af2;color:#fff;font-size:16px}.tv-map-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.tv-map-actions[hidden],.tv-map-status[hidden]{display:none!important}.tv-map-actions button{background:#163d50;color:white;border:1px solid #c5eeff88;padding:11px 15px;border-radius:11px;font-size:17px;font-weight:650}body.tv-map-open{overflow:hidden}.tv-map-screen[data-kind=buses] .tv-map-actions[data-mode=choose] button:focus{outline:3px solid #6bd8fb;outline-offset:3px;background:#d6f5ff;color:#092636}';
document.head.append(css);
let session=null;
const el=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls||''});
const btn=(name,label,run)=>{const b=el('button');b.type='button';b.textContent=name;b.setAttribute('aria-label',label||name);b.addEventListener('click',run);return b};
function close(restore=true){if(!session)return;const s=session;session=null;s.dispose();s.overlay.remove();document.body.classList.remove('tv-map-open');if(restore&&s.launcher.isConnected)s.launcher.focus({preventScroll:true});}
function open(launcher,connect,backLabel){
close(false);
const t=labels(),overlay=el('div','tv-map-screen'),surface=el('div','tv-map-surface'),hud=el('div','tv-map-hud'),hint=el('div','tv-map-hint'),menu=el('div','tv-map-actions'),status=el('div','tv-map-status');
if(backLabel)overlay.dataset.kind='buses';
overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',t[6]);overlay.tabIndex=-1;
hint.textContent=t[2];status.hidden=true;status.setAttribute('role','status');
const controls=[
btn(backLabel||t[1],backLabel||t[1],()=>close()),
btn('−',t[4],()=>s.act('zoom',-1)),
btn('+',t[3],()=>s.act('zoom',1)),
btn(t[5],t[5],()=>setMenu(false))];
controls.forEach(b=>menu.append(b));menu.dataset.mode='move';
hud.append(hint,menu,status);overlay.append(surface,hud);document.body.append(overlay);document.body.classList.add('tv-map-open');
const s={overlay,launcher,act:()=>{},dispose:()=>{},menu:false};session=s;
function setMenu(want){s.menu=want;menu.dataset.mode=want?'choose':'move';if(want)controls[1].focus({preventScroll:true});else overlay.focus({preventScroll:true});}
const indicate=(mode)=>{status.hidden=!mode;status.textContent=mode==='loading'?t[7]:t[8];};
setMenu(false);
try{const adapter=connect(surface,indicate);s.act=adapter.act;s.dispose=adapter.dispose;}catch(_){indicate('error');}
}
window.addEventListener('keydown',e=>{
const s=session;if(!s)return;
const key=e.key||(e.keyCode===4?'GoBack':'');
const k=e.keyCode;
const back=['Escape','Backspace','BrowserBack','GoBack'].includes(key)||[4,166,461,10009].includes(k);
const arrow={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[key]||({21:[-1,0],22:[1,0],19:[0,-1],20:[0,1]})[k];
const enter=['Enter',' ','Select','Accept','OK'].includes(key)||[13,23,66].includes(k);
if(!back&&!arrow&&!enter&&key!=='Tab')return;e.preventDefault();e.stopImmediatePropagation();
if(back){close();return;}
const menu=s.overlay.querySelector('.tv-map-actions'),bs=Array.from(menu.querySelectorAll('button'));
if(enter){if(s.menu){(bs.includes(document.activeElement)?document.activeElement:bs[1]).click();}
else {s.menu=true;menu.dataset.mode='choose';bs[1].focus({preventScroll:true});}return;}
if(s.menu){const at=Math.max(0,bs.indexOf(document.activeElement));const delta=key==='Tab'?(e.shiftKey?-1:1):(arrow[0]||arrow[1]);bs[Math.max(0,Math.min(bs.length-1,at+delta))].focus({preventScroll:true});}
else if(arrow)s.act('pan',arrow);
},true);
function addLauncher(host,connect,preview,backLabel){
if(!host||!host.isConnected||host.dataset.tvMapWired)return;
host.dataset.tvMapWired='1';const t=labels(),launcher=btn('🗺  '+t[0],t[0],()=>open(launcher,connect,backLabel));
launcher.className='tv-map-launcher';
if(preview){launcher.classList.add('tv-map-preview');const thumb=el('img');thumb.src=preview;thumb.alt='';thumb.decoding='async';const label=el('span','tv-map-preview-label');label.textContent='🗺  '+t[0];launcher.replaceChildren(thumb,label);}
host.before(launcher);host.classList.add('tv-map-parked');
}
function leaflet(host,map){if(!map)return;addLauncher(host,(surface,indicate)=>{
const anchor=document.createComment('tv-map-anchor');host.before(anchor);surface.append(host);host.classList.remove('tv-map-parked');
const keyboard=map.keyboard&&map.keyboard.enabled(); if(keyboard)map.keyboard.disable();
const wasZoom=!!(map.zoomControl&&map.zoomControl.getContainer());if(wasZoom)map.removeControl(map.zoomControl);
const redraw=()=>{if(host.isConnected&&surface.contains(host)){map.invalidateSize({animate:false,pan:false});if(map._refugeTvPendingBounds){const q=map._refugeTvPendingBounds;map._refugeTvPendingBounds=null;map.fitBounds(q[0],q[1]);}}};
requestAnimationFrame(redraw);
return {act:(action,arg)=>{if(action==='pan')map.panBy([arg[0]*80,arg[1]*80],{animate:false});if(action==='zoom')map.setZoom(map.getZoom()+arg,{animate:false});},dispose:()=>{
host.classList.add('tv-map-parked');if(anchor.isConnected){anchor.replaceWith(host);if(keyboard)map.keyboard.enable();if(wasZoom)map.addControl(map.zoomControl);}
}};
});}
function buses(host){addLauncher(host,(surface,indicate)=>{
const f=el('iframe');f.title='Mi Refugio · Buses';f.tabIndex=-1;f.setAttribute('referrerpolicy','same-origin');
let ready=false;
const send=(command,value)=>{if(f.contentWindow)f.contentWindow.postMessage({type:'refuge-tv-bus',command,value},location.origin);};
const receive=e=>{if(e.origin===location.origin&&e.source===f.contentWindow&&e.data&&e.data.type==='refuge-tv-bus-ready'){ready=true;indicate();send('resize');}};
window.addEventListener('message',receive);indicate('loading');const timeout=setTimeout(()=>{if(!ready)indicate('error');},13000);
f.addEventListener('load',()=>send('hello'));f.src='./mapa-buses.html?v=11&tv=1';surface.append(f);
return {act:(a,x)=>{if(ready)send(a,x);},dispose:()=>{clearTimeout(timeout);window.removeEventListener('message',receive);f.remove();}};
},'./mapa-buses-preview.svg?v=1',({es:'Volver',en:'Back',ca:'Tornar',fr:'Retour'})[document.documentElement.lang]||'Volver');}
window.RefugeTvMaps={leaflet,buses,close,fit(map,points,opts){if(map.getContainer().classList.contains('tv-map-parked'))map._refugeTvPendingBounds=[points,opts];else map.fitBounds(points,opts);}};
})();
