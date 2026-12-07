
(function(){
'use strict';
const POINTS=[{name:'El Tarter',lat:42.5799,lon:1.6484,alt:1700},{name:'Pistas altas',lat:42.585,lon:1.665,alt:2400}];
const WORDS={
es:['Meteo y nieve','Pistas altas','Ahora','Sensación térmica','Nieve hoy','Viento','Rachas','Precipitación','Previsión por franjas','Hoy','Mañana','Previsión de 8 días','Comparación de cotas','Diferencia','Previsión orientativa. Consulta el estado de pistas antes de esquiar.','Previsión oficial de Andorra','Actualizado','Cargando…','No se pudo cargar','Reintentar','Despejado','Parcialmente nuboso','Cubierto','Niebla','Lluvia','Nieve','Tormenta','Sin datos','Nieve prevista','Máx. viento','Prob. precipitación','Viento medio','Racha máxima','Mínima','Máxima'],
en:['Weather & snow','Upper slopes','Now','Feels like','Snow today','Wind','Gusts','Precipitation','Forecast by time of day','Today','Tomorrow','8-day forecast','Elevation comparison','Difference','Forecast only. Check slope conditions before skiing.','Official Andorra forecast','Updated','Loading…','Could not load forecast','Retry','Clear','Partly cloudy','Overcast','Fog','Rain','Snow','Thunderstorm','No data','Expected snowfall','Max wind','Precip. chance','Mean wind','Max gust','Low','High'],
fr:['Météo et neige','Haut des pistes','Maintenant','Ressenti','Neige aujourd’hui','Vent','Rafales','Précipitations','Prévisions par tranche horaire','Aujourd’hui','Demain','Prévisions sur 8 jours','Comparaison des altitudes','Écart','Prévisions indicatives. Consultez l’état des pistes avant de skier.','Météo officielle d’Andorre','Mis à jour','Chargement…','Prévisions indisponibles','Réessayer','Dégagé','Partiellement nuageux','Couvert','Brouillard','Pluie','Neige','Orage','Sans données','Neige prévue','Vent max.','Prob. précipitations','Vent moyen','Rafale max.','Minimale','Maximale'],
ca:['Meteo i neu','Pistes altes','Ara','Sensació tèrmica','Neu avui','Vent','Ratxes','Precipitació','Previsió per franges','Avui','Demà','Previsió de 8 dies','Comparació de cotes','Diferència','Previsió orientativa. Consulta l’estat de pistes abans d’esquiar.','Previsió oficial d’Andorra','Actualitzat','Carregant…','No s’ha pogut carregar','Reintenta','Cel serè','Parcialment ennuvolat','Ennuvolat','Boira','Pluja','Neu','Tempesta','Sense dades','Neu prevista','Vent màx.','Prob. precipitació','Vent mitjà','Ratxa màx.','Mínima','Màxima']};
let selected=0,expanded=new Set(),timer,request=0,active=null;
const lang=()=>window.RefugeI18n?.language||document.documentElement.lang||'es';
const locale=()=>({es:'es-ES',en:'en-GB',fr:'fr-FR',ca:'ca-AD'})[lang()]||'es-ES';
const t=i=>(WORDS[lang()]||WORDS.es)[i];
const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const valid=n=>typeof n==='number'&&Number.isFinite(n);
const fmt=(n,suffix='',digits=0)=>valid(n)?n.toLocaleString(locale(),{minimumFractionDigits:digits,maximumFractionDigits:digits})+suffix:'—';
const pointName=i=>i===0?'El Tarter':t(1);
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
const periods=[[0,6],[6,12],[12,16],[16,20],[20,24]];
function aggregate(h,key,ids,kind){const a=ids.map(i=>h[key]?.[i]).filter(valid);if(a.length!==ids.length||!a.length)return null;return kind==='sum'?a.reduce((x,y)=>x+y,0):kind==='max'?Math.max(...a):a.reduce((x,y)=>x+y,0)/a.length}
function strip(f,day){
 const h=f.hourly||{},date=f.daily?.time?.[day],out=node('div','rw-strip');
 for(const [start,end] of periods){const ids=(h.time||[]).map((v,i)=>v.startsWith(date+'T')&&+v.slice(11,13)>=start&&+v.slice(11,13)<end?i:-1).filter(i=>i>=0);if(!ids.length)continue;
 const a=(key,kind)=>aggregate(h,key,ids,kind);const c=condition(h.weather_code?.[ids[Math.floor(ids.length/2)]],start===0||start===20);const card=node('div','rw-period');card.append(node('b','',String(start).padStart(2,'0')+'–'+String(end).padStart(2,'0')+' h'),node('span','rw-mini-icon',c[0]),node('strong','',fmt(a('temperature_2m'),'°')),node('small','',t(3)+' '+fmt(a('apparent_temperature'),'°')),node('span','','💧 '+fmt(a('precipitation_probability'),'%')),node('span','','❄️ '+fmt(a('snowfall','sum'),' cm',1)),node('span','','💨 '+fmt(a('wind_speed_10m'),' km/h')),node('small','',t(6)+' '+fmt(a('wind_gusts_10m','max'),' km/h')));out.append(card)}
 if(!out.children.length)out.append(node('p','rw-note',t(27)));return out
}
function dailyName(date,i){return i===0?t(9):i===1?t(10):new Date(date+'T12:00:00').toLocaleDateString(locale(),{weekday:'short'})}
function dateShort(date){return new Date(date+'T12:00:00').toLocaleDateString(locale(),{day:'numeric',month:'short'})}
function render(host,data,updated){
 const f=data[selected].f,d=f.daily||{},now=current(f),sky=condition(now.code,now.night);host.replaceChildren();
 const hero=node('section','rw-hero');hero.dataset.sky=sky[2];const top=node('div','rw-top');top.append(node('strong','',pointName(selected)+' · '+POINTS[selected].alt.toLocaleString(locale())+' m'),node('span','',t(2)));const main=node('div','rw-main'),temp=node('div');temp.append(node('div','rw-temp',fmt(now.temp,'°')),node('div','rw-condition',sky[1]),node('div','rw-feel',t(3)+' '+fmt(now.feel,'°')));main.append(temp,node('span','rw-icon',sky[0]));const tabs=node('div','rw-tabs');POINTS.forEach((p,i)=>{const b=node('button','',pointName(i));b.type='button';b.setAttribute('aria-pressed',String(selected===i));b.append(node('small','',p.alt.toLocaleString(locale())+' m'));b.onclick=()=>{selected=i;render(host,data,updated);host.querySelectorAll('.rw-tabs button')[i]?.focus({preventScroll:true})};tabs.append(b)});hero.append(top,main,tabs);host.append(hero);
 const summary=panel(t(9));const metrics=node('div','rw-metrics');metrics.append(metric(t(4),fmt(d.snowfall_sum?.[0],' cm',1),'❄️'),metric(t(5),fmt(now.wind,' km/h'),'💨'),metric(t(6),fmt(now.gust,' km/h'),'↗'),metric(t(7),fmt(d.precipitation_probability_max?.[0],'%'),'💧'));summary.append(metrics);host.append(summary);
 const hours=panel(t(8)+' · '+t(9));hours.append(strip(f,0));host.append(hours);
 const outlook=panel(t(11)),list=node('div','rw-days');const lows=(d.temperature_2m_min||[]).filter(valid),highs=(d.temperature_2m_max||[]).filter(valid);const min=lows.length?Math.min(...lows):0,max=highs.length?Math.max(...highs):min+1,range=Math.max(max-min,1);
 (d.time||[]).slice(0,8).forEach((date,i)=>{const lo=d.temperature_2m_min?.[i],hi=d.temperature_2m_max?.[i],b=node('button','rw-day');b.type='button';const label=node('span');label.append(node('b','',dailyName(date,i)),node('small','',dateShort(date)));const tempRange=node('span','rw-range'),track=node('span','rw-track');if(valid(lo)&&valid(hi)){const bar=node('i');bar.style.left=Math.max(0,Math.min(100,(lo-min)/range*100))+'%';bar.style.width=Math.max(2,Math.min(100,(hi-lo)/range*100))+'%';track.append(bar)}tempRange.append(node('span','',fmt(lo,'°')),track,node('span','',fmt(hi,'°')));const snow=node('span');snow.append(node('b','','❄ '+fmt(d.snowfall_sum?.[i],' cm',1)),node('small','',fmt(d.wind_speed_10m_max?.[i],' km/h')));const arrow=node('span','','›'),detail=node('div','rw-detail');detail.id='rw-day-'+i;const info=node('div','rw-metrics');info.append(metric(t(28),fmt(d.snowfall_sum?.[i],' cm',1),'❄'),metric(t(29),fmt(d.wind_speed_10m_max?.[i],' km/h'),'💨'),metric(t(30),fmt(d.precipitation_probability_max?.[i],'%'),'💧'));detail.append(info,strip(f,i));const sync=()=>{const open=expanded.has(date);detail.hidden=!open;b.setAttribute('aria-expanded',String(open));arrow.textContent=open?'⌄':'›'};b.setAttribute('aria-controls',detail.id);b.append(label,node('span','rw-mini-icon',condition(d.weather_code?.[i])[0]),tempRange,snow,arrow);b.onclick=()=>{if(expanded.has(date))expanded.delete(date);else expanded.add(date);sync()};sync();list.append(b,detail)});outlook.append(list);host.append(outlook);
 const comparison=panel(t(12)),grid=node('div','rw-compare'),a=current(data[0].f),z=current(data[1].f);function col(i,c){const x=node('div');x.append(node('b','',pointName(i)),node('small','',POINTS[i].alt.toLocaleString(locale())+' m'),node('strong','',fmt(c.temp,'°')),node('small','',t(3)+' '+fmt(c.feel,'°')));return x}const delta=node('div','rw-delta',t(13));delta.append(node('strong','',valid(a.temp)&&valid(z.temp)?fmt(z.temp-a.temp,'°'):'—'));grid.append(col(0,a),delta,col(1,z));comparison.append(grid);host.append(comparison);
 host.append(node('p','rw-note',t(14)));const official=node('a','rw-official',t(15)+' ↗');official.href='https://www.meteo.ad/';official.target='_blank';official.rel='noopener noreferrer';host.append(official,node('div','rw-source',t(16)+' '+updated.toLocaleTimeString(locale(),{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Andorra'})+' · Open-Meteo'));
}
async function load(root){
 clearTimeout(timer);const id=++request;const host=node('div','refuge-weather');active=host;root.replaceChildren(host);host.append(node('p','rw-note',t(17)));
 try{const data=await Promise.all(POINTS.map(async pt=>{const q=new URLSearchParams({latitude:pt.lat,longitude:pt.lon,elevation:pt.alt,timezone:'Europe/Andorra',forecast_days:8,current:'weather_code,is_day,temperature_2m,apparent_temperature,wind_speed_10m,wind_gusts_10m',hourly:'temperature_2m,apparent_temperature,precipitation_probability,precipitation,snowfall,weather_code,wind_speed_10m,wind_gusts_10m',daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,snowfall_sum,wind_speed_10m_max'});const r=await fetch('https://api.open-meteo.com/v1/forecast?'+q,{cache:'no-store'});if(!r.ok)throw Error('API');const f=await r.json();if(!Array.isArray(f.daily?.time)||!Array.isArray(f.hourly?.time))throw Error('format');return {pt,f}}));if(id!==request||!host.isConnected)return;const updated=new Date();render(host,data,updated);timer=setTimeout(()=>{if(host.isConnected&&document.getElementById('detail')?.classList.contains('active'))load(root)},10800000);
 }catch(e){if(id!==request||!host.isConnected)return;host.replaceChildren(node('p','rw-note',t(18)));const retry=node('button','rw-official',t(19));retry.type='button';retry.onclick=()=>load(root);host.append(retry)}
}
window.RefugeWeather={load};
})();
