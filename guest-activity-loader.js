/* Cargador independiente: las estadísticas jamás bloquean la guía. */
(()=>{'use strict';
 function load(){
  try{
   if(!document.body||!document.createElement)return;
   const script=document.createElement('script');
   script.src='./guest-activity.js';
   script.async=true;
   script.onerror=()=>{script.remove()};
   document.body.appendChild(script);
  }catch(_){/* La guía debe seguir operativa. */}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load,{once:true});else load();
})();
