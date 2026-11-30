/* Local-only scanner adapter. Requires a separately audited, locally hosted OCR engine. */
(function(root){
'use strict';
let busy=false;
async function scan(file,recognize){
 if(busy)throw Error('Scanner busy');
 if(!(file instanceof Blob)||!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>15000000)throw Error('Unsupported image');
 if(typeof recognize!=='function')throw Error('Local OCR unavailable');
 busy=true;
 let bitmap,canvas;
 try{
  bitmap=await createImageBitmap(file);
  const scale=Math.min(1,2400/Math.max(bitmap.width,bitmap.height));
  canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
  const raw=await recognize(canvas);
  const lines=String(raw).toUpperCase().split(/\r?\n/).map(x=>x.replace(/\s/g,'')).filter(x=>/^[A-Z0-9<]+$/.test(x));
  for(const [count,width] of [[2,44],[3,30]]){
   for(let i=0;i<=lines.length-count;i++){
    const group=lines.slice(i,i+count);
    if(group.every(x=>x.length===width)){
     const result=root.RefugeMRZ.parse(group.join('\n'));
     if(result)return result;
    }
   }
  }
  return null;
 }finally{bitmap?.close();if(canvas){canvas.width=0;canvas.height=0}busy=false}
}
function cameraInput(){
 const input=document.createElement('input');input.type='file';input.accept='image/jpeg,image/png,image/webp';input.setAttribute('capture','environment');return input;
}
root.RefugeRoatScanner=Object.freeze({scan,cameraInput});
})(globalThis);
