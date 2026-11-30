/* Requires audited Tesseract.js v6 assets hosted under vendor/roat/. */
(function(root){
'use strict';
let loading;
function load(){
 if(root.Tesseract?.createWorker)return Promise.resolve();
 if(!loading)loading=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src=new URL('./vendor/roat/tesseract.min.js',location.href).href;
  script.onload=()=>root.Tesseract?.createWorker?resolve():reject(Error('Invalid OCR engine'));
  script.onerror=()=>{script.remove();reject(Error('Local OCR unavailable'))};
  document.head.append(script);
 }).catch(error=>{loading=null;throw error});
 return loading;
}
async function recognize(canvas){
 await load();
 const base=new URL('./vendor/roat/',location.href);
 if(base.origin!==location.origin)throw Error('Invalid OCR origin');
 let worker;
 try{
  worker=await root.Tesseract.createWorker('eng',1,{
   workerPath:new URL('worker.min.js',base).href,
   corePath:new URL('core/',base).href,
   langPath:new URL('lang/',base).href,
   workerBlobURL:false,cacheMethod:'none',gzip:true
  });
  await worker.setParameters({tessedit_char_whitelist:'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<',tessedit_pageseg_mode:'6'});
  const result=await worker.recognize(canvas);
  return result.data.text;
 }finally{if(worker)await worker.terminate();}
}
root.RefugeRoatOCR=Object.freeze({recognize});
})(globalThis);
