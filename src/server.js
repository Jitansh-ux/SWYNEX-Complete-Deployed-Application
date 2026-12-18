import {existsSync} from 'node:fs';
import {resolve} from 'node:path';
import { openStore } from './store.js';
import { createApp } from './app.js';
const secret=process.env.JWT_SECRET;
if(!secret||secret==='REPLACE_WITH_YOUR_OWN_RANDOM_SECRET'||Buffer.byteLength(secret)<32)throw new Error('Set JWT_SECRET (at least 32 bytes) in .env');
const production=process.env.NODE_ENV==='production';
const staticDir=existsSync(resolve('dist/index.html'))?resolve('dist'):null;
if(production&&!staticDir)throw new Error('Run npm run build before starting in production');
const store=await openStore();
const port=Number(process.env.PORT||3000);
const app=createApp(store,{secret,secure:production,staticDir,trustProxy:process.env.TRUST_PROXY==='1'});
const host=process.env.HOST||(production?'0.0.0.0':'127.0.0.1');
const server=app.listen(port,host,()=>console.log('TaskFlow listening on '+host+':'+port+' ('+store.kind+')'));
let closing=false;
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{
  if(closing)return;closing=true;
  server.close(async()=>{await store.close();process.exit(0);});
});
