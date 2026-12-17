(()=>{"use strict";
const copy={
  "es": {
    "tile": "Tráfico y carreteras",
    "sub": "Accesos, incidencias y cámaras",
    "heading": "Tráfico y estado de las carreteras",
    "language": "Idioma de esta tarjeta",
    "notice": "Consulta los tiempos y el estado actual en las fuentes oficiales. Los datos en directo aún no están disponibles en esta guía.",
    "journey": "Tiempo de desplazamiento",
    "esIn": "Frontera española → Apartamento",
    "esOut": "Apartamento → Frontera española",
    "frIn": "Frontera francesa → Apartamento",
    "frOut": "Apartamento → Frontera francesa",
    "pending": "Sin estimación validada",
    "ref": "Referencia por el túnel · no es un dato en directo",
    "access": "Acceso desde Francia",
    "tunnel": "Túnel de Envalira",
    "port": "Puerto de Envalira",
    "toll": "De pago",
    "free": "Gratuito",
    "reference": "Distancias y tiempos orientativos desde la frontera francesa hasta el apartamento.",
    "incidents": "Incidencias y restricciones",
    "incText": "Consulta retenciones, cortes, obras y equipamientos especiales antes de salir.",
    "incLink": "Consultar incidencias oficiales",
    "cams": "Cámaras de tráfico",
    "camText": "Consulta Incles, El Tarter, Soldeu y las cámaras de acceso por ambas fronteras.",
    "camLink": "Ver cámaras oficiales",
    "forecast": "Previsiones de tráfico",
    "source": "Fuente: Mobilitat · Govern d’Andorra",
    "live": "Abrir mapa de tráfico en directo",
    "incles": "Cámara de Incles · carretera del apartamento",
    "inclesLink": "Ver imagen oficial de la carretera"
  },
  "en": {
    "tile": "Traffic and roads",
    "sub": "Access, incidents and cameras",
    "heading": "Traffic and road conditions",
    "language": "Language for this card",
    "notice": "Check journey times and current conditions on the official sources. Live data is not yet available in this guide.",
    "journey": "Journey times",
    "esIn": "Spanish border → Apartment",
    "esOut": "Apartment → Spanish border",
    "frIn": "French border → Apartment",
    "frOut": "Apartment → French border",
    "pending": "No validated estimate",
    "ref": "Tunnel reference · not live data",
    "access": "Arriving from France",
    "tunnel": "Envalira tunnel",
    "port": "Envalira mountain pass",
    "toll": "Toll road",
    "free": "Free",
    "reference": "Indicative distances and times from the French border to the apartment.",
    "incidents": "Incidents and restrictions",
    "incText": "Check congestion, closures, roadworks and winter equipment requirements before leaving.",
    "incLink": "Check official incidents",
    "cams": "Traffic cameras",
    "camText": "Check Incles, El Tarter, Soldeu and the access roads from both borders.",
    "camLink": "View official cameras",
    "forecast": "Traffic forecasts",
    "source": "Source: Mobilitat · Government of Andorra",
    "live": "Open live traffic map",
    "incles": "Incles camera · road near the apartment",
    "inclesLink": "View official road image"
  },
  "fr": {
    "tile": "Trafic et routes",
    "sub": "Accès, incidents et caméras",
    "heading": "Trafic et état des routes",
    "language": "Langue de cette fiche",
    "notice": "Consultez les temps de trajet et les conditions actuelles sur les sources officielles. Les données en direct ne sont pas encore disponibles dans ce guide.",
    "journey": "Temps de trajet",
    "esIn": "Frontière espagnole → Appartement",
    "esOut": "Appartement → Frontière espagnole",
    "frIn": "Frontière française → Appartement",
    "frOut": "Appartement → Frontière française",
    "pending": "Aucune estimation validée",
    "ref": "Référence par le tunnel · pas en direct",
    "access": "Accès depuis la France",
    "tunnel": "Tunnel d’Envalira",
    "port": "Col d’Envalira",
    "toll": "Payant",
    "free": "Gratuit",
    "reference": "Distances et durées indicatives de la frontière française à l’appartement.",
    "incidents": "Incidents et restrictions",
    "incText": "Consultez les bouchons, fermetures, travaux et équipements hivernaux obligatoires avant de partir.",
    "incLink": "Consulter les incidents officiels",
    "cams": "Caméras de circulation",
    "camText": "Consultez Incles, El Tarter, Soldeu et les accès des deux frontières.",
    "camLink": "Voir les caméras officielles",
    "forecast": "Prévisions de trafic",
    "source": "Source : Mobilitat · Gouvernement d’Andorre",
    "live": "Ouvrir la carte du trafic en direct",
    "incles": "Caméra d’Incles · route près de l’appartement",
    "inclesLink": "Voir l’image officielle de la route"
  },
  "ca": {
    "tile": "Trànsit i carreteres",
    "sub": "Accessos, incidències i càmeres",
    "heading": "Trànsit i estat de les carreteres",
    "language": "Idioma d’aquesta fitxa",
    "notice": "Consulta els temps de trajecte i l’estat actual a les fonts oficials. Les dades en directe encara no estan disponibles en aquesta guia.",
    "journey": "Temps de desplaçament",
    "esIn": "Frontera espanyola → Apartament",
    "esOut": "Apartament → Frontera espanyola",
    "frIn": "Frontera francesa → Apartament",
    "frOut": "Apartament → Frontera francesa",
    "pending": "Sense estimació validada",
    "ref": "Referència pel túnel · no és una dada en directe",
    "access": "Accés des de França",
    "tunnel": "Túnel d’Envalira",
    "port": "Port d’Envalira",
    "toll": "De pagament",
    "free": "Gratuït",
    "reference": "Distàncies i temps orientatius des de la frontera francesa fins a l’apartament.",
    "incidents": "Incidències i restriccions",
    "incText": "Consulta retencions, talls, obres i equipaments especials abans de sortir.",
    "incLink": "Consultar incidències oficials",
    "cams": "Càmeres de trànsit",
    "camText": "Consulta Incles, El Tarter, Soldeu i les càmeres d’accés per les dues fronteres.",
    "camLink": "Veure càmeres oficials",
    "forecast": "Previsions de trànsit",
    "source": "Font: Mobilitat · Govern d’Andorra",
    "live": "Obrir el mapa de trànsit en directe",
    "incles": "Càmera d’Incles · carretera de l’apartament",
    "inclesLink": "Veure la imatge oficial de la carretera"
  }
};
for(const [lang,t] of Object.entries(copy))window.RefugeI18n.register(lang,{'tile.10':t.tile,'sub.10':t.sub});
const base='https://www.mobilitat.ad/';
function render(root,lang=window.RefugeI18n.language){
  const t=copy[lang]||copy.es; lang=copy[lang]?lang:'es';
  const el=document.createElement('section');el.className='refuge-traffic';el.lang=lang;el.setAttribute('data-i18n-fixed','');
  const link=(path,label)=>'<a class="link traffic-link" href="'+base+path+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
  const row=(label,value,note)=>'<div class="traffic-route"><div><strong>'+label+'</strong><small>'+note+'</small></div><b>'+value+'</b></div>';
  const routeOption=(title,distance,time,cost)=>'<div class="traffic-option"><strong>'+title+'</strong><b>'+time+' min</b><span>'+distance+' km · '+cost+'</span></div>';
  el.innerHTML='<header class="traffic-header"><h2>🚗 '+t.heading+'</h2><label><span class="traffic-sr">'+t.language+'</span><select class="traffic-language" aria-label="'+t.language+'"><option value="es">ES</option><option value="en">EN</option><option value="fr">FR</option><option value="ca">CA</option></select></label></header>'
   +'<p class="traffic-notice">'+t.notice+'</p><div class="card traffic-card"><h3>'+t.incles+'</h3><a class="link traffic-link" href="https://imgs.mobilitat.ad/prod/Incles.gif" target="_blank" rel="noopener noreferrer">'+t.inclesLink+' ↗</a>'+link('',t.live)+'</div><div class="card traffic-card"><h3>'+t.journey+'</h3>'
   +row('🇪🇸 '+t.esIn,'—',t.pending)+row('🇪🇸 '+t.esOut,'—',t.pending)+row('🇫🇷 '+t.frIn,'19 min',t.ref)+row('🇫🇷 '+t.frOut,'—',t.pending)+link('temps-recorregut',t.journey+' · Mobilitat')+'</div>'
   +'<div class="card traffic-card"><h3>'+t.access+'</h3><div class="traffic-options">'+routeOption(t.tunnel,lang==='en'?'13.6':'13,6',19,t.toll)+routeOption(t.port,lang==='en'?'20.8':'20,8',34,t.free)+'</div><p class="traffic-note">'+t.reference+'</p></div>'
   +'<div class="card traffic-card"><h3>'+t.incidents+'</h3><p>'+t.incText+'</p>'+link('totes-incidencies',t.incLink)+'</div>'
   +'<div class="card traffic-card"><h3>'+t.cams+'</h3><p>'+t.camText+'</p>'+link('totes-les-cameres',t.camLink)+'</div>'
   +'<div class="card traffic-card">'+link('previsions',t.forecast)+'</div><p class="traffic-note">'+t.source+'</p>';
  root.replaceChildren(el);const select=el.querySelector('select');select.value=lang;select.addEventListener('change',()=>{render(root,select.value);root.querySelector('select').focus()});
}
window.RefugeTraffic={render};
})();
