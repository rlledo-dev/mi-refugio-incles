// Independent traffic Worker. No requests to Mobilitat while authorization is pending.
const ALLOWED_ORIGIN = 'https://rlledo-dev.github.io';
const STATUS = Object.freeze({service:'incles-traffic-api',status:'disabled',reason:'pending_reuse_authorization',camera:false,map:false,routes:false,incidents:false,forecasts:false});
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    const headers = new Headers({'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff'});
    if (origin === ALLOWED_ORIGIN) {
      headers.set('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
      headers.set('Access-Control-Allow-Methods','GET, OPTIONS');
    }
    const respond = (body,status=200) => new Response(JSON.stringify(body),{status,headers});
    if (origin && origin !== ALLOWED_ORIGIN) return respond({error:'origin_not_allowed'},403);
    if (!['/health','/api/traffic'].includes(url.pathname)) return respond({error:'not_found'},404);
    if (request.method === 'OPTIONS') return new Response(null,{status:204,headers});
    if (request.method !== 'GET') return respond({error:'method_not_allowed'},405);
    return respond(STATUS,url.pathname === '/health' ? 200 : 503);
  }
};
