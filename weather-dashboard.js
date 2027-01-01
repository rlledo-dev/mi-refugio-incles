
(function(){
'use strict';
const POINTS=[{name:'El Tarter',lat:42.5799,lon:1.6484,alt:1700},{name:'Pistas altas',lat:42.585,lon:1.665,alt:2400}];
const WORDS={
es:['Meteo y nieve','Pistas altas','Ahora','Sensación térmica','Nieve hoy','Viento','Rachas','Precipitación','Previsión por franjas','Hoy','Mañana','Previsión de 8 días','Comparación de cotas','Diferencia','Previsión orientativa. Consulta el estado de pistas antes de esquiar.','Previsión oficial de Andorra','Actualizado','Cargando…','No se pudo cargar','Reintentar','Despejado','Parcialmente nuboso','Cubierto','Niebla','Lluvia','Nieve','Tormenta','Sin datos','Nieve prevista','Máx. viento','Prob. precipitación','Viento medio','Racha máxima','Mínima','Máxima'],
en:['Weather & snow','Upper slopes','Now','Feels like','Snow today','Wind','Gusts','Precipitation','Forecast by time of day','Today','Tomorrow','8-day forecast','Elevation comparison','Difference','Forecast only. Check slope conditions before skiing.','Official Andorra forecast','Updated','Loading…','Could not load forecast','Retry','Clear','Partly cloudy','Overcast','Fog','Rain','Snow','Thunderstorm','No data','Expected snowfall','Max wind','Precip. chance','Mean wind','Max gust','Low','High'],
fr:['Météo et neige','Haut des pistes','Maintenant','Ressenti','Neige aujourd’hui','Vent','Rafales','Précipitations','Prévisions par tranche horaire','Aujourd’hui','Demain','Prévisions sur 8 jours','Comparaison des altitudes','Écart','Prévisions indicatives. Consultez l’état des pistes avant de skier.','Météo officielle d’Andorre','Mis à jour','Chargement…','Prévisions indisponibles','Réessayer','Dégagé','Partiellement nuageux','Couvert','Brouillard','Pluie','Neige','Orage','Sans données','Neige prévue','Vent max.','Prob. précipitations','Vent moyen','Rafale max.','Minimale','Maximale'],
ca:['Meteo i neu','Pistes altes','Ara','Sensació tèrmica','Neu avui','Vent','Ratxes','Precipitació','Previsió per franges','Avui','Demà','Previsió de 8 dies','Comparació de cotes','Diferència','Previsió orientativa. Consulta l’estat de pistes abans d’esquiar.','Previsió oficial d’Andorra','Actualitzat','Carregant…','No s’ha pogut carregar','Reintenta','Cel serè','Parcialment ennuvolat','Ennuvolat','Boira','Pluja','Neu','Tempesta','Sense dades','Neu prevista','Vent màx.','Prob. precipitació','Vent mitjà','Ratxa màx.','Mínima','Màxima']};
let selected=0,forecastOffset=0,timer,request=0,active=null;
 const expandedForecastDays=new Set();
const lang=()=>window.RefugeI18n?.language||document.documentElement.lang||'es';
const locale=()=>({es:'es-ES',en:'en-GB',fr:'fr-FR',ca:'ca-AD'})[lang()]||'es-ES';
const t=i=>(WORDS[lang()]||WORDS.es)[i];
const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const valid=n=>typeof n==='number'&&Number.isFinite(n);
const fmt=(n,suffix='',digits=0)=>valid(n)?n.toLocaleString(locale(),{minimumFractionDigits:digits,maximumFractionDigits:digits})+suffix:'—';
const pointName=i=>i===0?'El Tarter':t(1);
const SNOW_LABELS={es:['Cota de nieve','Isoterma 0 °C','Cota prevista','Sin dato de cota','Altitud sobre el mar','No indica nieve acumulada ni garantiza precipitación.'],en:['Snow line','Freezing level','Forecast snow line','Snow line unavailable','Elevation above sea level','Does not indicate accumulated snow or guarantee precipitation.'],fr:['Limite pluie-neige','Isotherme 0 °C','Limite prévue','Limite indisponible','Altitude au-dessus de la mer','Ne correspond pas à la neige accumulée et ne garantit pas de précipitations.'],ca:['Cota de neu','Isoterma 0 °C','Cota prevista','Cota no disponible','Altitud sobre el mar','No indica neu acumulada ni garanteix precipitació.']};
const sl=i=>(SNOW_LABELS[lang()]||SNOW_LABELS.es)[i];
function snowAt(f){const h=f.hourly||{},i=(h.time||[]).indexOf((f.regionalSnowTime||f.current?.time||'').slice(0,13)+':00');return {snow:i>=0?h.snowfall_height?.[i]:null,freeze:i>=0?h.freezing_level_height?.[i]:null}}
function snowRange(h,ids){const a=ids.map(i=>h.snowfall_height?.[i]).filter(v=>valid(v)&&v>=0);if(!a.length)return '—';const lo=Math.round(Math.min(...a)/10)*10,hi=Math.round(Math.max(...a)/10)*10;return lo===hi?fmt(lo,' m'):fmt(lo)+'–'+fmt(hi,' m')}
function snowValue(v){return valid(v)&&v>=0?fmt(Math.round(v/10)*10,' m'):'—'}
function snowDiagram(f){const x=snowAt(f),p=panel(sl(0)),graph=node('div','rw-snowgraph'),mountain=node('div','rw-snowmountain');const levels=[1700,2400];const lo=Math.min(1200,valid(x.snow)?x.snow-250:1200),hi=Math.max(2900,valid(x.snow)?x.snow+250:2900);const pos=v=>100*(hi-v)/(hi-lo);for(const [i,v] of levels.entries()){const mark=node('div','rw-altmark',pointName(i)+' · '+fmt(v,' m'));mark.style.top=pos(v)+'%';graph.append(mark)}const refuge=node('div','rw-refugemark');refuge.style.top=pos(1748)+'%';refuge.append(node('span','','🏠 Mi Refugio en Incles · '+fmt(1748,' m')));graph.append(refuge);if(valid(x.snow)&&x.snow>=0){const line=node('div','rw-snowline',sl(0)+' · '+snowValue(x.snow));line.style.top=pos(x.snow)+'%';if(Math.abs(pos(x.snow)-pos(1748))<12)line.classList.add('rw-snowline-near-refuge');graph.append(line);mountain.style.setProperty('--snow-cut',pos(x.snow)+'%')}else{mountain.classList.add('rw-no-snowline')}graph.prepend(mountain);p.append(graph);const stats=node('div','rw-snowstats');stats.append(metric(sl(0),snowValue(x.snow),'🏔️'),metric(sl(1),snowValue(x.freeze),'🌡️'));p.append(stats,node('p','rw-note',sl(5)),node('div','rw-source','Open-Meteo · DWD ICON Seamless · Copernicus DEM'));return p}
function condition(c,night=false){
 if(!valid(c))return ['—',t(27),night?'night':'cloud'];
 if(c===0)return [night?'🌙':'☀️',t(20),night?'night':'clear'];
 if(c===1||c===2)return [night?'☁️':'🌤️',t(21),night?'night':'clear'];
 if(c===3)return ['☁️',t(22),night?'night':'cloud'];
 if(c===45||c===48)return ['🌫️',t(23),'cloud'];
 if([71,73,75,77,85,86].includes(c))return ['🌨️',t(25),'snow'];
 if(c>=95)return ['⛈️',t(26),'rain'];
 if(c>=51&&c<=82)return ['🌧️',t(24),'rain'];
 return ['—',t(27),'cloud'];
}
function metric(label,value,icon){const e=node('div','rw-metric');e.append(node('small','',icon+' '+label),node('strong','',value));return e}
function panel(title){const p=node('section','rw-panel');p.append(node('h3','',title));return p}
function current(f){const h=f.hourly||{},i=(h.time||[]).indexOf((f.current?.time||'').slice(0,13)+':00');const get=k=>valid(f.current?.[k])?f.current[k]:i>=0?h[k]?.[i]:null;return {temp:get('temperature_2m'),feel:get('apparent_temperature'),wind:get('wind_speed_10m'),gust:get('wind_gusts_10m'),code:f.current?.weather_code,night:f.current?.is_day===0}}
const FORECAST_WORDS={
 es:['Nieve prevista','Próximos 8 días','Previsión detallada','Mañana','Tarde','Noche','Cielo','Temperatura','Viento','Rachas','Prob. precipitación','Lluvia','Anterior','Siguiente','Desliza para ver más días','06–12 h · 12–18 h · 18–06 h del día siguiente. El gráfico suma por día natural.','Humedad'],
 en:['Expected snowfall','Next 8 days','Detailed forecast','Morning','Afternoon','Night','Sky','Temperature','Wind','Gusts','Precip. chance','Rain','Previous','Next','Swipe for more days','06–12 h · 12–18 h · 18–06 h next day. Chart totals are calendar days.','Humidity'],
 fr:['Neige prévue','8 prochains jours','Prévisions détaillées','Matin','Après-midi','Nuit','Ciel','Température','Vent','Rafales','Prob. précipitations','Pluie','Précédent','Suivant','Faites défiler pour voir les autres jours','06–12 h · 12–18 h · 18–06 h le lendemain. Le graphique totalise les jours calendaires.','Humidité'],
 ca:['Neu prevista','Pròxims 8 dies','Previsió detallada','Matí','Tarda','Nit','Cel','Temperatura','Vent','Ratxes','Prob. precipitació','Pluja','Anterior','Següent','Desplaça per veure més dies','06–12 h · 12–18 h · 18–06 h del dia següent. El gràfic suma per dia natural.','Humitat']
};
const fw=i=>(FORECAST_WORDS[lang()]||FORECAST_WORDS.es)[i];
 const detailHoursWords={es:['Ver franjas de dos horas','Volver a tres franjas','06–06 h del día siguiente · franjas de 2 h.'],en:['Show two-hour intervals','Return to three periods','06:00–06:00 next day · two-hour intervals.'],fr:['Afficher les tranches de deux heures','Revenir à trois tranches','06 h–06 h le lendemain · tranches de 2 h.'],ca:['Mostra franges de dues hores','Torna a tres franges','06–06 h de l’endemà · franges de 2 h.']};
 const dh=i=>(detailHoursWords[lang()]||detailHoursWords.es)[i];
 function forecastSlots(f,day){
  const date=f.daily?.time?.[day],expanded=day<2&&expandedForecastDays.has(date);
  return expanded?Array.from({length:12},(_,i)=>({period:null,hourSlot:i,label:String((6+2*i)%24).padStart(2,'0')+'–'+String((8+2*i)%24).padStart(2,'0')})):Array.from({length:3},(_,i)=>({period:i,hourSlot:null,label:['AM','PM','N'][i]}));
 }
function aggregate(h,key,ids,kind){const a=ids.map(i=>h[key]?.[i]).filter(valid);if(a.length!==ids.length||!a.length)return null;return kind==='sum'?a.reduce((x,y)=>x+y,0):kind==='max'?Math.max(...a):a.reduce((x,y)=>x+y,0)/a.length}
function periodValues(f,day,period,hourSlot=null){
 const h=f.hourly||{},date=f.daily?.time?.[day],next=f.daily?.time?.[day+1],times=h.time||[];
 const detailed=hourSlot!==null,start=detailed?6+hourSlot*2:[6,12,18][period],end=detailed?start+2:[12,18,30][period];
 const ids=times.map((v,i)=>{const hour=+v.slice(11,13),relative=v.startsWith(date+'T')?hour:next&&v.startsWith(next+'T')?hour+24:-1;return relative>=start&&relative<end?i:-1}).filter(i=>i>=0);
 const full=ids.length===end-start,a=(k,kind)=>full?aggregate(h,k,ids,kind):null;
 const phases=ids.map(i=>h.weather_code?.[i]).filter(valid),snow=phases.find(x=>[71,73,75,77,85,86].includes(x)),rain=phases.find(x=>x>=51&&x<=82),storm=phases.find(x=>x>=95);
 const code=full?storm??snow??rain??phases[Math.floor(phases.length/2)]:null;
 const dirs=ids.map(i=>h.wind_direction_10m?.[i]).filter(valid);
 let direction=null;if(full&&dirs.length===ids.length){const x=dirs.reduce((v,k)=>v+Math.sin(k*Math.PI/180),0),y=dirs.reduce((v,k)=>v+Math.cos(k*Math.PI/180),0);if(Math.hypot(x,y)/dirs.length>.1)direction=(Math.atan2(x,y)*180/Math.PI+360)%360;}
 const rs=a('rain','sum'),ss=a('showers','sum');
 return {sky:condition(code,detailed?start>=18:period===2),temp:a('temperature_2m'),feel:a('apparent_temperature'),snow:a('snowfall','sum'),wind:a('wind_speed_10m'),gust:a('wind_gusts_10m','max'),direction,prob:a('precipitation_probability','max'),humidity:a('relative_humidity_2m'),rain:valid(rs)&&valid(ss)?rs+ss:null,line:full?snowRange(h,ids):'—',freeze:full?snowValue(a('freezing_level_height')):'—'};
}
function forecastView(f){
 const d=f.daily||{},dates=(d.time||[]).slice(0,8),p=panel(fw(0)),head=node('div','rw-forecast-head');
 const slots=dates.map((_,i)=>forecastSlots(f,i));
 const total=dates.map((_,i)=>d.snowfall_sum?.[i]);const sum=total.length===dates.length&&total.length&&total.every(valid)?total.reduce((a,b)=>a+b,0):null;
 head.append(node('strong','rw-total',fmt(sum,' cm',1)),node('span','',fw(1)));p.append(head);
 const chart=node('div','rw-snowchart'),max=Math.max(1,...total.filter(valid)),buttons=[];
 dates.forEach((date,i)=>{const value=total[i],b=node('button','rw-chart-day');b.type='button';b.setAttribute('aria-label',dailyName(date,i)+' '+dateShort(date)+' · '+fmt(value,' cm',1));const track=node('div','rw-chart-track'),bar=node('i');bar.style.height=(valid(value)?Math.max(3,100*value/max):0)+'%';track.append(bar);b.append(node('b','',fmt(value,'',1)),track,node('span','',new Date(date+'T12:00:00').toLocaleDateString(locale(),{weekday:'short'})),node('small','',new Date(date+'T12:00:00').getDate()));buttons.push(b);chart.append(b)});p.append(chart);
 const top=node('div','rw-table-head'),prev=node('button','rw-nav','‹'),next=node('button','rw-nav','›'),middle=node('div');prev.type=next.type='button';prev.setAttribute('aria-label',fw(12));next.setAttribute('aria-label',fw(13));const range=node('small','');middle.append(node('h3','',fw(2)),range);top.append(prev,middle,next);p.append(top);
 const scroll=node('div','rw-table-scroll');scroll.tabIndex=0;scroll.setAttribute('aria-label',fw(2));const table=node('table','rw-forecast-table'),cols=node('colgroup');cols.append(node('col','rw-label-col'));for(const daySlots of slots)for(const slot of daySlots)cols.append(node('col','rw-data-col'+(slot.hourSlot!==null?' rw-detail-col':'')));table.append(cols);
 const thead=node('thead'),dateRow=node('tr'),heading=node('th','rw-rowlabel');heading.scope='col';dateRow.append(heading);const dayHeaders=[];
 dates.forEach((date,i)=>{const title=dailyName(date,i)+' '+dateShort(date),h=node('th','rw-datehead');h.colSpan=slots[i].length;h.scope='colgroup';
  if(i<2){const expanded=expandedForecastDays.has(date),b=node('button','rw-day-toggle',title+' '+(expanded?'−':'+'));b.type='button';b.dataset.forecastDay=date;b.setAttribute('aria-expanded',String(expanded));b.setAttribute('aria-label',title+' · '+dh(expanded?1:0));b.title=dh(expanded?1:0);b.onclick=()=>{if(expanded)expandedForecastDays.delete(date);else expandedForecastDays.add(date);forecastOffset=i;const fresh=forecastView(f);p.replaceWith(fresh);fresh.querySelectorAll('.rw-day-toggle')[i]?.focus({preventScroll:true});};h.append(b)}else h.textContent=title;
  dayHeaders.push(h);dateRow.append(h)});thead.append(dateRow);
 const times=node('tr');times.append(node('th','rw-rowlabel'));const vals=[];slots.forEach((daySlots,i)=>{daySlots.forEach((slot,j)=>{const h=node('th','rw-phase'+(slot.hourSlot!==null?' rw-phase-detail':'')+(j===0?' rw-day-start':''),slot.label);h.scope='col';h.title=slot.hourSlot!==null?slot.label+' h':fw(slot.period+3);times.append(h);vals.push({value:periodValues(f,i,slot.period,slot.hourSlot),dayStart:j===0})})});thead.append(times);table.append(thead);
 const body=node('tbody');
 const rows=[
 [fw(6),v=>{const x=node('span','rw-weather-symbol',v.sky[0]);x.title=v.sky[1];x.setAttribute('aria-label',v.sky[1]);return x}],
 [fw(7)+' °C',v=>node('span',valid(v.temp)?'rw-cell '+(v.temp<0?'rw-cold':'rw-warm'):'rw-cell',fmt(v.temp,'°'))],
 [t(3)+' °C',v=>node('span','rw-cell',fmt(v.feel,'°'))],
 [t(28)+' cm',v=>node('span','rw-cell '+(v.snow>=5?'rw-heavy':v.snow>0?'rw-light-snow':''),fmt(v.snow,'',1))],
 [fw(8)+' km/h',v=>{const x=node('span','rw-wind');if(valid(v.direction)){const arrow=node('span','rw-wind-arrow','↓');arrow.style.transform='rotate('+v.direction+'deg)';arrow.title=fmt(v.direction,'°');x.append(arrow)}x.append(node('span','',fmt(v.wind)));return x}],
 [fw(9)+' km/h',v=>node('span','rw-cell '+(v.gust>=50?'rw-gust':''),fmt(v.gust))],
 [fw(10)+' %',v=>node('span','rw-cell',fmt(v.prob,'%'))],
 [fw(11)+' mm',v=>node('span','rw-cell',fmt(v.rain,'',1))],
 [fw(16)+' %',v=>node('span','rw-cell',fmt(v.humidity,'%'))],
 [sl(0)+' m',v=>node('span','rw-line-cell',v.line)],
 [sl(1)+' m',v=>node('span','rw-line-cell',v.freeze)]];
 rows.forEach(([label,renderCell])=>{const tr=node('tr'),th=node('th','rw-rowlabel',label);th.scope='row';tr.append(th);vals.forEach(({value,dayStart})=>{const td=node('td',dayStart?'rw-day-start':'');td.append(renderCell(value));tr.append(td)});body.append(tr)});table.append(body);scroll.append(table);p.append(scroll,node('p','rw-note rw-scroll-note',fw(14)),node('p','rw-note',fw(15)));if(slots.some(x=>x.length===12))p.append(node('p','rw-note',dh(2)));
 function go(i,smooth=true){if(!dayHeaders.length)return;i=Math.max(0,Math.min(dates.length-1,i));const offset=dayHeaders[i].offsetLeft-dayHeaders[0].offsetLeft;scroll.scrollTo({left:offset,behavior:smooth?'smooth':'instant'});}
 function sync(){const x=scroll.scrollLeft,first=dayHeaders[0]?.offsetLeft||0,idx=dayHeaders.reduce((acc,h,i)=>h.offsetLeft-first<=x+4?i:acc,0);forecastOffset=idx;const visible=dayHeaders.reduce((acc,h,i)=>h.offsetLeft-first<x+scroll.clientWidth-(heading.offsetWidth||0)-4?i:acc,idx);range.textContent=dates.length?dateShort(dates[idx])+' – '+dateShort(dates[visible]):'—';prev.disabled=x<=2;next.disabled=x>=scroll.scrollWidth-scroll.clientWidth-2;buttons.forEach((b,i)=>b.classList.toggle('rw-visible-day',i>=idx&&i<=visible));}
 prev.onclick=()=>go(forecastOffset-1);next.onclick=()=>go(forecastOffset+1);buttons.forEach((b,i)=>b.onclick=()=>go(i));scroll.addEventListener('scroll',sync,{passive:true});const saved=forecastOffset;requestAnimationFrame(()=>{if(p.isConnected){go(saved,false);sync()}});return p;
}
function dailyName(date,i){return i===0?t(9):i===1?t(10):new Date(date+'T12:00:00').toLocaleDateString(locale(),{weekday:'short'})}
function dateShort(date){return new Date(date+'T12:00:00').toLocaleDateString(locale(),{day:'numeric',month:'short'})}
function render(host,data,updated){
 const f=data[selected].f,d=f.daily||{},now=current(f),sky=condition(now.code,now.night);host.replaceChildren();
 const hero=node('section','rw-hero');hero.dataset.sky=sky[2];const top=node('div','rw-top');top.append(node('strong','',pointName(selected)+' · '+POINTS[selected].alt.toLocaleString(locale())+' m'),node('span','',t(2)));const main=node('div','rw-main'),temp=node('div');temp.append(node('div','rw-temp',fmt(now.temp,'°')),node('div','rw-condition',sky[1]),node('div','rw-feel',t(3)+' '+fmt(now.feel,'°')));main.append(temp,node('span','rw-icon',sky[0]));const tabs=node('div','rw-tabs');POINTS.forEach((p,i)=>{const b=node('button','',pointName(i));b.type='button';b.setAttribute('aria-pressed',String(selected===i));b.append(node('small','',p.alt.toLocaleString(locale())+' m'));b.onclick=()=>{selected=i;render(host,data,updated);host.querySelectorAll('.rw-tabs button')[i]?.focus({preventScroll:true})};tabs.append(b)});const snowNow=snowAt(f);const snowBadge=node('div','rw-snowbadge','🏔️ '+sl(0)+' · '+snowValue(snowNow.snow));if(!valid(snowNow.snow)&&valid(snowNow.freeze))snowBadge.textContent=sl(0)+' · —  |  '+sl(1)+' · '+snowValue(snowNow.freeze);hero.append(top,main,snowBadge,tabs);host.append(hero);
 const summary=panel(t(9));const metrics=node('div','rw-metrics');metrics.append(metric(t(4),fmt(d.snowfall_sum?.[0],' cm',1),'❄️'),metric(t(5),fmt(now.wind,' km/h'),'💨'),metric(t(6),fmt(now.gust,' km/h'),'↗'),metric(t(7),fmt(d.precipitation_probability_max?.[0],'%'),'💧'));summary.append(metrics);host.append(summary);
 host.append(forecastView(f));
 const comparison=panel(t(12)),grid=node('div','rw-compare'),a=current(data[0].f),z=current(data[1].f);function col(i,c){const x=node('div');x.append(node('b','',pointName(i)),node('small','',POINTS[i].alt.toLocaleString(locale())+' m'),node('strong','',fmt(c.temp,'°')),node('small','',t(3)+' '+fmt(c.feel,'°')));return x}const delta=node('div','rw-delta',t(13));delta.append(node('strong','',valid(a.temp)&&valid(z.temp)?fmt(z.temp-a.temp,'°'):'—'));grid.append(col(0,a),delta,col(1,z));comparison.append(grid);host.append(comparison,snowDiagram(f));
 host.append(node('p','rw-note',t(14)));const official=node('a','rw-official',t(15)+' ↗');official.href='https://www.meteo.ad/';official.target='_blank';official.rel='noopener noreferrer';host.append(official,node('div','rw-source',t(16)+' '+updated.toLocaleTimeString(locale(),{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Andorra'})+' · Open-Meteo'));
}
async function load(root){
 clearTimeout(timer);const id=++request;const host=node('div','refuge-weather');active=host;root.replaceChildren(host);host.append(node('p','rw-note',t(17)));
 try{const data=await Promise.all(POINTS.map(async pt=>{const q=new URLSearchParams({latitude:pt.lat,longitude:pt.lon,elevation:pt.alt,timezone:'Europe/Andorra',forecast_days:9,current:'weather_code,is_day,temperature_2m,apparent_temperature,wind_speed_10m,wind_gusts_10m',hourly:'temperature_2m,apparent_temperature,precipitation_probability,precipitation,rain,showers,snowfall,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,relative_humidity_2m',daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,snowfall_sum,wind_speed_10m_max'});const r=await fetch('https://api.open-meteo.com/v1/forecast?'+q,{cache:'no-store'});if(!r.ok)throw Error('API');const f=await r.json();if(!Array.isArray(f.daily?.time)||!Array.isArray(f.hourly?.time))throw Error('format');return {pt,f}}));try{const extra=new URLSearchParams({latitude:42.58245,longitude:1.6567,elevation:'nan',timezone:'Europe/Andorra',forecast_days:7,models:'dwd_icon_seamless',hourly:'snowfall_height,freezing_level_height'});const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),8000);let x;try{x=await fetch('https://api.open-meteo.com/v1/forecast?'+extra,{cache:'no-store',signal:controller.signal});if(x.ok){const v=await x.json(),lookup=new Map((v.hourly?.time||[]).map((t,i)=>[t,i]));for(const {f} of data)for(const key of ['snowfall_height','freezing_level_height'])f.hourly[key]=f.hourly.time.map(t=>v.hourly?.[key]?.[lookup.get(t)]??null)}}finally{clearTimeout(timeout)}}catch(_){}if(id!==request||!host.isConnected)return;for(const {f} of data)f.regionalSnowTime=data[0].f.current?.time;const updated=new Date();render(host,data,updated);timer=setTimeout(()=>{if(host.isConnected&&document.getElementById('detail')?.classList.contains('active'))load(root)},1800000);
 }catch(e){if(id!==request||!host.isConnected)return;host.replaceChildren(node('p','rw-note',t(18)));const retry=node('button','rw-official',t(19));retry.type='button';retry.onclick=()=>load(root);host.append(retry)}
}
window.RefugeWeather={load};
})();
