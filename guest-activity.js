/* Seguimiento voluntario de uso. No se envían datos sin consentimiento. */
(()=>{'use strict';
const KEY='refuge.activity.consent.v2';
const API=typeof REFUGE_RESERVATION_API==='string'?REFUGE_RESERVATION_API:'';
const allowed=new Set(['inicio','llegada','wifi','grandvalira','pistas','meteo','camaras','apartamento','salida','otros']);
let session='';
try{session=sessionStorage.getItem('refuge.activity.session')||'';if(!/^[a-f0-9-]{16,64}$/.test(session)){session=crypto.randomUUID();sessionStorage.setItem('refuge.activity.session',session)}}catch(_){session=crypto.randomUUID()}
function token(){try{return typeof refugeToken==='function'?refugeToken():''}catch(_){return ''}}
function consentKey(){const t=token();return /^[a-f0-9]{64}$/.test(t)?KEY+'.'+t.slice(-16):''}
function consent(){try{return !!consentKey()&&localStorage.getItem(consentKey())==='yes'}catch(_){return false}}
function record(section){
 if(!consent()||!allowed.has(section)||!/^[a-f0-9]{64}$/.test(token())||!API)return;
 const payload={action:'guestActivity',token:token(),consent:true,session,section};
 fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),mode:'no-cors',keepalive:true}).catch(()=>{});
}
function sectionFrom(text){
 const s=String(text||'').toLowerCase();
 if(/c[aá]mara|webcam/.test(s))return 'camaras';
 if(/meteo|tiempo|weather|previsi[oó]n/.test(s))return 'meteo';
 if(/pistas|remontes|slopes/.test(s))return 'pistas';
 if(/wifi|wi-fi/.test(s))return 'wifi';
 if(/llegada|check.in|arrival/.test(s))return 'llegada';
 if(/grandvalira|forfait|esqu[ií]|ski/.test(s))return 'grandvalira';
 if(/salida|departure|checkout/.test(s))return 'salida';
 if(/apartamento|estancia|refugio/.test(s))return 'apartamento';
 return 'otros';
}
function setup(){
 if(!/^[a-f0-9]{64}$/.test(token()))return;
 const notice=document.createElement('details');
 notice.id='refuge-activity-privacy';
 notice.style.cssText='max-width:760px;margin:12px auto;padding:10px 14px;border:1px solid #aaa;border-radius:10px;font-size:13px;background:#fff;color:#222';
 const summary=document.createElement('summary');summary.textContent='Privacidad · Estadísticas de uso opcionales';notice.append(summary);
 const label=document.createElement('label');label.style.cssText='display:flex;gap:8px;align-items:flex-start;margin:12px 0';
 const input=document.createElement('input');input.type='checkbox';input.checked=consent();input.setAttribute('aria-label','Permitir estadísticas de uso');
 const span=document.createElement('span');span.textContent='Permito registrar la fecha de visita y los apartados consultados, asociados a mi reserva, para mejorar la información del alojamiento. Sin publicidad ni seguimiento externo. Puedo desactivarlo aquí en cualquier momento.';label.append(input,span);notice.append(label);
 input.addEventListener('change',()=>{try{if(consentKey()){if(input.checked)localStorage.setItem(consentKey(),'yes');else localStorage.removeItem(consentKey())}}catch(_){}if(input.checked)record('inicio')});
 const footer=document.querySelector('footer')||document.body;footer.append(notice);
 if(consent())record('inicio');
 document.addEventListener('click',e=>{
   const target=e.target instanceof Element?e.target.closest('a,button,[role="button"],.tile,.card'):null;
   if(!target||target.closest('#refuge-activity-privacy'))return;
   const label=[target.getAttribute('aria-label'),target.getAttribute('title'),target.textContent].filter(Boolean).join(' ').slice(0,200);
   const section=sectionFrom(label);
   if(section!=='otros')record(section);
 },{passive:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
