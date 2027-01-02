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
 es:['Carreteras · nieve, cortes y tráfico','Tramo orientativo: desde el punto publicado por Mobilitat hasta el final de la carretera según el trazado de OpenStreetMap. No son límites oficiales. © colaboradores de OpenStreetMap.','Nieve / equipamiento','Carretera cortada','Sin trazado verificado','avisos de nieve o corte','Sin listado de incidencias verificado','Túnel','Puerto','Cerrado'],
 en:['Roads · snow, closures and traffic','Indicative section from the Mobilitat point to the end of the road following OpenStreetMap geometry. Not official boundaries. © OpenStreetMap contributors.','Snow / winter equipment','Road closed','No verified geometry','snow or closure alerts','No verified incident list','Tunnel','Pass','Closed'],
 fr:['Routes · neige, coupures et trafic','Tronçon indicatif du point Mobilitat jusqu’à la fin de la route selon OpenStreetMap. Pas de limites officielles. © contributeurs OpenStreetMap.','Neige / équipement','Route fermée','Tracé non vérifié','avis neige ou coupure','Liste non vérifiée','Tunnel','Col','Fermé'],
 ca:['Carreteres · neu, talls i trànsit','Tram orientatiu des del punt de Mobilitat fins al final de la carretera segons OpenStreetMap. No són límits oficials. © col·laboradors d’OpenStreetMap.','Neu / equipament','Carretera tallada','Traçat no verificat','avisos de neu o tall','Sense llista verificada','Túnel','Port','Tancat']};
const personalColors=['#0564c8','#111111'];
// Static OpenStreetMap reference geometry, not incident locations or live status. Geometry © OpenStreetMap contributors, ODbL https://www.openstreetmap.org/copyright.
// CG2: Envalira approach to French frontier; CG4: Cabús approach to frontier;
// RN320: La Croisade to Porté-Puymorens. Incident points are projected at runtime.
const ownerRoadLines={"CG2":[[42.546539,1.701034],[42.546407,1.701124],[42.546153,1.70129],[42.545907,1.701457],[42.545643,1.701701],[42.54541,1.701955],[42.544923,1.702487],[42.544329,1.703071],[42.544095,1.703256],[42.5438,1.703442],[42.543644,1.703526],[42.543568,1.703551],[42.543466,1.703555],[42.543355,1.70355],[42.543265,1.703539],[42.543183,1.703518],[42.543119,1.703482],[42.543051,1.703438],[42.542996,1.703419],[42.542947,1.703427],[42.542897,1.703458],[42.542857,1.703501],[42.54283,1.703586],[42.542831,1.703618],[42.542833,1.703653],[42.542844,1.703719],[42.542875,1.703775],[42.542914,1.703807],[42.542967,1.703839],[42.543098,1.703873],[42.543279,1.703895],[42.543371,1.703904],[42.543485,1.703901],[42.543602,1.70389],[42.543684,1.70388],[42.543769,1.703861],[42.54387,1.703823],[42.543954,1.703771],[42.544049,1.703717],[42.544146,1.703658],[42.544201,1.703638],[42.544228,1.703636],[42.544265,1.703642],[42.544309,1.703676],[42.544331,1.703726],[42.544358,1.703805],[42.54436,1.703898],[42.54433,1.70398],[42.544303,1.704023],[42.544255,1.704046],[42.544188,1.704054],[42.544121,1.704049],[42.544005,1.704065],[42.543871,1.7041],[42.543728,1.704178],[42.543443,1.704315],[42.543294,1.70438],[42.543025,1.704508],[42.542877,1.704588],[42.542776,1.704632],[42.542656,1.704664],[42.54255,1.704687],[42.542455,1.704699],[42.542373,1.704699],[42.542293,1.704687],[42.542221,1.704686],[42.542173,1.704708],[42.542133,1.704747],[42.542105,1.704808],[42.542092,1.704889],[42.542098,1.704967],[42.542124,1.705042],[42.542162,1.705087],[42.542204,1.705109],[42.542244,1.705116],[42.542291,1.705102],[42.542359,1.705042],[42.542455,1.704977],[42.542557,1.70495],[42.542763,1.704968],[42.543153,1.704995],[42.543442,1.705024],[42.543619,1.705024],[42.54383,1.704983],[42.544011,1.704956],[42.544242,1.704882],[42.544817,1.704731],[42.545343,1.704562],[42.545779,1.704447],[42.546126,1.70437],[42.546508,1.704266],[42.546756,1.704193],[42.547014,1.704116],[42.547257,1.704079],[42.547396,1.704073],[42.547589,1.7041],[42.547757,1.704121],[42.547921,1.704145],[42.548051,1.704183],[42.548155,1.704231],[42.548273,1.704293],[42.548338,1.704322],[42.548399,1.704349],[42.548516,1.704384],[42.548643,1.70439],[42.548761,1.704387],[42.548882,1.70436],[42.549088,1.704237],[42.549201,1.704148],[42.549307,1.704025],[42.549409,1.703902],[42.549524,1.703786],[42.549664,1.703618],[42.549714,1.70359],[42.549766,1.703585],[42.549816,1.703606],[42.549859,1.703645],[42.549889,1.703709],[42.549903,1.703792],[42.549895,1.70387],[42.549862,1.703944],[42.549811,1.704007],[42.549735,1.704079],[42.549581,1.704235],[42.549382,1.704471],[42.549197,1.704713],[42.549033,1.704967],[42.54887,1.705164],[42.548711,1.705311],[42.548525,1.705436],[42.548288,1.705485],[42.547925,1.705447],[42.547726,1.705434],[42.54754,1.705486],[42.547311,1.705604],[42.546653,1.706081],[42.54639,1.706358],[42.546125,1.70671],[42.545954,1.706946],[42.545754,1.707144],[42.54547,1.707362],[42.544753,1.707781],[42.544409,1.707954],[42.543974,1.708078],[42.543748,1.708172],[42.543444,1.708392],[42.543156,1.708617],[42.54286,1.708971],[42.542621,1.709315],[42.542371,1.709721],[42.542215,1.710025],[42.542103,1.710289],[42.542008,1.710704],[42.541976,1.710959],[42.541954,1.711089],[42.541906,1.711234],[42.541861,1.711339],[42.541795,1.711443],[42.54169,1.711569],[42.541575,1.711666],[42.541471,1.711728],[42.541374,1.711755],[42.541268,1.711765],[42.541153,1.711744],[42.541033,1.711687],[42.540826,1.711539],[42.540754,1.711496],[42.540693,1.711491],[42.540646,1.711519],[42.540619,1.71155],[42.540599,1.711599],[42.54059,1.711657],[42.540592,1.711715],[42.540607,1.711762],[42.540631,1.711811],[42.540677,1.711844],[42.540723,1.711871],[42.540888,1.711925],[42.541047,1.711988],[42.541199,1.712071],[42.541362,1.712167],[42.541905,1.712527],[42.541997,1.712582],[42.542096,1.712602],[42.542173,1.712597],[42.542233,1.712575],[42.542292,1.712533],[42.54234,1.712493],[42.542386,1.712431],[42.542423,1.712352],[42.542444,1.712298],[42.542466,1.712215],[42.542478,1.712144],[42.542484,1.712058],[42.542481,1.711984],[42.542452,1.711816],[42.542429,1.711698],[42.542426,1.711637],[42.542429,1.711595],[42.542435,1.711553],[42.542451,1.711512],[42.542474,1.711476],[42.54251,1.711451],[42.542543,1.711445],[42.542594,1.711449],[42.54262,1.711471],[42.542641,1.711498],[42.542663,1.711538],[42.542676,1.711573],[42.54268,1.711616],[42.54268,1.711708],[42.542673,1.711801],[42.542669,1.71192],[42.54267,1.712034],[42.542692,1.7122],[42.542706,1.71239],[42.542701,1.712539],[42.542672,1.712711],[42.54266,1.712754],[42.542628,1.712876],[42.54254,1.713046],[42.542362,1.713362],[42.542178,1.71364],[42.5421,1.713737],[42.542013,1.713837],[42.541851,1.713951],[42.541716,1.714007],[42.541581,1.71404],[42.541441,1.714043],[42.541294,1.714028],[42.541181,1.714001],[42.540746,1.71382],[42.540638,1.713773],[42.540535,1.713698],[42.540489,1.713657],[42.540441,1.713615],[42.540315,1.713459],[42.540282,1.713434],[42.540236,1.713428],[42.540188,1.713448],[42.540148,1.713482],[42.540117,1.713543],[42.54011,1.713614],[42.540117,1.713687],[42.540156,1.713755],[42.540204,1.713801],[42.540284,1.713855],[42.540344,1.713925],[42.540409,1.714009],[42.540468,1.714108],[42.54057,1.714328],[42.54076,1.714764],[42.540918,1.715124],[42.541129,1.71562],[42.541204,1.715779],[42.541284,1.715933],[42.541363,1.716029],[42.541461,1.716117],[42.541565,1.716181],[42.541691,1.716214],[42.541803,1.716219],[42.541931,1.716189],[42.542192,1.71609],[42.542256,1.716096],[42.542308,1.716125],[42.542345,1.716166],[42.542371,1.716233],[42.542383,1.716313],[42.542375,1.716423],[42.542342,1.716528],[42.54221,1.71682],[42.541599,1.718068],[42.541511,1.718228],[42.541466,1.718294],[42.541433,1.718343],[42.541335,1.718457],[42.541173,1.718598],[42.540927,1.718773],[42.540818,1.718854],[42.540552,1.719045],[42.540509,1.719078],[42.54027,1.719267],[42.540176,1.719381],[42.540079,1.719561],[42.540038,1.71966],[42.540011,1.719764],[42.540004,1.719791],[42.539972,1.719968],[42.539951,1.720135],[42.539949,1.720327],[42.539966,1.720518],[42.539987,1.720636],[42.54002,1.720773],[42.54005,1.720879],[42.540085,1.720986],[42.540106,1.72106],[42.540119,1.721107],[42.540119,1.721142],[42.540116,1.721182],[42.540103,1.721218],[42.540082,1.721255],[42.540048,1.72128],[42.540015,1.721292],[42.539975,1.721294],[42.53993,1.721278],[42.539892,1.721239],[42.539857,1.721166],[42.539789,1.720943],[42.539774,1.720905],[42.539725,1.720785],[42.539612,1.720586],[42.539473,1.720364],[42.539191,1.719953],[42.538998,1.719692],[42.538843,1.719485],[42.538748,1.719357],[42.53868,1.719287],[42.538599,1.719223],[42.538512,1.719176],[42.538396,1.719134],[42.538294,1.719113],[42.53815,1.719105],[42.538045,1.719134],[42.537932,1.719188],[42.537827,1.719265],[42.537732,1.719368],[42.537657,1.719486],[42.537615,1.719564],[42.537578,1.719658],[42.537557,1.71973],[42.537535,1.719819],[42.537516,1.719919],[42.537506,1.720054],[42.537508,1.72015],[42.537512,1.720254],[42.537519,1.72036],[42.537535,1.720487],[42.537559,1.720571],[42.537579,1.720645],[42.537629,1.720775],[42.53769,1.720911],[42.537785,1.721084],[42.537801,1.721109],[42.537926,1.721301],[42.538065,1.721477],[42.540325,1.724239],[42.540475,1.724419],[42.5407,1.724669],[42.540824,1.724761],[42.54086,1.724781],[42.540915,1.724803],[42.541012,1.72482],[42.541104,1.724824],[42.541196,1.72482],[42.541241,1.724816],[42.541275,1.72481],[42.541311,1.724799],[42.541342,1.724785],[42.54136,1.724777],[42.541393,1.724759],[42.541449,1.724721],[42.541507,1.724682],[42.54157,1.724657],[42.541608,1.724656],[42.541638,1.724667],[42.541665,1.724684],[42.541685,1.724709],[42.541707,1.724743],[42.54172,1.72479],[42.541724,1.72484],[42.54172,1.724875],[42.541715,1.724909],[42.541701,1.724941],[42.541686,1.724966],[42.541666,1.724985],[42.541647,1.724996],[42.541625,1.725007],[42.541595,1.725016],[42.541561,1.725019],[42.5415,1.725023],[42.541429,1.725029],[42.54137,1.725036],[42.541313,1.725051],[42.54126,1.725073],[42.541193,1.725102],[42.541078,1.725172],[42.540889,1.725327],[42.540759,1.725398],[42.540644,1.72544],[42.540573,1.725454],[42.540508,1.72546],[42.540452,1.725456],[42.540404,1.725448],[42.540287,1.725412],[42.540203,1.725374],[42.540107,1.725314],[42.540061,1.725275],[42.539995,1.725212],[42.539869,1.725057],[42.539658,1.724759],[42.539631,1.724707],[42.539531,1.724495],[42.539501,1.724444],[42.539464,1.7244],[42.539426,1.72438],[42.53939,1.724377],[42.539367,1.724382],[42.539344,1.724393],[42.539323,1.724411],[42.539307,1.724432],[42.539283,1.724477],[42.539275,1.724528],[42.539279,1.724617],[42.53929,1.724658],[42.539322,1.724725],[42.539582,1.725176],[42.539876,1.725696],[42.539986,1.725832],[42.540062,1.725914],[42.540132,1.725968],[42.540237,1.72603],[42.540341,1.726075],[42.540455,1.726107],[42.540735,1.726167],[42.540877,1.726212],[42.540967,1.726253],[42.541106,1.726327],[42.541218,1.726413],[42.541329,1.726513],[42.541408,1.726599],[42.541584,1.726838],[42.541637,1.726903],[42.541704,1.726968],[42.541778,1.727034],[42.541841,1.727081],[42.5419,1.727117],[42.541948,1.727143],[42.542271,1.727307],[42.542951,1.727642],[42.542992,1.727658],[42.543051,1.727672],[42.543104,1.727673],[42.543149,1.727664],[42.543184,1.727653],[42.543222,1.727635],[42.543278,1.727602],[42.543351,1.727566],[42.543386,1.727556],[42.543431,1.727557],[42.543472,1.727577],[42.543507,1.727605],[42.543526,1.727645],[42.543542,1.727695],[42.543543,1.727747],[42.543532,1.727808],[42.543514,1.72785],[42.543481,1.727893],[42.543434,1.727914],[42.543374,1.727921],[42.543199,1.727911],[42.542855,1.727885],[42.542461,1.727842],[42.542062,1.72778],[42.541936,1.727749],[42.541769,1.727697],[42.541125,1.727434],[42.541047,1.727413],[42.540932,1.727391],[42.540747,1.727377],[42.540549,1.727373],[42.54042,1.727386],[42.540348,1.727402],[42.540288,1.727429],[42.539873,1.727702],[42.539817,1.727734],[42.539754,1.72776],[42.53966,1.727779],[42.539493,1.72778],[42.539324,1.727745],[42.538991,1.727576],[42.538523,1.72731],[42.538106,1.727092],[42.537973,1.726987],[42.537832,1.726852],[42.537722,1.726733],[42.537671,1.726685],[42.537623,1.726649],[42.537581,1.72663],[42.537538,1.726628],[42.537494,1.726638],[42.537456,1.726663],[42.537426,1.726702],[42.537394,1.726769],[42.537383,1.726843],[42.537387,1.726904],[42.537403,1.726956],[42.537429,1.727003],[42.537475,1.727051],[42.537603,1.727168],[42.537671,1.727244],[42.537696,1.72728],[42.53772,1.727328],[42.537743,1.727379],[42.537776,1.727487],[42.537817,1.72764],[42.537858,1.727773],[42.537899,1.727888],[42.537941,1.727975],[42.537992,1.728068],[42.538074,1.728184],[42.538188,1.728323],[42.538417,1.728578],[42.538814,1.729017],[42.538939,1.729133],[42.539038,1.729203],[42.539126,1.729254],[42.539219,1.729288],[42.539274,1.729303],[42.539346,1.72931],[42.539483,1.729307],[42.539738,1.729321],[42.539878,1.729335],[42.539975,1.729354],[42.54005,1.729376],[42.540145,1.729408],[42.540451,1.729522],[42.540931,1.729704],[42.541101,1.729761],[42.541227,1.729792],[42.541412,1.729823],[42.541749,1.729874],[42.541976,1.72993],[42.542192,1.729992],[42.542336,1.730039],[42.542592,1.730119],[42.542901,1.730222],[42.543526,1.730416],[42.543862,1.730512],[42.543954,1.73053],[42.544064,1.730544],[42.544205,1.73055],[42.544759,1.730552],[42.545007,1.730568],[42.545112,1.730581],[42.545279,1.73061],[42.545452,1.730646],[42.54595,1.730759],[42.54614,1.730839],[42.546214,1.730898],[42.546267,1.730947],[42.54627,1.730988],[42.546283,1.731028],[42.546305,1.73106],[42.546334,1.73108],[42.546361,1.731087],[42.546388,1.731083],[42.546413,1.731069],[42.546435,1.731046],[42.546451,1.731016],[42.546563,1.730972],[42.546605,1.730967],[42.546634,1.730969],[42.546668,1.730978],[42.546725,1.731003],[42.546782,1.731032],[42.546859,1.73108],[42.546916,1.731117],[42.547042,1.731212],[42.547093,1.731261],[42.547259,1.731438],[42.547306,1.731478],[42.547427,1.731561],[42.547631,1.731721],[42.54804,1.732035],[42.548193,1.732135],[42.548246,1.732158],[42.548297,1.732171],[42.548343,1.732176],[42.548388,1.73218],[42.548436,1.73218],[42.548503,1.73217],[42.548529,1.732163],[42.548598,1.732136],[42.548632,1.732122],[42.548687,1.732104],[42.548719,1.7321],[42.548753,1.732106],[42.548779,1.732122],[42.548807,1.732144],[42.548825,1.732169],[42.548836,1.732191],[42.548851,1.732236],[42.548857,1.732286],[42.548856,1.732349],[42.548841,1.732409],[42.54882,1.732449],[42.548793,1.732481],[42.548775,1.732495],[42.548747,1.732509],[42.548705,1.732516],[42.548656,1.732516],[42.548554,1.732501],[42.548452,1.732478],[42.548306,1.732425],[42.548241,1.732401],[42.54807,1.732332],[42.547801,1.732231],[42.547414,1.732082],[42.54714,1.73198],[42.547036,1.731917],[42.546875,1.731802],[42.546738,1.731734],[42.546602,1.731685],[42.546467,1.731667],[42.546357,1.731684],[42.546223,1.73171],[42.546001,1.731764],[42.545636,1.731875],[42.545117,1.732009],[42.545034,1.732035],[42.544769,1.732165],[42.544705,1.732201],[42.544689,1.732214],[42.544672,1.732221],[42.544654,1.732221],[42.544636,1.732213],[42.544586,1.732243],[42.544466,1.732269],[42.544422,1.732285],[42.54433,1.732296],[42.544261,1.732337],[42.544168,1.732401],[42.544108,1.732455],[42.54406,1.732508],[42.54399,1.732604],[42.543909,1.732738],[42.543853,1.732867],[42.543802,1.733031],[42.543777,1.733166],[42.54376,1.733284],[42.543759,1.733437],[42.543769,1.733503],[42.543787,1.733573],[42.543745,1.733558],[42.543701,1.733559],[42.543659,1.733576],[42.543624,1.733607],[42.543595,1.73365],[42.543576,1.733702],[42.543568,1.733759],[42.543569,1.733792],[42.543583,1.733862],[42.543614,1.733921],[42.543658,1.733963],[42.543703,1.734039],[42.543717,1.734085],[42.543728,1.734196],[42.543734,1.734407],[42.543734,1.734554],[42.54373,1.734635],[42.54372,1.734717],[42.5437,1.734807],[42.543673,1.734884],[42.543654,1.734933],[42.543635,1.734975],[42.543603,1.735031],[42.543541,1.735126],[42.543404,1.735318],[42.543382,1.735387],[42.543372,1.735452],[42.543374,1.735533],[42.543381,1.73558],[42.543396,1.735621],[42.543412,1.735656]],"CG4":[[42.537055,1.482514],[42.537,1.482396],[42.53692,1.482113],[42.53685,1.481771],[42.536825,1.48159],[42.536789,1.481236],[42.536751,1.480734],[42.536737,1.480569],[42.536715,1.48016],[42.536715,1.480001],[42.536748,1.479721],[42.536786,1.479408],[42.5368,1.479335],[42.536941,1.478611],[42.537004,1.478176],[42.537065,1.477864],[42.537133,1.477636],[42.537186,1.477496],[42.537371,1.477127],[42.537699,1.476821],[42.53785,1.476685],[42.538094,1.476543],[42.538289,1.476503],[42.538536,1.476478],[42.538634,1.476448],[42.538748,1.476413],[42.538981,1.476309],[42.539156,1.476193],[42.539186,1.476173],[42.539363,1.47595],[42.539453,1.475691],[42.539492,1.475431],[42.539485,1.475234],[42.539466,1.4751],[42.539419,1.474949],[42.539371,1.474836],[42.539303,1.474739],[42.539179,1.474601],[42.537942,1.47374],[42.537662,1.473512],[42.537284,1.473144],[42.536861,1.47276],[42.536789,1.4727],[42.536425,1.472396],[42.536159,1.472247],[42.535817,1.472152],[42.535664,1.472087],[42.535523,1.471984],[42.535425,1.471872],[42.535147,1.471374],[42.534863,1.47092],[42.534711,1.470633],[42.534521,1.470274],[42.534396,1.470003],[42.53434,1.46984],[42.534158,1.46918],[42.534062,1.468717],[42.533875,1.467804],[42.533631,1.466731],[42.533595,1.46652],[42.533597,1.466324],[42.533661,1.466135],[42.533727,1.466019],[42.533806,1.465936],[42.534184,1.465555],[42.534399,1.465278],[42.53454,1.465002],[42.53463,1.464769],[42.534728,1.464472],[42.534832,1.464327],[42.534988,1.464228],[42.535146,1.464196],[42.535333,1.464259],[42.53561,1.464433],[42.535987,1.464667],[42.536299,1.464827],[42.536497,1.464934],[42.536585,1.46495],[42.536674,1.464946],[42.536768,1.464915],[42.536838,1.464864],[42.536922,1.464765],[42.536996,1.46463],[42.537043,1.46447],[42.537075,1.464278],[42.537086,1.46412],[42.537078,1.463961],[42.537053,1.4638],[42.536771,1.462215],[42.536691,1.461906],[42.536387,1.461077],[42.53634,1.460888],[42.536324,1.460755],[42.536339,1.460614],[42.536396,1.460452],[42.536544,1.460203],[42.536623,1.460073],[42.537224,1.459091],[42.53736,1.458982],[42.537636,1.458894],[42.537798,1.458808],[42.538423,1.458265],[42.538653,1.45814],[42.538816,1.4581],[42.538957,1.458076],[42.539402,1.458042],[42.539799,1.458013],[42.540067,1.45805],[42.540474,1.458182],[42.540574,1.4582],[42.540698,1.458189],[42.540802,1.458129],[42.540983,1.457848],[42.541208,1.457472],[42.541513,1.456989],[42.541712,1.456837],[42.541921,1.456761],[42.54206,1.456698],[42.542695,1.456246],[42.54303,1.455976],[42.543276,1.455689],[42.544252,1.454293],[42.544425,1.453931],[42.544548,1.453684],[42.544664,1.453534],[42.544817,1.453364],[42.544995,1.453237],[42.545609,1.452974],[42.545663,1.45295],[42.546018,1.452826],[42.546221,1.452744],[42.546326,1.452728],[42.546388,1.452718],[42.546503,1.4527],[42.547665,1.452627],[42.548065,1.452619],[42.548172,1.452622],[42.548812,1.452918],[42.549003,1.45305],[42.549364,1.453264],[42.549526,1.453341],[42.549737,1.453364],[42.550051,1.453434],[42.5503,1.453545],[42.550583,1.45376],[42.550873,1.453941],[42.551057,1.45401],[42.551192,1.454025],[42.5514,1.454081],[42.551612,1.454201],[42.551719,1.454219],[42.551877,1.454216],[42.551981,1.454193],[42.552177,1.454069],[42.552608,1.453818],[42.552756,1.453673],[42.552977,1.453321],[42.553132,1.453016],[42.553371,1.452628],[42.553538,1.452282],[42.553622,1.452085],[42.553669,1.451864],[42.553717,1.45147],[42.553729,1.451237],[42.553693,1.451022],[42.553598,1.450754],[42.553511,1.450494],[42.553473,1.45029],[42.553448,1.450139],[42.553441,1.449973],[42.553448,1.449755],[42.553472,1.449491],[42.553483,1.449206],[42.553458,1.448927],[42.553408,1.448661],[42.553282,1.448284],[42.553146,1.447941],[42.553076,1.44773],[42.553049,1.447455],[42.553079,1.447237],[42.553185,1.447077],[42.553351,1.446924],[42.55376,1.446725],[42.553895,1.446714],[42.55402,1.446753],[42.554155,1.446799],[42.554478,1.446926],[42.554618,1.446926],[42.554794,1.44693],[42.554906,1.446923],[42.555059,1.447049],[42.555652,1.447414],[42.555781,1.447515],[42.55589,1.447601],[42.555969,1.447661],[42.556132,1.447743],[42.556292,1.44779],[42.556452,1.447821],[42.556666,1.447794],[42.556853,1.447763],[42.557044,1.447712],[42.557203,1.447587],[42.557367,1.447428],[42.55762,1.447256],[42.5577,1.447203],[42.557784,1.447147],[42.557951,1.44698],[42.558134,1.44675],[42.558278,1.446575],[42.558391,1.446438],[42.558461,1.446255],[42.558539,1.446068],[42.558664,1.445959],[42.558831,1.44593],[42.559158,1.446027],[42.559397,1.446044],[42.559708,1.446092],[42.559973,1.44612],[42.560066,1.446033],[42.560128,1.445858],[42.560116,1.445671],[42.560105,1.445457],[42.560151,1.445181],[42.560167,1.444916],[42.560163,1.444881],[42.560155,1.444802],[42.560144,1.444698],[42.560124,1.444534],[42.560109,1.444304],[42.560055,1.444091],[42.559969,1.443779],[42.559992,1.443592],[42.560038,1.443339],[42.560093,1.443135],[42.560105,1.442771],[42.560123,1.442216],[42.560118,1.441885],[42.560085,1.441715],[42.560052,1.441571],[42.560034,1.441436],[42.56001,1.44124],[42.56001,1.441011],[42.560034,1.440744],[42.559999,1.440613],[42.559928,1.4405],[42.559766,1.440377],[42.559557,1.440221],[42.559215,1.440009],[42.559053,1.439908],[42.558927,1.439824],[42.558861,1.439737],[42.558816,1.439606],[42.558825,1.439429],[42.558873,1.43919],[42.558952,1.438717],[42.55895,1.438599],[42.558847,1.438356],[42.55873,1.438067],[42.55859,1.437902],[42.558319,1.437605],[42.558128,1.437412],[42.558077,1.437335],[42.558043,1.437199],[42.558046,1.437096],[42.558258,1.436579],[42.558316,1.436333],[42.558345,1.43616],[42.558321,1.435991],[42.558244,1.435837],[42.55809,1.4356],[42.558003,1.435427],[42.557926,1.435186],[42.557921,1.434722],[42.557921,1.43451],[42.557887,1.434365],[42.557824,1.434279],[42.557788,1.434146],[42.557692,1.433864],[42.55763,1.433517],[42.557607,1.433333],[42.557502,1.433196],[42.557286,1.433068],[42.556906,1.432861],[42.556709,1.432697],[42.556519,1.432622],[42.556175,1.43254],[42.55587,1.432517],[42.555552,1.432517],[42.555215,1.432524],[42.555067,1.432494],[42.554874,1.432462],[42.55471,1.432376],[42.554546,1.432258],[42.554456,1.43213],[42.554379,1.431968],[42.554314,1.431727],[42.554299,1.431501],[42.554286,1.430982],[42.554295,1.430493],[42.554356,1.430108],[42.554467,1.429777],[42.55459,1.429444],[42.554634,1.429239],[42.554697,1.428785],[42.554718,1.428476],[42.554703,1.428279],[42.55464,1.428031],[42.55443,1.427349],[42.554173,1.426436],[42.55407,1.426058],[42.553893,1.425334],[42.553777,1.425054],[42.55361,1.424826],[42.553427,1.424642],[42.553247,1.424511],[42.553002,1.424396],[42.552596,1.424315],[42.552348,1.424301],[42.552051,1.424283],[42.55156,1.424301],[42.551285,1.424324],[42.550726,1.424319],[42.550357,1.424243],[42.550181,1.424198],[42.549708,1.423959],[42.549451,1.423774],[42.549154,1.423369],[42.548884,1.422761],[42.54864,1.422282],[42.548401,1.421814],[42.548217,1.421553],[42.548037,1.4213],[42.547849,1.421106],[42.547403,1.420723],[42.5471,1.42042],[42.546908,1.420212],[42.546817,1.420105],[42.546747,1.420047],[42.54669,1.420016],[42.546602,1.419991],[42.546511,1.419971],[42.54646,1.419947],[42.546414,1.419907],[42.546384,1.419838],[42.54636,1.419741]],"RN320":[[42.564468,1.782071],[42.564515,1.782121],[42.564571,1.782181],[42.564766,1.782357],[42.564943,1.782514],[42.565232,1.782799],[42.565497,1.783081],[42.56557,1.783146],[42.565659,1.783207],[42.565942,1.783327],[42.566046,1.783395],[42.566142,1.783486],[42.566356,1.783764],[42.566505,1.784016],[42.566975,1.784871],[42.567025,1.785003],[42.56713,1.785393],[42.567222,1.785772],[42.567359,1.786477],[42.5674,1.786751],[42.567521,1.787845],[42.567537,1.788128],[42.567523,1.788318],[42.567484,1.788517],[42.567425,1.788712],[42.567164,1.789484],[42.567091,1.789663],[42.566672,1.790444],[42.56657,1.790688],[42.566507,1.790905],[42.566419,1.791407],[42.566333,1.791964],[42.566323,1.79212],[42.566331,1.792288],[42.566366,1.7925],[42.566517,1.792947],[42.566598,1.793222],[42.566648,1.793511],[42.566682,1.793806],[42.566726,1.794757],[42.566764,1.795586],[42.5668,1.79629],[42.566803,1.796604],[42.566785,1.796798],[42.566749,1.796926],[42.566667,1.797132],[42.56664,1.797246],[42.566618,1.797413],[42.566609,1.797631],[42.566631,1.797797],[42.566682,1.797969],[42.566753,1.798123],[42.566933,1.798406],[42.566984,1.79854],[42.567007,1.798671],[42.567016,1.798846],[42.567005,1.799033],[42.566976,1.79922],[42.566935,1.799379],[42.566853,1.799535],[42.566742,1.79968],[42.566631,1.799782],[42.566502,1.799884],[42.566341,1.799989],[42.565669,1.800328],[42.565542,1.800397],[42.565124,1.800671],[42.564667,1.800971],[42.564557,1.80107],[42.564452,1.801209],[42.564151,1.801705],[42.564018,1.801881],[42.563874,1.802025],[42.563748,1.802152],[42.563384,1.802663],[42.563255,1.802872],[42.56313,1.803091],[42.562942,1.803334],[42.562765,1.803581],[42.56268,1.803722],[42.562441,1.804232],[42.562378,1.804377],[42.562325,1.804552],[42.562247,1.80493],[42.561979,1.806084],[42.561849,1.806666],[42.561788,1.806867],[42.561731,1.80701],[42.561658,1.807137],[42.561381,1.807561],[42.561325,1.807655],[42.561271,1.807783],[42.560991,1.808523],[42.560792,1.809052],[42.560679,1.809289],[42.560383,1.809735],[42.560242,1.809947],[42.560083,1.810177],[42.559879,1.810445],[42.559688,1.810715],[42.559619,1.810842],[42.559576,1.810965],[42.559536,1.811096],[42.559491,1.811363],[42.559458,1.811691],[42.55942,1.812477],[42.559406,1.812564],[42.559375,1.812749],[42.559172,1.813527],[42.559098,1.813809],[42.559047,1.813995],[42.558943,1.814211],[42.558658,1.814806],[42.55839,1.815366],[42.558237,1.815682],[42.558067,1.816026],[42.557767,1.816604],[42.557237,1.817632],[42.557031,1.817992],[42.556961,1.818111],[42.556653,1.818669],[42.556557,1.81886],[42.556225,1.819427],[42.555156,1.82107],[42.554826,1.821699],[42.554406,1.822382],[42.554094,1.822973],[42.554004,1.823167],[42.553948,1.823327],[42.55389,1.823543],[42.553861,1.823706],[42.553838,1.823972],[42.55381,1.82407],[42.553758,1.824137],[42.553711,1.824171],[42.553652,1.824176],[42.553594,1.824152],[42.553562,1.824115],[42.553524,1.824041],[42.553511,1.82396],[42.553518,1.823863],[42.553558,1.823759],[42.553724,1.823514],[42.553809,1.823355],[42.553892,1.823166],[42.554211,1.822332],[42.554375,1.821904],[42.554561,1.821462],[42.554705,1.820999],[42.555407,1.819207],[42.555771,1.818062],[42.555792,1.817916],[42.555791,1.817671],[42.5558,1.817371],[42.555825,1.817189],[42.555874,1.817023],[42.555989,1.816696],[42.556036,1.816466],[42.556045,1.816249],[42.556024,1.816043],[42.555977,1.815889],[42.555908,1.815746],[42.555762,1.815441],[42.555531,1.81486],[42.555416,1.814569],[42.555345,1.814441],[42.55524,1.814321],[42.555104,1.814196],[42.55497,1.814121],[42.554899,1.814105],[42.55484,1.814113],[42.554787,1.814148],[42.554707,1.814229],[42.554358,1.814947],[42.554229,1.815219],[42.554116,1.815394],[42.554015,1.815509],[42.55392,1.815574],[42.553665,1.815716],[42.553361,1.815913],[42.553156,1.816041],[42.553009,1.816094],[42.552793,1.816139],[42.552701,1.81619],[42.552653,1.816268],[42.552628,1.816364],[42.552639,1.816491],[42.552692,1.816596],[42.552759,1.816634],[42.552864,1.816647],[42.553542,1.816515],[42.553725,1.816504],[42.553814,1.816533],[42.553938,1.816633],[42.554021,1.816742],[42.554109,1.816918],[42.55417,1.817069],[42.554197,1.817197],[42.554208,1.8174],[42.554168,1.817594],[42.554093,1.817815],[42.553977,1.818179],[42.553793,1.818766],[42.553642,1.819378],[42.553563,1.819681],[42.553463,1.819994],[42.553372,1.820186],[42.553249,1.820342],[42.553134,1.820522],[42.553044,1.820739],[42.552971,1.821049],[42.5529,1.82127],[42.552791,1.82149],[42.552663,1.821687],[42.552529,1.821912],[42.552152,1.822671],[42.551902,1.823196],[42.551848,1.823363],[42.551814,1.823595],[42.551767,1.823795],[42.551688,1.824036],[42.55165,1.82412],[42.55164,1.824143],[42.551594,1.824215],[42.551484,1.824362],[42.55141,1.824503],[42.551359,1.824675],[42.5513,1.824922],[42.551269,1.825124],[42.551158,1.826658],[42.551179,1.827383],[42.551217,1.828189],[42.551246,1.828609],[42.55134,1.829337],[42.551342,1.829561],[42.551269,1.830474],[42.551277,1.830629],[42.551328,1.831057],[42.551369,1.831308],[42.551423,1.831469],[42.551639,1.832043],[42.551674,1.832175],[42.551681,1.832305],[42.551674,1.832438],[42.551654,1.832597],[42.551602,1.832831],[42.551568,1.832927],[42.55154,1.832972],[42.551482,1.833011],[42.551312,1.833056],[42.551199,1.833103],[42.551107,1.833165],[42.551039,1.833271],[42.550992,1.833419],[42.550928,1.833962],[42.550843,1.834653],[42.550703,1.8354],[42.550631,1.835731],[42.550547,1.83591],[42.550424,1.836145],[42.550363,1.83637],[42.550225,1.837389],[42.550135,1.837983],[42.550011,1.840329],[42.55002,1.840684],[42.55006,1.840968],[42.550103,1.841158],[42.550223,1.841572],[42.550223,1.841664],[42.550208,1.841756],[42.550175,1.841829],[42.550129,1.841886],[42.550074,1.841923],[42.550035,1.841921],[42.549994,1.841916],[42.549948,1.841892],[42.549906,1.841847],[42.549869,1.841767],[42.549853,1.841659],[42.549887,1.840992],[42.549887,1.840698],[42.549818,1.840194],[42.549806,1.840049],[42.549809,1.839889],[42.549803,1.839556],[42.549738,1.83885],[42.549705,1.83841],[42.549662,1.837239],[42.549646,1.836538],[42.549685,1.835807],[42.549738,1.835083],[42.549742,1.834816],[42.549704,1.834369],[42.549694,1.833482],[42.549696,1.832991],[42.549703,1.832912],[42.549761,1.832596],[42.549768,1.832504],[42.549754,1.83242],[42.549733,1.832356],[42.549682,1.832291],[42.549595,1.832231],[42.549291,1.832097],[42.549218,1.832054],[42.549144,1.831996],[42.549069,1.831905],[42.549037,1.83182],[42.549016,1.831732],[42.549007,1.831676],[42.549037,1.831349],[42.549119,1.830754],[42.549125,1.8307],[42.549157,1.83041],[42.54915,1.830308],[42.549069,1.829937],[42.54896,1.829488],[42.548927,1.829248],[42.54885,1.828352],[42.548813,1.828093],[42.548752,1.827749],[42.548702,1.827604],[42.548655,1.827517],[42.548626,1.827464],[42.54854,1.82735],[42.548417,1.827258],[42.548287,1.827149],[42.548133,1.827043],[42.547853,1.826854],[42.547785,1.826806],[42.547669,1.826673],[42.547596,1.826534],[42.547529,1.8263],[42.547465,1.826018],[42.547391,1.825832],[42.547334,1.825745],[42.547267,1.825683],[42.547175,1.82563],[42.547019,1.825555],[42.54682,1.825459],[42.546611,1.82537],[42.546449,1.825331],[42.546295,1.825339],[42.546137,1.825373],[42.546018,1.825419],[42.545936,1.825481],[42.545877,1.825549],[42.545843,1.825624],[42.545724,1.825955],[42.54569,1.826021],[42.545653,1.82606],[42.545616,1.826093],[42.545557,1.826112],[42.545424,1.826109],[42.545104,1.826026],[42.545018,1.826016],[42.544927,1.826021],[42.544738,1.826062],[42.544388,1.826158],[42.54421,1.826222],[42.544086,1.826279],[42.543993,1.826335],[42.543837,1.826448],[42.543712,1.82653],[42.543322,1.826688],[42.543193,1.826752],[42.542873,1.82695],[42.542802,1.826984],[42.54259,1.827058],[42.542414,1.82715],[42.541957,1.82742],[42.541737,1.827524],[42.541221,1.827715],[42.54111,1.827746],[42.540979,1.827738],[42.540761,1.827665],[42.540636,1.8276],[42.540234,1.827338],[42.54017,1.827281],[42.540121,1.82722],[42.53987,1.826808],[42.539515,1.826005],[42.539441,1.825874],[42.539365,1.825775],[42.539263,1.825672],[42.539132,1.825568],[42.538841,1.825373],[42.53865,1.825243],[42.538063,1.824829],[42.537794,1.824658],[42.537628,1.824567],[42.537462,1.824495],[42.537276,1.824422],[42.537124,1.824421],[42.536924,1.824386],[42.536817,1.824337],[42.536744,1.824253],[42.536708,1.824143],[42.536685,1.824],[42.536621,1.823843],[42.536556,1.823762],[42.536472,1.82368],[42.536349,1.8236],[42.536035,1.8234]]};
function roadStatus(p){
 const cat=normalizedTraffic(p?.category),title=normalizedTraffic(p?.title);
 if(/color de la neu negra|carretera tallada|tall de carretera|carretera tancada|route fermee|road closed|carretera cortada/.test(cat)||/\bfase (negra|negre)\b|\btancament total\b|\bcarretera (tallada|tancada|cortada)\b|\broute fermee\b/.test(title))return 1;
 if(/color de la neu (groc|groga|taronja|vermell|vermella|roig)|equipaments? especials|cadenes|equipamiento especial/.test(cat)||/\bfase (groga|groc|taronja|vermella|vermell|roja)\b|equipaments? especials obligatoris|cadenes obligatories|cadenas obligatorias/.test(title))return 0;
 return null;
}
function roadKey(p){
 const t=normalizedTraffic(p?.title);
 if(/\b(?:rn|n)[ -]?320\b/.test(t))return 'RN320';
 if(/\bcg[ -]?2(?![ -]?a)\b/.test(t))return 'CG2';
 if(/\bcg[ -]?4\b/.test(t))return 'CG4';
 return null;
}
function personalPoints(snapshot){return ownerFresh(snapshot)&&Array.isArray(snapshot.incidents)?snapshot.incidents.slice(0,60).filter(p=>typeof p?.title==='string'&&typeof p.category==='string'&&p.title.length<=1000&&p.category.length<=200&&roadStatus(p)!==null):[];}

// Congestion notices are official geolocated points, not reconstructed road segments.
const congestionCopy={
 es:['Tráfico lento','Tráfico denso','Retenciones','avisos de tráfico','Puntos publicados por Mobilitat; no indican toda la longitud de la retención. Sin aviso no significa vía fluida.'],
 en:['Slow traffic','Heavy traffic','Congestion','traffic notices','Points published by Mobilitat; they do not show the full length of a queue. No notice does not mean clear roads.'],
 fr:['Trafic lent','Trafic dense','Bouchons','avis de circulation','Points publiés par Mobilitat ; ils ne représentent pas toute la longueur du bouchon. Absence d’avis ne signifie pas circulation fluide.'],
 ca:['Trànsit lent','Trànsit dens','Retencions','avisos de trànsit','Punts publicats per Mobilitat; no indiquen tota la longitud de la retenció. Sense avís no vol dir trànsit fluid.']};
const congestionColors=['#e87700','#c22222','#861b25'];
function congestionSymbol(count){
 const n=Math.max(2,Math.min(4,count));
 const rows=Array.from({length:n},(_,i)=>{const y=2+i*(28/n);return '<g transform="translate(0 '+y+') scale(1 '+(n===4?.80:1)+')"><path d="M5 3l3-3h11l4 3h4v4H4V4z"/><circle cx="9" cy="7" r="1.7"/><circle cx="22" cy="7" r="1.7"/></g>'}).join('');
 return '<svg aria-hidden="true" focusable="false" width="29" height="29" viewBox="0 0 32 32"><g fill="currentColor">'+rows+'</g></svg>';
}
function congestionSeverity(p){
 const cat=normalizedTraffic(p?.category),title=normalizedTraffic(p?.title),full=cat+' '+title;
 if(/\b(?:fi de|fin de|aixecament|sense|sin|without|clear|fluid|fluido|fluide)\b/.test(title))return null;
 if(roadStatus(p)!==null)return null;
 if(/\b(?:transit lent|trafico lento|traffic lent|trafic lent|slow traffic)\b/.test(title))return 0;
 if(/\b(?:transit dens|trafico denso|heavy traffic|trafic dense)\b/.test(title))return 1;
 if(/\b(?:retencions?|retenciones?|bouchons?|congestion|traffic jam)\b/.test(title))return 2;
 // A generic Retencions category is also used for dense notices: do not infer the maximum severity.
 if(/\b(?:retencions?|retenciones?|bouchons?|congestion)\b/.test(cat))return 1;
 return null;
}
function incidentCoordinates(p){return Number.isFinite(p?.lat)&&p.lat>=42.39&&p.lat<=42.72&&Number.isFinite(p.lng)&&p.lng>=1.37&&p.lng<=1.84;}
function congestionPoints(snapshot){return ownerFresh(snapshot)&&snapshot.incidentsAvailable!==false&&Array.isArray(snapshot.incidents)?snapshot.incidents.slice(0,60).filter(p=>typeof p?.title==='string'&&typeof p.category==='string'&&p.title.length<=1000&&p.category.length<=200&&congestionSeverity(p)!==null):[];}

function ownerRoadShape(p){
 const line=ownerRoadLines[roadKey(p)];if(!line||!Number.isFinite(p.lat)||!Number.isFinite(p.lng))return null;
 const x=p.lat*111.2,y=p.lng*82;let best=null;
 for(let i=0;i<line.length-1;i++){
  const a=line[i],b=line[i+1],dx=(b[0]-a[0])*111.2,dy=(b[1]-a[1])*82,den=dx*dx+dy*dy;if(!den)continue;
  const f=Math.max(0,Math.min(1,((x-a[0]*111.2)*dx+(y-a[1]*82)*dy)/den));
  const q=[a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])],d=Math.hypot((q[0]-p.lat)*111.2,(q[1]-p.lng)*82);
  if(!best||d<best.d)best={i,q,d};
 }
 // A distant point or one beyond the mapped approach is not a verified match.
 if(!best||best.d>0.15)return null;
 const path=[best.q,...line.slice(best.i+1)];return path.length>1?path:null;
}
const chainWheelSvg='<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="17" fill="#fff" stroke="#0564c8" stroke-width="2"/><circle cx="18" cy="18" r="12" fill="#18202c"/><circle cx="18" cy="18" r="6.3" fill="#cbd5e1" stroke="#fff" stroke-width="1"/><circle cx="18" cy="18" r="2" fill="#46566a"/><g stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M11 7l4 4 6 0 4-4M7 11l4 4v6l-4 4M11 29l4-4h6l4 4M29 11l-4 4v6l4 4"/><path d="M9 10l3 3m15-3-3 3M9 26l3-3m15 3-3-3"/></g></svg>';
function mountOwnerMarkers(snapshot,selected=0){
 if(!map||!window.L)return;
 if(ownerLayer)ownerLayer.clearLayers();else ownerLayer=L.layerGroup().addTo(map);
 const bounds=[[42.58060437357728,1.6607585617258758]];
 for(const p of personalPoints(snapshot).sort((a,b)=>roadStatus(a)-roadStatus(b))){
  const line=ownerRoadShape(p);
  const color=personalColors[roadStatus(p)],popup=document.createElement('div');popup.textContent=p.category+': '+p.title+(line?' · '+personalMapCopy.es[1]:'');
  if(!line){if(incidentCoordinates(p)){L.circleMarker([p.lat,p.lng],{radius:8,color:'#fff',weight:2,fillColor:color,fillOpacity:1}).addTo(ownerLayer).bindPopup(popup);bounds.push([p.lat,p.lng]);}continue;}
  L.polyline(line,{color:'#ffffff',weight:8,opacity:.9,interactive:false}).addTo(ownerLayer);
  L.polyline(line,{color,weight:5,opacity:1,lineCap:'round',lineJoin:'round'}).addTo(ownerLayer).bindPopup(popup);bounds.push(...line);
  if(roadStatus(p)===0){const icon=L.divIcon({className:'traffic-chain-start',html:chainWheelSvg,iconSize:[36,36],iconAnchor:[18,18]});const label=p.title;const message=document.createElement('div');message.textContent=label;L.marker(line[0],{icon,title:label,alt:label,keyboard:true,zIndexOffset:1000}).addTo(ownerLayer).bindPopup(message);}
 }
 // Show congestion and winter together in both owner tabs.
 for(const p of congestionPoints(snapshot)){
  if(!incidentCoordinates(p))continue;
  const color=congestionColors[congestionSeverity(p)],popup=document.createElement('div');popup.textContent=p.category+': '+p.title;
  const icon=L.divIcon({className:'traffic-congestion-pin',html:'<span aria-hidden="true" style="box-sizing:border-box;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;border:3px solid white;color:white;background:'+color+';box-shadow:0 2px 6px #0008">'+congestionSymbol(congestionSeverity(p)+2)+'</span>',iconSize:[38,38],iconAnchor:[19,19],popupAnchor:[0,-17]});
  L.marker([p.lat,p.lng],{icon,title:p.title,alt:p.title,keyboard:true,zIndexOffset:750}).addTo(ownerLayer).bindPopup(popup);bounds.push([p.lat,p.lng]);
 }
 if(bounds.length>1){map.invalidateSize();map.fitBounds(bounds,{padding:[22,30],maxZoom:12});}
}
function portCondition(snapshot){
 const incidents=personalPoints(snapshot).filter(p=>roadKey(p)==='CG2'&&/envalira/.test(normalizedTraffic(p.title))&&!/tunel|tunnel/.test(normalizedTraffic(p.title)));
 return incidents.some(p=>roadStatus(p)===1)?'closed':incidents.some(p=>roadStatus(p)===0)?'snow':'normal';
}
// Private CODETEST: Soldeu proxy from Spain, Tarter proxy from France.
// Subtract one minute at the owner's request; these are estimates, not direct measurements.
const borderEstimateCopy={
 es:['Frontera española','Frontera francesa','Incles','Sin dato','Tiempos de tránsito · Incles','Estimación: España por Soldeu, Francia por El Tarter, menos 1 min. Calculada con tiempos publicados por Mobilitat respecto al km 0; Francia: base túnel; puerto +11 min (+7 min si aviso de nieve en Envalira). Son estimaciones, no tiempos medidos del puerto.','Hora publicada más antigua (zona horaria no indicada)'],
 en:['Spanish border','French border','Incles','Unavailable','Journey times · Incles','Estimate: Spain via Soldeu, France via El Tarter, minus 1 min. Calculated from Mobilitat times relative to km 0; France: tunnel baseline; pass +11 min (+7 min if Envalira snow alert). Estimates, not measured pass times.','Oldest published time (timezone unspecified)'],
 fr:['Frontière espagnole','Frontière française','Incles','Indisponible','Temps de trajet · Incles','Estimation : Espagne via Soldeu, France via El Tarter, moins 1 min. Calcul à partir des temps Mobilitat par rapport au km 0 ; France : tunnel de référence ; col +11 min (+7 min si alerte neige à Envalira). Estimations, pas de mesures du col.','Heure publiée la plus ancienne (fuseau non indiqué)'],
 ca:['Frontera espanyola','Frontera francesa','Incles','Sense dada','Temps de trànsit · Incles','Estimació: Espanya via Soldeu, França via el Tarter, menys 1 min. Calculada amb els temps de Mobilitat respecte al km 0; França: túnel de referència; port +11 min (+7 min si avís de neu a Envalira). Estimacions, no mesures del port.','Hora publicada més antiga (fus horari no indicat)']};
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
 const keys=document.createElement('div');keys.className='traffic-official-links';for(let i=0;i<personalColors.length;i++){const label=document.createElement('span');label.style.color='#173342';label.style.background='#f0f5f6';label.style.borderRadius='8px';label.style.padding='4px 7px';const dot=document.createElement('span');dot.textContent='━ ';dot.style.color=personalColors[i];const name=document.createElement('span');name.textContent=pm[i+2];label.append(dot,name);keys.append(label);}
 const trafficLabels=congestionCopy[lang]||congestionCopy.es;
 for(let i=0;i<congestionColors.length;i++){const label=document.createElement('span');label.style.cssText='color:#173342;background:#f0f5f6;border-radius:8px;padding:4px 7px';const dot=document.createElement('span');dot.innerHTML=congestionSymbol(i+2);dot.style.color=congestionColors[i];dot.style.verticalAlign='middle';const name=document.createElement('span');name.textContent=trafficLabels[i];label.append(dot,name);keys.append(label);}
 const congestionNote=document.createElement('p');congestionNote.className='traffic-note';congestionNote.textContent=trafficLabels[4];
 const journeys=document.createElement('div');journeys.className='traffic-owner-journeys';
 live.append(mapHeading,target,legend,keys,congestionNote,journeys);
 const buttons=[1,2].map(n=>{const b=document.createElement('button');b.type='button';b.className='link traffic-link';b.textContent=t[n];tabs.append(b);return b;});
 const add=(path,label)=>{const a=document.createElement('a');a.className='link traffic-link';a.href=path.startsWith('https://')?path:base+path;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;links.append(a);};
 function select(n){el.dataset.ownerSelected=String(n);buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===n));b.style.background=i===n?'#173342':'';b.style.color=i===n?'#fff':'';});links.replaceChildren();
  const c=ownerStatusCopy[lang]||ownerStatusCopy.es;
  if(validOwnerSnapshot(snapshot)){const stamp=new Intl.DateTimeFormat(lang,{timeZone:'Europe/Andorra',dateStyle:'short',timeStyle:'short'}).format(new Date(snapshot.capturedAt));const summary=snapshot.incidentsAvailable===false?pm[6]:personalPoints(snapshot).length+' '+pm[5]+' · '+congestionPoints(snapshot).length+' '+trafficLabels[3];status.textContent=c[0]+': '+stamp+' · '+(ownerFresh(snapshot)?(summary||c[2]):c[1]);}
  else status.textContent=t[3];
  incidents.replaceChildren();for(const p of personalPoints(snapshot)){const li=document.createElement('li');li.textContent=p.category+': '+p.title+(ownerRoadShape(p)?'':' · '+pm[4]);li.style.borderLeft='5px solid '+personalColors[roadStatus(p)];li.style.paddingLeft='8px';incidents.append(li);}
  for(const p of congestionPoints(snapshot)){const li=document.createElement('li');li.textContent=p.title;li.style.borderLeft='5px solid '+congestionColors[congestionSeverity(p)];li.style.paddingLeft='8px';incidents.append(li);}
  journeys.replaceChildren();if(n===0){add('',t[4]);add('temps-recorregut',t[5]);add('totes-incidencies',t[6]);
   const b=borderEstimateCopy[lang]||borderEstimateCopy.es,h=document.createElement('h4');h.textContent=b[4];journeys.append(h);
   const note=document.createElement('p');note.className='traffic-note';note.textContent=b[5];journeys.append(note);
   const labels=[[b[0],b[2]],[b[2],b[0]],[b[1],b[2]],[b[2],b[1]]];
   borderEstimates(snapshot).forEach((j,i)=>{const row=document.createElement('div');row.className='traffic-option';const name=document.createElement('strong');name.textContent=labels[i].join(' → ');const val=document.createElement('b');val.textContent=j.minutes===undefined?b[3]:(i<2?'≈ '+j.minutes+' min':pm[7]+': ≈ '+j.minutes+' min');row.append(name,val);if(i>=2){const port=document.createElement('b'),condition=portCondition(snapshot);port.textContent=pm[8]+': '+(condition==='closed'?pm[9]:j.minutes===undefined?b[3]:'≈ '+(j.minutes+11+(condition==='snow'?7:0))+' min');row.append(port);}if(j.updatedAt){const time=document.createElement('small');time.textContent=b[6]+': '+j.updatedAt.slice(0,16).replace('T',' ');row.append(time);}journeys.append(row);});}
  else {add('totes-incidencies',t[6]);add('',t[7]);add('colors-neu',t[8]);}
  const alerts={es:['Avisos oficiales · Telegram ↗','Avisos oficiales · WhatsApp ↗'],en:['Official alerts · Telegram ↗','Official alerts · WhatsApp ↗'],fr:['Alertes officielles · Telegram ↗','Alertes officielles · WhatsApp ↗'],ca:['Avisos oficials · Telegram ↗','Avisos oficials · WhatsApp ↗']}[lang];add('https://t.me/MobilitatAndorra',alerts[0]);add('https://whatsapp.com/channel/0029VakPMSR9Gv7XYi0uAP1P',alerts[1]);
  if(el.isConnected)mountOwnerMarkers(snapshot,n);
 }
 buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
 card.append(tabs,status,links,live,incidents);const baseCard=el.querySelector('.traffic-card');if(baseCard)el.insertBefore(card,baseCard);else el.append(card);select(initial===1?1:0);
}
// Only rendered for the server-validated CODETEST reservation.
function renderOwnerInclesCamera(el,lang){
 const t=copy[lang]||copy.es,labels=pilotCopy[lang]||pilotCopy.es;
 const url='https://imgs.mobilitat.ad/prod/Incles.gif';
 const card=document.createElement('section');card.className='card traffic-owner-incles';
 const title=document.createElement('h3');title.textContent=t.incles;
 const img=document.createElement('img');img.alt=t.incles;img.referrerPolicy='no-referrer';img.loading='eager';img.decoding='async';img.width=470;img.height=320;img.style.cssText='display:block;width:100%;height:auto;max-width:680px;margin:8px auto;border-radius:12px;background:#d6e5e8;object-fit:contain';
 const caption=document.createElement('p');caption.className='traffic-note';caption.setAttribute('role','status');caption.textContent=labels[1];
 const link=document.createElement('a');link.className='link traffic-link';link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=t.inclesLink+' ↗';
 img.addEventListener('load',()=>{img.hidden=false;caption.textContent=labels[1]});
 img.addEventListener('error',()=>{img.hidden=true;img.style.display='none';caption.textContent=ui[lang][2]});
 card.append(title,img,caption,link);
 el.querySelector('.traffic-header').after(card);
 img.src=url;
}
function render(root,lang=window.RefugeI18n.language,access=null){
  const t=copy[lang]||copy.es; lang=copy[lang]?lang:'es'; const u=ui[lang]; dispose();
  const el=document.createElement('section');el.className='refuge-traffic';el.lang=lang;el.dataset.pilotState='off';el.dataset.trafficGuest=String(access?.confirmed===true);el.dataset.ownerTraffic=String(access?.ownerTraffic===true);el.setAttribute('data-i18n-fixed','');
  const link=(path,label)=>'<a class="link traffic-link" href="'+base+path+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
  const buttons='<div class="traffic-official-links">'+link('',officialButtons[lang][0])+'</div>';
  el.innerHTML='<header class="traffic-header"><h2>🚗 '+t.heading+'</h2><label><span class="traffic-sr">'+t.language+'</span><select class="traffic-language" aria-label="'+t.language+'"><option value="es">ES</option><option value="en">EN</option><option value="fr">FR</option><option value="ca">CA</option></select></label></header>'
   +'<div class="card traffic-card"><h3>'+u[0]+'</h3><p class="traffic-note">'+u[1]+'</p><div class="traffic-andorra-map" aria-label="'+u[0]+'" style="height:clamp(240px,50vh,420px);border:1px solid #d6e5e8;border-radius:12px;overflow:hidden;margin:10px 0"></div>'+buttons+'</div>'+(access?.confirmed===true?'<div class="traffic-guest-status" hidden></div>':'');
  if(access?.ownerTraffic===true){el.dataset.ownerSnapshot=snapshotKey(access.snapshot);renderOwnerInclesCamera(el,lang);renderOwnerPanel(el,lang,access.snapshot,access.selected);}
  root.replaceChildren(el);if(access?.ownerTraffic===true){el.querySelector('.traffic-card')?.remove();mountMap(el,u);mountOwnerMarkers(access.snapshot,el.dataset.ownerSelected==='1'?1:0);}else mountMap(el,u);
  const select=el.querySelector('select');select.value=lang;select.addEventListener('change',()=>{render(root,select.value,access);root.querySelector('select').focus()});
}
window.RefugeTraffic={render,snapshotKey};
})();
