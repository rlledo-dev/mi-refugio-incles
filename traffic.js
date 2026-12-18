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
let map=null,observer=null;
function dispose(){
 if(observer){observer.disconnect();observer=null}
 if(map){map.remove();map=null}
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
 if(/^color de la neu (?:verd[ae]?|groc|groga|vermell[ae]?|roig|roja|negre|negra)$/.test(cat))return true;
 if((!cat||/^(?:incidenc(?:ia|ies)|avis(?:os)?|general|carreteres|transit)$/.test(cat))&&/^fase (?:groga|vermella|roja|negra)\s*[-:–]?\s*(?:cg|cs)\s*-?\s*\d+\b/.test(title))return true;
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
function render(root,lang=window.RefugeI18n.language,pilot=null){
  const t=copy[lang]||copy.es; lang=copy[lang]?lang:'es'; const u=ui[lang]; dispose();
  const el=document.createElement('section');el.className='refuge-traffic';el.lang=lang;el.dataset.pilotState=pilot?(pilot.camera?'camera':'test'):'off';el.setAttribute('data-i18n-fixed','');
  const link=(path,label)=>'<a class="link traffic-link" href="'+base+path+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
  const buttons='<div class="traffic-official-links" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px">'+officialPaths.map((path,i)=>'<a class="link traffic-link" style="display:flex;align-items:center;justify-content:center;text-align:center;box-sizing:border-box;width:100%;min-height:52px;margin:0;padding:8px;line-height:1.24;overflow-wrap:anywhere" href="'+base+path+'" target="_blank" rel="noopener noreferrer">'+officialButtons[lang][i]+' ↗</a>').join('')+'</div>';
  const row=(label,value,note)=>'<div class="traffic-route"><div><strong>'+label+'</strong><small>'+note+'</small></div><b>'+value+'</b></div>';
  const routeOption=(title,distance,time,cost)=>'<div class="traffic-option"><strong>'+title+'</strong><b>'+time+' min</b><span>'+distance+' km · '+cost+'</span></div>';
  el.innerHTML='<header class="traffic-header"><h2>🚗 '+t.heading+'</h2><label><span class="traffic-sr">'+t.language+'</span><select class="traffic-language" aria-label="'+t.language+'"><option value="es">ES</option><option value="en">EN</option><option value="fr">FR</option><option value="ca">CA</option></select></label></header>'
   +'<div class="card traffic-card"><h3>'+t.incles+'</h3><figure style="margin:8px 0 12px"><figcaption style="margin-bottom:6px;padding:6px 9px;border-radius:8px;background:#fff0d0;color:#563c08;font-weight:700;font-size:.92em">'+simulatedCamera[lang]+'</figcaption><img src="./imagenes/actividades/camara-incles-simulada.svg?v=1" alt="" width="680" height="236" style="display:block;width:100%;height:auto;border-radius:12px"></figure><a class="link traffic-link" href="https://imgs.mobilitat.ad/prod/Incles.gif" target="_blank" rel="noopener noreferrer">'+t.inclesLink+' ↗</a></div>'
   +'<div class="card traffic-card"><h3>'+u[0]+'</h3><p class="traffic-note">'+u[1]+'</p><div class="traffic-andorra-map" aria-label="'+u[0]+'" style="height:clamp(240px,50vh,420px);border:1px solid #d6e5e8;border-radius:12px;overflow:hidden;margin:10px 0"></div>'+buttons+'</div>'
   +'<div class="card traffic-card"><h3>'+t.journey+'</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:10px">'
   +'<section class="traffic-option traffic-spain-access" style="align-content:start">'+(pilot?.readSnapshot?'<strong>'+travelFlag('es')+t.esIn+'</strong><div class="traffic-option"><b>—</b><span>'+snapshotCopy[lang][4]+'</span></div>':'<strong>🇪🇸 '+t.esIn+'</strong><div class="traffic-option"><strong>'+u[5]+'</strong><b>54 min</b><span>'+officialButtons[lang][4]+'</span></div>')+'</section>'
   +'<section class="traffic-option" style="align-content:start"><strong>'+(pilot?.readSnapshot?travelFlag('fr'):'🇫🇷 ')+t.frIn+'</strong><div class="traffic-options">'+routeOption(t.tunnel,lang==='en'?'13.6':'13,6',19,t.toll)+routeOption(t.port,lang==='en'?'20.8':'20,8',34,t.free)+'</div><p class="traffic-note">'+t.reference+'</p></section>'
   +'</div>'+link('temps-recorregut',t.journey+' · Mobilitat')+'</div>'
   +'<p class="traffic-note">'+t.source+'</p>';
  if(pilot){
    const labels=pilotCopy[lang];
    const badge=document.createElement('p');badge.className='traffic-note';badge.textContent=labels[2];el.querySelector('header').after(badge);
    if(pilot.camera===true){
      const fig=el.querySelector('figure'),fallback=fig.querySelector('img'),caption=fig.querySelector('figcaption');
      const live=new Image();live.alt=labels[1];live.referrerPolicy='no-referrer';live.width=680;live.height=236;live.style.cssText=fallback.style.cssText;
      live.addEventListener('load',()=>{if(fig.isConnected){caption.textContent=labels[1];fallback.replaceWith(live)}},{once:true});
      const official=el.querySelector('figure + a');
      if(official){
        const source=new URL(official.href);
        const refresh=()=>{
          source.searchParams.set('t',String(Math.floor(Date.now()/120000)*120000));
          const current=source.href;
          official.href=current;
          if(live.src!==current)live.src=current;
        };
        refresh();
        official.addEventListener('click',refresh);
        official.addEventListener('auxclick',refresh);
      }
    }
  }
  root.replaceChildren(el);mountMap(el,u);
  if(pilot?.readSnapshot)pilot.readSnapshot().then(data=>renderPilotSnapshot(el,lang,data)).catch(()=>{});
  const select=el.querySelector('select');select.value=lang;select.addEventListener('change',()=>{render(root,select.value,pilot);root.querySelector('select').focus()});
}
window.RefugeTraffic={render};
})();
