/* Local MRZ parser. No network, storage or image handling. */
(function(root){
'use strict';
function check(s,d){
 if(!/^\d$/.test(d))return false;
 return [...s].reduce((n,c,i)=>n+(c==='<'?0:/\d/.test(c)?Number(c):c.charCodeAt(0)-55)*[7,3,1][i%3],0)%10===Number(d);
}
function names(s){
 const parts=s.split('<<');
 return {surname:parts[0].replace(/<+/g,' ').trim(),givenNames:parts.slice(1).join(' ').replace(/<+/g,' ').trim()};
}
function parse(input){
 const l=String(input).toUpperCase().split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 if(l.some(x=>!/^[A-Z0-9<]+$/.test(x)))return null;
 let a,b,c,n,doc,birth,expiry,nationality,issuer;
 if(l.length===2&&l.every(x=>x.length===44)&&l[0][0]==='P'){
 [a,b]=l;doc=b.slice(0,9);birth=b.slice(13,19);expiry=b.slice(21,27);
 if(!check(doc,b[9])||!check(birth,b[19])||!check(expiry,b[27])||!check(b.slice(0,10)+b.slice(13,20)+b.slice(21,43),b[43]))return null;
 n=names(a.slice(5));nationality=b.slice(10,13);issuer=a.slice(2,5);
 }else if(l.length===3&&l.every(x=>x.length===30)&&/^[IAC]/.test(l[0])){
 [a,b,c]=l;doc=a.slice(5,14);birth=b.slice(0,6);expiry=b.slice(8,14);
 if(!check(doc,a[14])||!check(birth,b[6])||!check(expiry,b[14])||!check(a.slice(5,30)+b.slice(0,7)+b.slice(8,15)+b.slice(18,29),b[29]))return null;
 n=names(c);nationality=b.slice(15,18);issuer=a.slice(2,5);
 }else return null;
 if(!n.surname||!/^\d{6}$/.test(birth)||!/^\d{6}$/.test(expiry))return null;
 return {...n,documentNumber:doc.replace(/<+$/,''),birthYYMMDD:birth,expiryYYMMDD:expiry,nationality,issuer,requiresReview:true};
}
root.RefugeMRZ=Object.freeze({parse});
})(typeof globalThis!=='undefined'?globalThis:this);
