const fs=require('node:fs');
const file=process.argv[2];
if(!file)throw Error('Missing preview HTML');
const url=process.env.ROAT_STAGING_API_URL||'';
if(url && !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url))throw Error('Invalid staging API URL');
let html=fs.readFileSync(file,'utf8');
const pattern=/const REFUGE_RESERVATION_API='https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec';/;
if(!pattern.test(html))throw Error('Reservation API marker missing');
html=html.replace(pattern,"const REFUGE_RESERVATION_API='"+url+"';");
if(url){
 const marker='function refugeToken(){';
 if(!html.includes(marker))throw Error('Token function missing');
 html=html.replace(marker,"let roatPreviewToken='';\nfunction refugeToken(){\n if(roatPreviewToken)return roatPreviewToken;");
 const ui='<script>window.addEventListener("DOMContentLoaded",()=>{if(location.hostname!=="localhost"&&location.hostname!=="127.0.0.1")return;const f=document.createElement("form");f.style.cssText="position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:99999;background:white;padding:12px;border:2px solid #b42318;border-radius:8px;color:black";const i=document.createElement("input");i.type="password";i.placeholder="Token CODETEST";i.autocomplete="off";i.required=true;i.pattern="[a-f0-9]{64}";const b=document.createElement("button");b.textContent="Acceder CODETEST";f.append(i,b);f.onsubmit=e=>{e.preventDefault();roatPreviewToken=i.value;i.value="";f.remove();loadRefugeGuest()};document.body.append(f)});</script>';
 html=html.replace('</body>',ui+'</body>');
}
fs.writeFileSync(file,html);
console.log(url?'Isolated staging API configured':'Preview API disabled until staging is configured');
