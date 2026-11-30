/* Requires audited Tesseract.js v6 assets hosted under vendor/roat/. */
(function(root){
'use strict';
async function recognize(canvas){
 if(!root.Tesseract?.createWorker)throw Error('Local OCR engine unavailable');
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
