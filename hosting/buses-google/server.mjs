import http from 'node:http';
import worker from './worker.mjs';
const allowed=new Set(['/','/mapa','/transporte','/api/live','/api/arrivals']);
const server=http.createServer(async(req,res)=>{
  const path=(req.url||'/').split('?')[0];
  if(req.method!=='GET'||!allowed.has(path)){res.writeHead(404).end('No encontrado');return;}
  try {
    const out=await worker.fetch(new Request(new URL(path,'https://incles-map.invalid')));
    res.writeHead(out.status,Object.fromEntries(out.headers));res.end(Buffer.from(await out.arrayBuffer()));
  } catch {
    res.writeHead(503,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':'https://rlledo-dev.github.io'}).end('Servicio de buses no disponible');
  }
});
server.listen(Number(process.env.PORT||8080),'0.0.0.0');
