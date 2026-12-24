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
    "inclesLink": "Ver imagen oficial de la carretera",
    "mapHeading": "Mapa de tráfico",
    "mapText": "Consulta la densidad de circulación, las incidencias y las restricciones en el mapa oficial.",
    "routeText": "Mobilitat publica trayectos con el Km 0, no tiempos directos hasta Incles. No disponemos de retrasos ni tiempos habituales validados.",
    "forecastText": "Consulta los días y las franjas horarias de mayor afluencia prevista."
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
    "inclesLink": "View official road image",
    "mapHeading": "Traffic map",
    "mapText": "Check congestion, incidents and restrictions on the official map.",
    "routeText": "Mobilitat publishes journeys to and from Km 0, not direct journey times to Incles. No validated usual times or delays are available.",
    "forecastText": "Check the dates and time windows with the highest expected traffic."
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
    "inclesLink": "Voir l’image officielle de la route",
    "mapHeading": "Carte du trafic",
    "mapText": "Consultez la densité du trafic, les incidents et les restrictions sur la carte officielle.",
    "routeText": "Mobilitat publie des trajets depuis et vers le Km 0, pas de temps directs jusqu’à Incles. Les durées habituelles et les retards ne sont pas validés.",
    "forecastText": "Consultez les dates et les créneaux de plus forte affluence prévue."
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
    "inclesLink": "Veure la imatge oficial de la carretera",
    "mapHeading": "Mapa trànsit",
    "mapText": "Consulta la densitat del trànsit, les incidències i les restriccions al mapa oficial.",
    "routeText": "Mobilitat publica trajectes des del Km 0 i fins al Km 0, no temps directes fins a Incles. No disposem de temps habituals ni retards validats.",
    "forecastText": "Consulta els dies i les franges horàries de màxima afluència prevista."
  }
};
for(const [lang,t] of Object.entries(copy))window.RefugeI18n.register(lang,{'tile.10':t.tile,'sub.10':t.sub});
const ui={
 es:['Vista general de Andorra','Mapa base · sin capa de tráfico o nieve en directo','Cámara no disponible dentro de la guía','Trayectos oficiales','Consultar en Mobilitat','Frontera española','Frontera francesa','Sin dato en directo','Mapa no disponible; consulta el enlace oficial.'],
 en:['Andorra overview','Base map · no live traffic or snow layer','Camera unavailable inside the guide','Official journeys','Check Mobilitat','Spanish border','French border','No live data','Map unavailable; use the official link.'],
 fr:['Vue d’ensemble de l’Andorre','Fond de carte · sans couche de trafic ni de neige en direct','Caméra indisponible dans le guide','Trajets officiels','Consulter Mobilitat','Frontière espagnole','Frontière française','Pas de données en direct','Carte indisponible ; utilisez le lien officiel.'],
 ca:['Vista general d’Andorra','Mapa base · sense capa de trànsit o neu en directe','Càmera no disponible dins de la guia','Trajectes oficials','Consulta Mobilitat','Frontera espanyola','Frontera francesa','Sense dades en directe','Mapa no disponible; consulta l’enllaç oficial.']
};
const simulatedCamera={es:'Imagen simulada · No es en directo',en:'Simulated image · Not live',fr:'Image simulée · Pas en direct',ca:'Imatge simulada · No és en directe'};
let map=null,observer=null,ownerLayer=null;
function dispose(){
 if(observer){observer.disconnect();observer=null}
 if(map){map.remove();map=null}ownerLayer=null;
}
function mountMap(el,u){
 const target=el.querySelector('.traffic-andorra-map');
 if(!target||!window.L){if(target) target.textContent=u[8];return;}
 try{
  map=L.map(target,{scrollWheelZoom:false}).setView([42.548,1.58],10);
  const layer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',maxZoom:19,referrerPolicy:'strict-origin-when-cross-origin'});
  layer.addTo(map);
  L.circleMarker([42.58060437357728,1.6607585617258758],{radius:8,color:'#fff',weight:2,fillColor:'#145c75',fillOpacity:1}).addTo(map).bindPopup('Mi Refugio en Incles');
  const current=map;
  observer=new MutationObserver(()=>{if(!target.isConnected&&map===current)dispose();});
  observer.observe(el.parentElement,{childList:true});
  if(window.requestAnimationFrame)requestAnimationFrame(()=>{if(map===current)current.invalidateSize()});
 }catch(_){dispose();target.textContent=u[8];}
}
const officialButtons={
es:['Mapa de tráfico en directo','Consultar incidencias','Cámaras oficiales','Previsiones de tráfico','Orientativo · no es un dato en directo'],
en:['Live traffic map','Check incidents','Official cameras','Traffic forecasts','Approximate · not live data'],
fr:['Carte du trafic en direct','Consulter les incidents','Caméras officielles','Prévisions de trafic','Indicatif · pas en direct'],
ca:['Mapa de trànsit en directe','Consulta les incidències','Càmeres oficials','Previsions de trànsit','Orientatiu · no és una dada en directe']};
const officialPaths=['','totes-incidencies','totes-les-cameres','previsions'];
const base='https://www.mobilitat.ad/';
const pilotCopy={
 es:['Vista de prueba privada','Imagen oficial de la cámara · Mobilitat','Vista de prueba · Los tiempos mostrados siguen siendo orientativos.'],
 en:['Private preview','Official camera image · Mobilitat','Private preview · Journey times remain approximate.'],
 fr:['Aperçu privé','Image officielle de la caméra · Mobilitat','Aperçu privé · Les temps affichés restent indicatifs.'],
 ca:['Vista de prova privada','Imatge oficial de la càmera · Mobilitat','Vista de prova · Els temps mostrats continuen sent orientatius.']};
const travelFlag=(country)=>'<svg aria-hidden="true" focusable="false" width="22" height="15" viewBox="0 0 30 20" style="vertical-align:-2px;border-radius:2px;margin-inline-end:5px">'+(country==='es'?'<path fill="#AA151B" d="M0 0h30v20H0z"/><path fill="#F1BF00" d="M0 5h30v10H0z"/>':'<path fill="#0055A4" d="M0 0h10v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/><path fill="#EF4135" d="M20 0h10v20H20z"/>')+'</svg>';
const snapshotCopy={
 es:['Captura de Mobilitat','no es en directo','Incidencias en el mapa','Frontera española → Soldeu','Orientativo · dato de Mobilitat hasta Soldeu, no hasta el apartamento','Datos del trayecto'],
 en:['Mobilitat snapshot','not live','Incidents on the map','Spanish border → Soldeu','Approximate · Mobilitat data to Soldeu, not to the apartment','Journey data'],
 fr:['Relevé de Mobilitat','pas en direct','Incidents sur la carte','Frontière espagnole → Soldeu','Indicatif · donnée Mobilitat jusqu’à Soldeu, pas jusqu’au logement','Données du trajet'],
 ca:['Captura de Mobilitat','no és en directe','Incidències al mapa','Frontera espanyola → Soldeu','Orientatiu · dada de Mobilitat fins a Soldeu, no fins a l’apartament','Dades del trajecte']};
const chainLabels={es:'Cadenas obligatorias',en:'Snow chains required',fr:'Chaînes obligatoires',ca:'Cadenes obligatòries'};
function requiresChains(point){
 const text=(point.category+' '+point.title).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ');
 if(/\b(?:no|not|non|pas|sense|sin|without|opcionals?|optional|recomanad[ae]s|recomendad[ao]s|recommended|recommend\w*|facultativ\w*|retirada|aixecad[ae]|levantad[ao]|desactivad[ao]|anul\w*|fi de|fin de|ends?)\b/.test(text))return false;
 if(/\b(?:o|or|ou)\s+(?:neumatics?|neumaticos?|pneus|pneumatics?|winter|tyres?|tires?|rodes?|ruedas?|equipaments?)\b/.test(text))return false;
 return /\b(?:(?:cadenes|cadenas|chaines)(?: (?:de nieve|de neu|a neige))? (?:son |sont )?(?:obligatori(?:as|es)|obligatoires)|(?:l[’']us de )?(?:cadenes|cadenas) (?:es|son) obligatori(?:o|a)?|(?:es )?obligatori(?:o|a)? (?:l[’']us|el uso|portar|llev(?:ar|er)) (?:de )?(?:cadenes|cadenas)|(?:snow |tire |tyre )?chains (?:are )?required|(?:required|mandatory) (?:snow )?chains|obligation (?:de (?:poser|mettre|porter) )?(?:de |des )?chaines)\b/.test(text);
}
const chainIcon='<svg aria-hidden="true" focusable="false" width="17" height="17" viewBox="0 0 24 24" style="position:absolute;right:-5px;bottom:-4px;box-sizing:border-box;padding:2px;border-radius:4px;background:#1f2937;color:white"><path d="M10 13.5l4-4M7.8 15.7l-1 .9a2.8 2.8 0 0 1-4-4l4.3-4.3a2.8 2.8 0 0 1 4 0M16.2 8.3l1-.9a2.8 2.8 0 0 1 4 4l-4.3 4.3a2.8 2.8 0 0 1-4 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
const winterLabels={
 es:'Nieve, hielo o equipamiento invernal',en:'Snow, ice or winter equipment',
 fr:'Neige, verglas ou équipement hivernal',ca:'Neu, gel o equipament hivernal'};
const normalizedTraffic=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
function winterIncident(p){
 const cat=normalizedTraffic(p.category);
 const title=normalizedTraffic([p.title,p.message,p.description].filter(v=>typeof v==='string').join(' '));
 if(/\b(?:sense|sin|without|sans) (?:neu|nieve|snow|neige|gel|hielo|ice|verglas)\b|\bno hay (?:nieve|hielo)\b|\b(?:aixecament|fin de|fi de|fin d['’]alerte|alert lifted)\b/.test(title))return false;
 if(/^color de la neu (?:verd[ae]?|groc|groga|taronja|naranja|orange|vermell[ae]?|roig|roja|negre|negra)$/.test(cat))return true;
 if((!cat||/^(?:incidenc(?:ia|ies)|avis(?:os)?|general|carreteres|transit)$/.test(cat))&&/^fase (?:groga|taronja|naranja|vermella|roja|negra)\s*[-:–]?\s*(?:cg|cs)\s*-?\s*\d+\b/.test(title))return true;
 return /^(?:(?:dispositiu de |avis de )?(?:nevades|neu)(?: i gel)?|(?:aviso de )?(?:nieve|nevadas)(?: y hielo)?|gel|hielo|verglas|snow(?: and ice)?|ice|neige(?: et verglas)?|equipaments? especials|equipament(?:s)? hivernal(?:s)?|equipamientos? invernales?|winter equipment|equipements? hivernaux?|equipement hivernal)$/.test(cat)
  ||/\b(?:nevades?|nevadas?|nevant|nevando|neige|enneige(?:e|es|s)?|snow(?:fall|ing|covered)?|neu|nieve|verglas|gel a la calcada|placas? de hielo|hielo en (?:la )?(?:calzada|carretera)|ice on (?:the )?road|equipaments? especials|equipaments? hivernals?|equipamientos? invernales?|winter equipment|equipements? hivernaux?|equipement hivernal|neumatics? d['’]hivern|neumaticos? de invierno|winter (?:tires|tyres)|pneus? hiver|(?:cadenes|cadenas|chaines)(?: (?:de nieve|de neu|a neige))? (?:o|ou|or) |snow chains)\b/.test(title);
}
const snowIcon='<svg aria-hidden="true" focusable="false" width="21" height="21" viewBox="0 0 24 24" style="position:absolute;right:-6px;bottom:-6px;box-sizing:border-box;padding:2px;border-radius:4px;background:#075a90;color:white"><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4 .8-1-4M20 14l-4-.8 1 4M4 14l4-.8-1 4M20 10l-4 .8 1-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function renderPilotSnapshot(el,lang,snapshot){
 if(!el.isConnected||snapshot?.v!==1||!Array.isArray(snapshot.incidents)||snapshot.incidents.length>60)return;
 const t=snapshotCopy[lang];
 const format=x=>{const d=new Date(x);return Number.isFinite(d.getTime()) ? new Intl.DateTimeFormat(lang,{timeZone:'Europe/Andorra',dateStyle:'short',timeStyle:'short'}).format(d):'';};
 const captured=format(snapshot.capturedAt);if(!captured)return;
 const label=document.createElement('p');label.className='traffic-note';
 label.textContent=t[0]+': '+captured+' · '+t[1];
 const mapFrame=el.querySelector('.traffic-andorra-map');mapFrame.before(label);
 const add=(parent,tag,value)=>{const part=document.createElement(tag);part.textContent=value;parent.append(part);return part};
 const validPoint=p=>typeof p?.title==='string'&&typeof p.category==='string'&&Number.isFinite(p.lat)&&p.lat>42.39&&p.lat<42.68&&Number.isFinite(p.lng)&&p.lng>1.37&&p.lng<1.82;
 const points=snapshot.incidents.filter(validPoint);
 if(points.length){
  const incidentMap=map;
  const groups=new Map();
  for(const p of points){
    const key=p.lat.toFixed(4)+','+p.lng.toFixed(4);
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(p);
  }
  const count=add(document.createDocumentFragment(),'strong','⚠ '+t[2]+' ('+points.length+')');
  const legend=document.createElement('p');legend.className='traffic-note';legend.style.margin='10px 0 4px';legend.append(count);
  mapFrame.after(legend);
  const keys=document.createElement('p');keys.className='traffic-note';
  const inline=icon=>icon.replace(/position:absolute;right:[^;]+;bottom:[^;]+;/,'vertical-align:-4px;margin-inline:3px;');
  keys.innerHTML=inline(snowIcon)+' '+winterLabels[lang]+' &nbsp; '+inline(chainIcon)+' '+chainLabels[lang];
  legend.append(keys);
  const list=document.createElement('details');add(list,'summary',t[2]+' ('+points.length+')');
  const ul=add(list,'ul','');
  const visibleBounds=[[42.58060437357728,1.6607585617258758]];
  let nr=0;
  for(const group of groups.values()){
    const p=group[0]; const point=[p.lat,p.lng];
    const chains=group.some(requiresChains);
    const winter=group.some(winterIncident);
    const typeLabel=chains?chainLabels[lang]:winter?winterLabels[lang]:'';
    const important=group.some(x=>x.important)||chains;
    const number=++nr;let marker=null;
    if(incidentMap&&window.L){
      const pop=document.createElement('ul');
      for(const row of group)add(pop,'li',row.category+': '+row.title);
      const color=chains?'#a33700':winter?'#075a90':important?'#a33700':'#59398a';
      const pin=L.divIcon({className:'traffic-incident-pin',html:'<span aria-hidden="true" style="box-sizing:border-box;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;border:3px solid #fff;background:'+color+';color:#fff;font:bold 15px sans-serif;box-shadow:0 2px 6px #0008">'+number+'</span>'+(chains?chainIcon:winter?snowIcon:''),iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-15]});
      marker=L.marker(point,{icon:pin,alt:t[2]+' '+number+(typeLabel?' · '+typeLabel:''),title:t[2]+' '+number+(typeLabel?' · '+typeLabel:''),riseOnHover:true,zIndexOffset:important?750:500}).addTo(incidentMap).bindPopup(pop);
      visibleBounds.push(point);
    }
    for(const row of group){
      const value=number+' · '+row.category+': '+row.title+(requiresChains(row)?' · '+chainLabels[lang]:winterIncident(row)?' · '+winterLabels[lang]:'');
      const item=add(ul,'li',marker?'':value);
      if(marker){const button=add(item,'button',value);button.type='button';button.className='link traffic-link';button.addEventListener('click',()=>{if(map===incidentMap){incidentMap.panTo(point);marker.openPopup();}});}
    }
  }
  legend.after(list);
  if(visibleBounds.length>1&&incidentMap===map){
    incidentMap.invalidateSize();
    incidentMap.fitBounds(visibleBounds,{padding:[34,38],maxZoom:12});
  }
 }
 const journey=snapshot.journey;
 const updated=format(journey?.sourceAt);
 if(Number.isInteger(journey?.mins)&&journey.mins>0&&journey.mins<240&&updated){
  const section=el.querySelector('.traffic-spain-access');
  if(!section)return;
  section.replaceChildren();
  const heading=add(section,'strong','');heading.innerHTML=travelFlag('es');heading.append(document.createTextNode(copy[lang].esIn));
  const box=add(section,'div','');box.className='traffic-option';
  add(box,'b',journey.mins+' min');add(box,'span',t[4]);
  add(box,'small',t[0]+': '+captured+' · '+t[1]);
  if(updated!==captured)add(box,'small',t[5]+': '+updated);
 }
}
// Links only until an authorized live feed is available. Never show a stale phase as current.
const ownerCopy={
 es:['Control privado · movilidad','Tráfico','Nieve en carretera','Estado en directo no disponible en la guía. Consulta Mobilitat antes de viajar.','Abrir mapa oficial de tráfico ↗','Ver tiempos de recorrido ↗','Ver fases e incidencias vigentes ↗','Abrir mapa oficial y elegir Mapa neu ↗','Significado de los colores de nieve ↗'],
 en:['Private mobility control','Traffic','Road snow','Live status unavailable in this guide. Check Mobilitat before travelling.','Open official traffic map ↗','View journey times ↗','View current phases and incidents ↗','Open official map and select Mapa neu ↗','Snow phase colour guide ↗'],
 fr:['Contrôle privé · mobilité','Trafic','Neige sur les routes','État en direct indisponible dans ce guide. Consultez Mobilitat avant de voyager.','Ouvrir la carte officielle du trafic ↗','Voir les temps de trajet ↗','Voir les phases et incidents en cours ↗','Ouvrir la carte officielle et choisir Mapa neu ↗','Signification des couleurs de neige ↗'],
 ca:['Control privat · mobilitat','Trànsit','Neu a la carretera','Estat en directe no disponible a la guia. Consulta Mobilitat abans de sortir.','Obrir mapa oficial de trànsit ↗','Veure temps de recorregut ↗','Veure fases i incidències vigents ↗','Obrir mapa oficial i triar Mapa neu ↗','Significat dels colors de la neu ↗']
};
const wazeCopy={es:['Mapa Waze en directo · retenciones y cortes','Información de Waze, no fases oficiales de nieve.'],en:['Live Waze map · delays and closures','Waze information, not official road snow phases.'],fr:['Carte Waze en direct · bouchons et fermetures','Informations Waze, pas les phases officielles de neige.'],ca:['Mapa Waze en directe · retencions i talls','Informació de Waze, no fases oficials de neu.']};
const ownerStatusCopy={
 es:['Última lectura de Mobilitat','Actualización antigua · NO utilizar como estado actual','Sin dato válido para esta categoría'],
 en:['Last reading from Mobilitat','Stale update · NOT current conditions','No valid data for this category'],
 fr:['Dernier relevé de Mobilitat','Relevé ancien · NE PAS utiliser comme état actuel','Aucune donnée valide pour cette catégorie'],
 ca:['Darrera lectura de Mobilitat','Dada antiga · NO utilitzar com a estat actual','Sense dada vàlida per a aquesta categoria']};
function validOwnerSnapshot(s){
 const at=Date.parse(s?.capturedAt);
 return s?.v===1&&s.source==='Mobilitat'&&Number.isFinite(at)&&at<=Date.now()+30000&&
 typeof s.fresh==='boolean'&&[s.trafficSummary,s.snowSummary].every(x=>x===null||(typeof x==='string'&&x.length<=4000));
}
function ownerFresh(s){return validOwnerSnapshot(s)&&s.fresh===true&&Date.now()-Date.parse(s.capturedAt)<=900000;}
function snapshotKey(s){return validOwnerSnapshot(s)?JSON.stringify([s.capturedAt,ownerFresh(s),s.trafficSummary,s.snowSummary,s.incidents,s.journeys]):'';}
const personalMapCopy={
 es:['Mapa personal · incidencias de Mobilitat','Puntos publicados por Mobilitat; no delimitan la longitud del tramo afectado.','Fase amarilla','Fase naranja','Fase roja','Fase negra','Equipamiento/invierno','Otras incidencias','Tiempos de recorrido publicados','Hora facilitada por la fuente (zona horaria no indicada)','Sin hora publicada','Sin datos verificados de recorrido','No extrapolar al apartamento; verificar actualización en Mobilitat.'],
 en:['Personal map · Mobilitat incidents','Published points, not the length of the affected stretch.','Yellow phase','Orange phase','Red phase','Black phase','Winter equipment','Other incidents','Published journey times','Time supplied by source (timezone unspecified)','No source time','No verified journey times','Not a direct journey to the apartment; check Mobilitat.'],
 fr:['Carte personnelle · incidents Mobilitat','Points publiés, sans longueur du tronçon affecté.','Phase jaune','Phase orange','Phase rouge','Phase noire','Équipement hiver','Autres incidents','Temps de trajet publiés','Heure de la source (fuseau non indiqué)','Heure non publiée','Pas de temps de trajet vérifiés','Pas de trajet direct vers le logement ; vérifier Mobilitat.'],
 ca:['Mapa personal · incidències de Mobilitat','Punts publicats; no delimiten la longitud del tram afectat.','Fase groga','Fase taronja','Fase vermella','Fase negra','Equipament hivernal','Altres incidències','Temps de recorregut publicats','Hora de la font (fus horari no indicat)','Sense hora publicada','Sense temps de recorregut verificats','No extrapolar fins a l’apartament; comprovar Mobilitat.']};
const personalColors=['#f6c344','#f28a2b','#dc2626','#111827','#075a90','#59398a'];
function personalIncidentColor(p){
 const value=normalizedTraffic(p.category+' '+p.title);
 if(/\b(?:groc|groga|amarilla|yellow|jaune)\b/.test(value))return 0;
 if(/\b(?:taronja|naranja|orange)\b/.test(value))return 1;
 if(/\b(?:vermella|vermell|roig|roja|red|rouge)\b/.test(value))return 2;
 if(/\b(?:negra|negre|black|noire)\b/.test(value))return 3;
 return winterIncident(p)?4:5;
}
function personalPoints(snapshot,n){return ownerFresh(snapshot)&&Array.isArray(snapshot.incidents)?snapshot.incidents.slice(0,60).filter(p=>typeof p?.title==='string'&&typeof p.category==='string'&&p.title.length<=1000&&p.category.length<=200&&(n!==1||winterIncident(p))):[];}
function mountOwnerMarkers(snapshot,n){
 if(!map||!window.L)return;
 if(ownerLayer)ownerLayer.clearLayers();else ownerLayer=L.layerGroup().addTo(map);
 const bounds=[[42.58060437357728,1.6607585617258758]];
 for(const p of personalPoints(snapshot,n)){
  if(!Number.isFinite(p.lat)||!Number.isFinite(p.lng)||p.lat<42.35||p.lat>42.85||p.lng<1.30||p.lng>2.05)continue;
  const color=personalColors[personalIncidentColor(p)],point=[p.lat,p.lng],popup=document.createElement('div');popup.textContent=p.category+': '+p.title;
  L.circleMarker(point,{radius:9,color:'#fff',weight:2,fillColor:color,fillOpacity:1}).addTo(ownerLayer).bindPopup(popup);bounds.push(point);
 }
 if(bounds.length>1){map.invalidateSize();map.fitBounds(bounds,{padding:[22,30],maxZoom:12});}
}
// Private CODETEST: Soldeu proxy from Spain, Tarter proxy from France.
// Subtract one minute at the owner's request; these are estimates, not direct measurements.
const borderEstimateCopy={
 es:['Frontera española','Frontera francesa','Incles','Sin dato','Tiempos de tránsito · Incles','Estimación: España por Soldeu, Francia por El Tarter, menos 1 min. Calculada con tiempos publicados por Mobilitat respecto al km 0; en Francia se supone el mismo itinerario.','Hora publicada más antigua (zona horaria no indicada)'],
 en:['Spanish border','French border','Incles','Unavailable','Journey times · Incles','Estimate: Spain via Soldeu, France via El Tarter, minus 1 min. Calculated from Mobilitat times relative to km 0; France assumes the same route.','Oldest published time (timezone unspecified)'],
 fr:['Frontière espagnole','Frontière française','Incles','Indisponible','Temps de trajet · Incles','Estimation : Espagne via Soldeu, France via El Tarter, moins 1 min. Calcul à partir des temps Mobilitat par rapport au km 0 ; même itinéraire supposé côté France.','Heure publiée la plus ancienne (fuseau non indiqué)'],
 ca:['Frontera espanyola','Frontera francesa','Incles','Sense dada','Temps de trànsit · Incles','Estimació: Espanya via Soldeu, França via el Tarter, menys 1 min. Calculada amb els temps de Mobilitat respecte al km 0; a França se suposa el mateix itinerari.','Hora publicada més antiga (fus horari no indicat)']};
function borderEstimates(snapshot){
 const specs=[
  ['esIn','frontera hispano-andorrana','km 0','km 0','soldeu',false],
  ['esOut','km 0','frontera hispano-andorrana','soldeu','km 0',false],
  ['frIn','frontera franco-andorrana','km 0','el tarter','km 0',true],
  ['frOut','km 0','frontera franco-andorrana','km 0','el tarter',true]];
 const list=ownerFresh(snapshot)&&Array.isArray(snapshot.journeys)?snapshot.journeys:[];
 const norm=s=>typeof s==='string'?normalizedTraffic(s).trim():'';
 const find=(from,to)=>{
  const candidates=list.filter(j=>norm(j?.from)===from&&norm(j?.to)===to&&Number.isInteger(j.minutes)&&j.minutes>0&&j.minutes<=720&&typeof j.updatedAt==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(j.updatedAt)&&Number.isFinite(Date.parse(j.updatedAt)));
  return candidates.length===1?candidates[0]:null;
 };
 return specs.map(([id,from,to,proxyFrom,proxyTo,subtract])=>{
  const border=find(from,to),nearby=find(proxyFrom,proxyTo);
  if(!border||!nearby)return {id};
  const stamps=[Date.parse(border.updatedAt),Date.parse(nearby.updatedAt)];
  // Skip asynchronously updated estimates rather than combine mismatched road readings.
  if(Math.abs(stamps[0]-stamps[1])>15*60000)return {id};
  const minutes=border.minutes+(subtract?-nearby.minutes:nearby.minutes)-1;
  if(minutes<=0||minutes>720)return {id};
  return {id,minutes,updatedAt:stamps[0]<=stamps[1]?border.updatedAt:nearby.updatedAt};
 });
}
function renderOwnerPanel(el,lang,snapshot,initial=0) {
 const t=ownerCopy[lang]||ownerCopy.es,pm=personalMapCopy[lang]||personalMapCopy.es;
 const card=document.createElement('section');card.className='card traffic-owner-panel';
 const heading=document.createElement('h3');heading.textContent=t[0];card.append(heading);
 const tabs=document.createElement('div');tabs.className='traffic-official-links';
 const status=document.createElement('p');status.className='traffic-note';status.setAttribute('role','status');status.textContent=t[3];
 const links=document.createElement('div');links.className='traffic-official-links';
 const incidents=document.createElement('ul');incidents.className='traffic-note';
 const live=document.createElement('div');live.className='traffic-owner-live';
 const mapHeading=document.createElement('h4');mapHeading.textContent=pm[0];
 const target=document.createElement('div');target.className='traffic-andorra-map';target.setAttribute('aria-label',pm[0]);target.style.height='clamp(340px,60vh,480px)';target.style.border='1px solid #d6e5e8';target.style.borderRadius='12px';target.style.overflow='hidden';target.style.margin='10px 0';
 const legend=document.createElement('p');legend.className='traffic-note';legend.textContent=pm[1];
 const keys=document.createElement('div');keys.className='traffic-official-links';for(let i=0;i<personalColors.length;i++){const label=document.createElement('span');label.style.color='#173342';label.style.background='#f0f5f6';label.style.borderRadius='8px';label.style.padding='4px 7px';const dot=document.createElement('span');dot.textContent='● ';dot.style.color=personalColors[i];const name=document.createElement('span');name.textContent=pm[i+2];label.append(dot,name);keys.append(label);}
 const journeys=document.createElement('div');journeys.className='traffic-owner-journeys';
 live.append(mapHeading,target,legend,keys,journeys);
 const buttons=[1,2].map(n=>{const b=document.createElement('button');b.type='button';b.className='link traffic-link';b.textContent=t[n];tabs.append(b);return b;});
 const add=(path,label)=>{const a=document.createElement('a');a.className='link traffic-link';a.href=path.startsWith('https://')?path:base+path;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;links.append(a);};
 function select(n){el.dataset.ownerSelected=String(n);buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===n));b.style.background=i===n?'#173342':'';b.style.color=i===n?'#fff':'';});links.replaceChildren();
  const c=ownerStatusCopy[lang]||ownerStatusCopy.es;
  if(validOwnerSnapshot(snapshot)){const stamp=new Intl.DateTimeFormat(lang,{timeZone:'Europe/Andorra',dateStyle:'short',timeStyle:'short'}).format(new Date(snapshot.capturedAt));const summary=n===0?snapshot.trafficSummary?.replace(/\s*\d+ recorridos publicados; no son tiempos directos hasta Incles\./,''):snapshot.snowSummary;status.textContent=c[0]+': '+stamp+' · '+(ownerFresh(snapshot)?(summary||c[2]):c[1]);}
  else status.textContent=t[3];
  incidents.replaceChildren();for(const p of personalPoints(snapshot,n)){const li=document.createElement('li');li.textContent=p.category+': '+p.title;li.style.borderLeft='5px solid '+personalColors[personalIncidentColor(p)];li.style.paddingLeft='8px';incidents.append(li);}
  journeys.replaceChildren();if(n===0){add('',t[4]);add('temps-recorregut',t[5]);add('totes-incidencies',t[6]);
   const b=borderEstimateCopy[lang]||borderEstimateCopy.es,h=document.createElement('h4');h.textContent=b[4];journeys.append(h);
   const note=document.createElement('p');note.className='traffic-note';note.textContent=b[5];journeys.append(note);
   const labels=[[b[0],b[2]],[b[2],b[0]],[b[1],b[2]],[b[2],b[1]]];
   borderEstimates(snapshot).forEach((j,i)=>{const row=document.createElement('div');row.className='traffic-option';const name=document.createElement('strong');name.textContent=labels[i].join(' → ');const val=document.createElement('b');val.textContent=j.minutes===undefined?b[3]:'≈ '+j.minutes+' min';row.append(name,val);if(j.updatedAt){const time=document.createElement('small');time.textContent=b[6]+': '+j.updatedAt.slice(0,16).replace('T',' ');row.append(time);}journeys.append(row);});}
  else {add('totes-incidencies',t[6]);add('',t[7]);add('colors-neu',t[8]);}
  const alerts={es:['Avisos oficiales · Telegram ↗','Avisos oficiales · WhatsApp ↗'],en:['Official alerts · Telegram ↗','Official alerts · WhatsApp ↗'],fr:['Alertes officielles · Telegram ↗','Alertes officielles · WhatsApp ↗'],ca:['Avisos oficials · Telegram ↗','Avisos oficials · WhatsApp ↗']}[lang];add('https://t.me/MobilitatAndorra',alerts[0]);add('https://whatsapp.com/channel/0029VakPMSR9Gv7XYi0uAP1P',alerts[1]);
  if(el.isConnected)mountOwnerMarkers(snapshot,n);
 }
 buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
 card.append(tabs,status,links,live,incidents);const baseCard=el.querySelector('.traffic-card');if(baseCard)el.insertBefore(card,baseCard);else el.append(card);select(initial===1?1:0);
}
function render(root,lang=window.RefugeI18n.language,access=null){
  const t=copy[lang]||copy.es; lang=copy[lang]?lang:'es'; const u=ui[lang]; dispose();
  const el=document.createElement('section');el.className='refuge-traffic';el.lang=lang;el.dataset.pilotState='off';el.dataset.trafficGuest=String(access?.confirmed===true);el.dataset.ownerTraffic=String(access?.ownerTraffic===true);el.setAttribute('data-i18n-fixed','');
  const link=(path,label)=>'<a class="link traffic-link" href="'+base+path+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
  const buttons='<div class="traffic-official-links">'+link('',officialButtons[lang][0])+'</div>';
  el.innerHTML='<header class="traffic-header"><h2>🚗 '+t.heading+'</h2><label><span class="traffic-sr">'+t.language+'</span><select class="traffic-language" aria-label="'+t.language+'"><option value="es">ES</option><option value="en">EN</option><option value="fr">FR</option><option value="ca">CA</option></select></label></header>'
   +'<div class="card traffic-card"><h3>'+u[0]+'</h3><p class="traffic-note">'+u[1]+'</p><div class="traffic-andorra-map" aria-label="'+u[0]+'" style="height:clamp(240px,50vh,420px);border:1px solid #d6e5e8;border-radius:12px;overflow:hidden;margin:10px 0"></div>'+buttons+'</div>'+(access?.confirmed===true?'<div class="traffic-guest-status" hidden></div>':'');
  if(access?.ownerTraffic===true){el.dataset.ownerSnapshot=snapshotKey(access.snapshot);renderOwnerPanel(el,lang,access.snapshot,access.selected);}
  root.replaceChildren(el);if(access?.ownerTraffic===true){el.querySelector('.traffic-card')?.remove();mountMap(el,u);mountOwnerMarkers(access.snapshot,el.dataset.ownerSelected==='1'?1:0);}else mountMap(el,u);
  const select=el.querySelector('select');select.value=lang;select.addEventListener('change',()=>{render(root,select.value,access);root.querySelector('select').focus()});
}
window.RefugeTraffic={render,snapshotKey};
})();
