/* CODETEST only: alternative basemap, built from open elevation data. */
(() => {
  'use strict';
  const params=new URLSearchParams(location.search);
  if(!['0','1'].includes(params.get('relieve'))||params.get('modo')==='tv')return;
  const labels=({es:['Relieve','Mapa normal','3D','Volver a 2D','Relieve no disponible; se conserva el mapa normal.','Vista 3D de prueba; las reglas de apertura son las del parte.','No se ha podido abrir el 3D.'],en:['Terrain','Standard map','3D','Back to 2D','Terrain unavailable; standard map retained.','3D preview; opening states come from the ski report.','Unable to open 3D.'],ca:['Relleu','Mapa normal','3D','Tornar a 2D','Relleu no disponible; es conserva el mapa normal.','Vista 3D de prova; estats segons el comunicat.','No s’ha pogut obrir el 3D.'],fr:['Relief','Carte normale','3D','Retour en 2D','Relief indisponible; carte normale conservée.','Aperçu 3D; états selon le bulletin.','Impossible d’ouvrir la 3D.']})[params.get('lang')]||['Relieve','Mapa normal','3D','Volver a 2D','Relieve no disponible; se conserva el mapa normal.','Vista 3D de prueba; las reglas de apertura son las del parte.','No se ha podido abrir el 3D.'];
  const dem='https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png';
  const attribution='<a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">Mapzen / AWS Terrain Tiles</a> · <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">DEM © fuentes</a>';
  const normal=(()=>{let base;map.eachLayer(l=>{if(l instanceof L.TileLayer)base=l});return base;})();
  if(!normal)return;
  const toolbar=document.querySelector('.map-controls');
  const switch2D=document.createElement('button'),switch3D=document.createElement('button'),notice=document.createElement('span');
  switch2D.type=switch3D.type='button';switch3D.textContent=labels[2];switch3D.id='ski-terrain-3d';switch2D.id='ski-terrain-toggle';notice.id='ski-terrain-notice';notice.setAttribute('role','status');notice.style.cssText='font-size:12px;color:#496377;flex-basis:100%';
  toolbar.append(switch2D,switch3D,notice);
  const Relief=L.GridLayer.extend({
    createTile(coords,done){
      const size=this.getTileSize(),canvas=document.createElement('canvas');
      canvas.width=size.x;canvas.height=size.y;const ctx=canvas.getContext('2d',{willReadFrequently:true});
      const img=new Image();img.crossOrigin='anonymous';
      img.onload=()=>{
        try{
          ctx.drawImage(img,0,0,size.x,size.y);const image=ctx.getImageData(0,0,size.x,size.y),data=image.data,w=size.x,h=size.y;
          const elev=new Float32Array(w*h);
          for(let i=0;i<elev.length;i++){const o=i*4;elev[i]=data[o]*256+data[o+1]+data[o+2]/256-32768;}
          const z=coords.z,lat=Math.atan(Math.sinh(Math.PI*(1-2*(coords.y+.5)/2**z))),resolution=40075016.68557849*Math.cos(lat)/(256*2**z);
          const step=z<=12?200:z===13?100:50;
          for(let y=0;y<h;y++)for(let x=0;x<w;x++){
            const i=y*w+x,p=i*4,el=elev[i],l=elev[y*w+Math.max(0,x-1)],r=elev[y*w+Math.min(w-1,x+1)],u=elev[Math.max(0,y-1)*w+x],d=elev[Math.min(h-1,y+1)*w+x];
            const gx=(r-l)/(2*resolution),gy=(d-u)/(2*resolution),den=Math.sqrt(1+gx*gx+gy*gy);
            const light=(.78+.44*gx+.44*gy)/den;
            const shade=Math.max(0,Math.min(1,light));
            const delta=Math.max(1,Math.hypot((r-l)/2,(d-u)/2));
            const nearest=Math.round(el/step)*step,dist=Math.abs(el-nearest)/delta;
            const contour=dist<.62?(1-dist/.62)*(nearest%200===0?0.34:0.18):0;
            const t=Math.max(0,Math.min(1,(el-1250)/1700));
            const base=[224+29*t,231+23*t,234+20*t];
            const dark=(1-shade)*.25;
            for(let c=0;c<3;c++)data[p+c]=Math.round(base[c]*(1-dark)*(1-contour)+(c===2?8:c===1?4:0)*dark);
            data[p+3]=255;
          }
          ctx.putImageData(image,0,0);canvas.dataset.relief='loaded';done(null,canvas);
        }catch(e){done(e,canvas);}
      };
      img.onerror=()=>done(new Error('DEM tile unavailable'),canvas);
      img.src=L.Util.template(dem,coords);return canvas;
    }
  });
  const relief=new Relief({tileSize:256,maxNativeZoom:15,maxZoom:19,minZoom:0,zIndex:0,attribution,keepBuffer:1});
  normal.setZIndex(2);
  let winter=true,good=0,failed=0;
  function setWinter(on){
    winter=on;switch2D.textContent=on?labels[1]:labels[0];switch2D.setAttribute('aria-pressed',String(on));
    if(on){good=failed=0;notice.textContent='';normal.setOpacity(.27);relief.addTo(map);}
    else{relief.remove();normal.setOpacity(1);}
  }
  relief.on('tileload',()=>good++);
  relief.on('tileerror',()=>{failed++;if(winter&&good===0&&failed>=3){setWinter(false);notice.textContent=labels[4];}});
  switch2D.onclick=()=>setWinter(!winter);
  setWinter(params.get('relieve')==='1');
  let view=null,node=null,active=false,refreshTimer=null,loading=null;
  const pointData=()=>({type:'FeatureCollection',features:points.map(p=>({type:'Feature',geometry:{type:'Point',coordinates:[p.coords[1],p.coords[0]]},properties:{name:p.name,color:p.style==='locker'?'#65417e':'#235c78'}}))});
  function skiData(){
    const features=[];
    map.eachLayer(l=>{
      if(!(l instanceof L.Polyline)||!l.toGeoJSON)return;
      const f=l.toGeoJSON(),o=l.options||{},p=l.getPopup?.()?.getContent?.();
      if(!['LineString','MultiLineString','Polygon','MultiPolygon'].includes(f.geometry?.type))return;
      const dash=String(o.dashArray||'');
      f.properties={color:o.color||o.fillColor||'#64748b',fill:o.fillColor||o.color||'#64748b',weight:o.weight||2,opacity:o.opacity??1,fillOpacity:o.fillOpacity||0,pattern:dash?(dash==='12 7 0.1 7'?'partial':'dash'):'solid',name:typeof p==='string'?p:p?.textContent||'',visible:o.fill!==false};
      if(f.geometry.type.includes('Polygon')&&!f.properties.visible)return;
      features.push(f);
    });
    return {type:'FeatureCollection',features};
  }
  function loadLib(){
    if(window.maplibregl)return Promise.resolve();
    if(loading)return loading;
    loading=new Promise((resolve,reject)=>{
      const css=document.createElement('link');css.rel='stylesheet';css.href='https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css';document.head.append(css);
      const script=document.createElement('script');script.src='https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js';script.onload=resolve;script.onerror=reject;document.head.append(script);
    }).catch(e=>{loading=null;throw e;});
    return loading;
  }

  // Reuse the already matched, officially open lifts from the 2D map. Positions
  // are illustrative animation, not telemetry; the same Andorra clock stops them.
  let liftTimer=null,liftPathCache=null,liftRoutes=[];
  const emptyLifts=()=>({type:'FeatureCollection',features:[]});
  function prepareLiftRoutes(){
    if(liftPathCache===liftLines)return liftRoutes;
    liftPathCache=liftLines;liftRoutes=[];
    for(const line of liftLines){
      const xy=line.coords.map(p=>L.latLng(p)).map(p=>[p.lng,p.lat]);if(!xy.length)continue;
      const kind=liftMotionKind(line.aerialway)||'dot',segments=[];let total=0;
      for(let i=1;i<xy.length;i++){
        const a=xy[i-1],b=xy[i],dy=(b[1]-a[1])*111320,dx=(b[0]-a[0])*111320*Math.cos((a[1]+b[1])*Math.PI/360),len=Math.hypot(dx,dy);
        if(len){segments.push({a,b,len,start:total});total+=len;}
      }
      liftRoutes.push({id:String(line.id),kind,xy,segments,total});
    }
    return liftRoutes;
  }
  function liftFrame(v,t,moving){
    const routes=prepareLiftRoutes(),features=[],center=v.getCenter(),mpp=40075016.68557849*Math.cos(center.lat*Math.PI/180)/(512*2**v.getZoom());
    const travel=moving?t*.012*mpp:0;
    for(const line of routes){
      const count=Math.min(4,Math.max(1,Math.floor(line.total/mpp/19)));
      const icon=moving||line.kind==='chair'||line.kind==='cabin'?line.kind:'dot';
      for(let i=0;i<count;i++){
        let coordinates=line.xy[0];
        if(line.total){
          const d=(travel+line.total*(i+.5)/count)%line.total,seg=line.segments.find(q=>d<=q.start+q.len)||line.segments[line.segments.length-1],f=(d-seg.start)/seg.len;
          coordinates=[seg.a[0]+(seg.b[0]-seg.a[0])*f,seg.a[1]+(seg.b[1]-seg.a[1])*f];
        }
        features.push({type:'Feature',geometry:{type:'Point',coordinates},properties:{icon:'lift-motion-'+icon,liftId:line.id}});
      }
    }
    return {type:'FeatureCollection',features};
  }
  async function makeLiftImage(kind){
    const shape=kind==='dot'?'<circle cx="8" cy="8" r="3" fill="#334155" stroke="#fff" stroke-width="1"/>':liftSymbols[kind];
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16" fill="#fff" stroke="#24364b" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">'+shape+'</svg>';
    const img=new Image(),c=document.createElement('canvas');c.width=c.height=32;
    await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);});
    const ctx=c.getContext('2d');ctx.drawImage(img,0,0,32,32);return ctx.getImageData(0,0,32,32);
  }
  function stopLiftMotion3D(){if(liftTimer!==null){clearTimeout(liftTimer);liftTimer=null;}}
  async function initLiftMotion3D(v){
    try{
      const names=['chair','cabin','drag','carpet','dot'];
      const icons=await Promise.all(names.map(makeLiftImage));if(!active||view!==v)return;
      names.forEach((name,i)=>v.addImage('lift-motion-'+name,icons[i],{pixelRatio:2}));
      v.addSource('live-lifts',{type:'geojson',data:emptyLifts()});
      v.addLayer({id:'live-lifts',type:'symbol',source:'live-lifts',layout:{'icon-image':['get','icon'],'icon-size':1,'icon-allow-overlap':true,'icon-ignore-placement':true,'icon-pitch-alignment':'viewport','icon-rotation-alignment':'viewport'}});
      let lastSignature=null;
      function tick(){
        if(!active||view!==v)return;
        const moving=liftMotionAllowed()&&!document.hidden;
        const signature=[moving,liftLines,v.getZoom()];
        const changed=!lastSignature||signature.some((x,i)=>x!==lastSignature[i]);
        if(!document.hidden&&(moving||changed)){
          const data=liftFrame(v,performance.now(),moving),src=v.getSource('live-lifts');
          if(src){src.setData(data);lastSignature=signature;}
        }
        liftTimer=setTimeout(tick,moving?100:750);
      }
      stopLiftMotion3D();tick();
    }catch(e){console.warn('3D lift motion:',e);}
  }

  function scheduleData(){
    if(!active||!view)return;clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>{if(active&&view?.getSource('ski'))view.getSource('ski').setData(skiData());},120);
  }
  map.on('layeradd layerremove',scheduleData);
  function close3D(error){
    active=false;clearTimeout(refreshTimer);stopLiftMotion3D();
    if(view){let c;try{c=view.getCenter();const z=view.getZoom();if(Number.isFinite(z))map.setView([c.lat,c.lng],Math.max(1,Math.min(19,z+1)),{animate:false});}catch{}view.remove();view=null;}
    if(node){node.remove();node=null;}
    map.getContainer().style.removeProperty('display');map.invalidateSize();
    switch2D.disabled=false;switch3D.disabled=false;switch3D.textContent=labels[2];switch3D.setAttribute('aria-pressed','false');
    notice.textContent=error?labels[6]:'';
  }
  async function open3D(){
    switch3D.disabled=true;notice.textContent='3D…';
    try{
      await loadLib();
      const bounds=map.getContainer().getBoundingClientRect(),center=map.getCenter();
      node=document.createElement('div');node.id='ski-terrain-3d-map';node.style.cssText='position:relative;width:100%;height:'+Math.max(310,bounds.height)+'px;min-height:310px;flex:1 0 '+Math.max(310,bounds.height)+'px;background:#edf3f7';
      map.getContainer().after(node);map.getContainer().style.display='none';active=true;switch2D.disabled=true;switch3D.disabled=false;switch3D.textContent=labels[3];switch3D.setAttribute('aria-pressed','true');notice.textContent=labels[5];
      const demSource={type:'raster-dem',tiles:[dem],tileSize:256,maxzoom:15,encoding:'terrarium',attribution};
      const linePaint={'line-color':['get','color'],'line-width':['get','weight'],'line-opacity':['get','opacity']};
      view=new maplibregl.Map({container:node,center:[center.lng,center.lat],zoom:Math.max(9,map.getZoom()-1),pitch:52,bearing:-18,maxPitch:70,maxZoom:17,style:{version:8,sources:{terrain:demSource,hillshade:{...demSource},ski:{type:'geojson',data:skiData(),attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> · Grandvalira'},places:{type:'geojson',data:pointData()}},terrain:{source:'terrain',exaggeration:1.10},layers:[{id:'snow',type:'background',paint:{'background-color':'#edf3f7'}},{id:'shade',type:'hillshade',source:'hillshade',paint:{'hillshade-shadow-color':'#607991','hillshade-highlight-color':'#ffffff','hillshade-accent-color':'#8597a8','hillshade-exaggeration':.55}},{id:'ski-area',type:'fill',source:'ski',filter:['==',['geometry-type'],'Polygon'],paint:{'fill-color':['get','fill'],'fill-opacity':['get','fillOpacity']}},{id:'ski-solid',type:'line',source:'ski',filter:['all',['==',['geometry-type'],'LineString'],['==',['get','pattern'],'solid']],layout:{'line-cap':'round','line-join':'round'},paint:linePaint},{id:'ski-dash',type:'line',source:'ski',filter:['all',['==',['geometry-type'],'LineString'],['==',['get','pattern'],'dash']],paint:{...linePaint,'line-dasharray':[1,2]}},{id:'ski-partial',type:'line',source:'ski',filter:['all',['==',['geometry-type'],'LineString'],['==',['get','pattern'],'partial']],paint:{...linePaint,'line-dasharray':[3,1.75,.05,1.75]}},{id:'places',type:'circle',source:'places',paint:{'circle-radius':7,'circle-color':['get','color'],'circle-stroke-width':2,'circle-stroke-color':'white'}}]}});
      view.addControl(new maplibregl.NavigationControl({visualizePitch:true}),'top-right');
      view.on('load',()=>{
        if(!active||!view)return;view.resize();scheduleData();initLiftMotion3D(view);
        for(const layer of ['ski-solid','ski-dash','ski-partial','places'])view.on('click',layer,e=>{const f=e.features?.[0];if(f?.properties?.name)new maplibregl.Popup().setLngLat(e.lngLat).setText(f.properties.name).addTo(view);});
      });
      setTimeout(()=>{if(active&&view&&!view.isStyleLoaded())close3D(true)},15000);
    }catch(e){console.warn('Terrain preview:',e);close3D(true);}
  }
  switch3D.onclick=()=>active?close3D(false):open3D();
})();
