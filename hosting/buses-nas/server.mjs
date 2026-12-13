import http from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import worker from '../buses-google/worker.mjs';
const origin='https://rlledo-dev.github.io';
const api=new Set(['/api/live','/api/arrivals']);
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':origin,'Access-Control-Expose-Headers':'X-Bus-Reset','X-Content-Type-Options':'nosniff'};
const limit=Number(process.env.MONTHLY_LIMIT??1600000);
if(!Number.isSafeInteger(limit)||limit<1||limit>1600000)throw new Error('MONTHLY_LIMIT inválido');
const db=new DatabaseSync(process.env.BUS_DB??'/data/usage.sqlite');
db.exec('PRAGMA busy_timeout=1000; PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS usage (month TEXT PRIMARY KEY, total INTEGER NOT NULL)');
const consume=db.prepare('INSERT INTO usage (month,total) VALUES (?,1) ON CONFLICT(month) DO UPDATE SET total=total+1 WHERE total<? RETURNING total');
function send(res,status,value,extra={}){res.writeHead(status,{...headers,...extra}).end(JSON.stringify(value));}
const server=http.createServer({requestTimeout:12000,headersTimeout:8000,keepAliveTimeout:5000,maxHeaderSize:8192},async(req,res)=>{
  if(req.method!=='GET'||(!api.has(req.url)&&req.url!=='/healthz'))return send(res,404,{error:'No encontrado'});
  if(req.url==='/healthz')return send(res,200,{ok:true});
  if(req.headers.origin&&req.headers.origin!==origin)return send(res,403,{error:'Origen no autorizado'});
  const now=new Date(), month=now.toISOString().slice(0,7);
  const reset=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()+1,1)).toISOString();
  try {
    if(!consume.get(month,limit))return send(res,429,{error:'Directo temporalmente pausado',reset},{'X-Bus-Reset':reset});
    const out=await worker.fetch(new Request(new URL(req.url,'http://buses.local')));
    const data=await out.arrayBuffer();
    res.writeHead(out.status,headers).end(Buffer.from(data));
  } catch {return send(res,503,{error:'Directo no disponible'});}
});
server.listen(Number(process.env.PORT??8080),'0.0.0.0');
