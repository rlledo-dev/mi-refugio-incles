const PWA_ORIGIN = 'https://rlledo-dev.github.io';
const PUBLIC_PATHS = new Set(['/api/live', '/api/arrivals']);
const HEADERS = {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':PWA_ORIGIN,'Access-Control-Expose-Headers':'X-Bus-Reset','X-Content-Type-Options':'nosniff'};
function status(code,error){return new Response(JSON.stringify({error}),{status:code,headers:HEADERS});}
export default {
  async fetch(request,env){
    const u=new URL(request.url);
    if(request.method!=='GET'||u.search||!PUBLIC_PATHS.has(u.pathname))return status(404,'No encontrado');
    const origin=request.headers.get('Origin');
    if(origin&&origin!==PWA_ORIGIN)return status(403,'Origen no autorizado');
    try{
      const response=await env.BUSES_NAS.fetch('http://buses:8080'+u.pathname,{method:'GET',redirect:'manual',signal:AbortSignal.timeout(10000)});
      if(![200,429,503].includes(response.status))return status(503,'Directo no disponible');
      if(!response.headers.get('content-type')?.toLowerCase().startsWith('application/json'))return status(503,'Directo no disponible');
      const headers=new Headers(HEADERS);
      const reset=response.headers.get('X-Bus-Reset');
      if(reset&&response.status===429)headers.set('X-Bus-Reset',reset);
      return new Response(response.body,{status:response.status,headers});
    }catch{return status(503,'Directo no disponible');}
  }
};