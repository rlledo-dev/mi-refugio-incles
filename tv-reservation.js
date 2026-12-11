/* Fire OS 5 compatible, no persistent guest data. */
(function(){
 if(!/(?:^|[?&])modo=tv(?:&|$)/.test(location.search))return;
 var token=(location.hash.match(/(?:^#|&)tvToken=([a-f0-9]{64})(?:&|$)/)||[])[1];
 var timer,request,generation=0;
 function clear(){var nodes=document.querySelectorAll('.tv-guest-welcome');for(var i=0;i<nodes.length;i++)nodes[i].parentNode.removeChild(nodes[i]);}
 function stop(){generation++;clearTimeout(timer);if(request)request.abort();clear();}
 function poll(){stop();if(!token||document.hidden)return;var id=generation;var xhr=new XMLHttpRequest();request=xhr;
 xhr.open('POST','https://script.google.com/macros/s/AKfycbwalftYKjNCmk-MouME75qmmruWPQQ42xOrxfWVbvbL19Wcy-2NYtDYSUgfCTwtZqaM/exec',true);
 xhr.timeout=10000;xhr.setRequestHeader('Content-Type','text/plain;charset=UTF-8');
 xhr.onload=function(){if(id!==generation||document.hidden)return;try{var d=JSON.parse(xhr.responseText),s=d.stay;if(xhr.status!==200||d.ok!==true||!s||typeof s.firstName!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s.checkin)||!/^\d{4}-\d{2}-\d{2}$/.test(s.checkout))return;var home=document.querySelector('#home .content');if(!home)return;var box=document.createElement('div');box.className='guest-welcome tv-guest-welcome notranslate';var title=document.createElement('strong');title.textContent=s.firstName;var dates=document.createElement('span');dates.textContent=s.checkin+' / '+s.checkout;box.appendChild(title);box.appendChild(dates);home.insertBefore(box,home.firstChild);}catch(e){clear();}};
 xhr.onloadend=function(){if(id===generation&&!document.hidden)timer=setTimeout(poll,60000);};
 try{xhr.send(JSON.stringify({action:'tvReservation',token:token}));}catch(e){timer=setTimeout(poll,60000);}
 }
 window.addEventListener('pagehide',stop);window.addEventListener('offline',stop);window.addEventListener('online',poll);window.addEventListener('pageshow',poll);document.addEventListener('visibilitychange',poll);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',poll);else poll();
})();