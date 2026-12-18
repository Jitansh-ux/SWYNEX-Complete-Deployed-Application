import test from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {sqliteStore} from '../src/store.js';
import {createApp} from '../src/app.js';

test('Production security headers, cookie flags and health checks',async()=>{
 const store=sqliteStore(':memory:');
 const app=createApp(store,{secret:'test-only-secret-0123456789-0123456789',secure:true,trustProxy:true});
 const server=app.listen(0,'127.0.0.1');await once(server,'listening');
 const base='http://127.0.0.1:'+server.address().port+'/api';
 const request=(path,body)=>fetch(base+path,body?{method:'POST',headers:{'Content-Type':'application/json','X-TaskFlow-Request':'1','X-Forwarded-For':'192.0.2.1'},body:JSON.stringify(body)}:{});
 try{
   const health=await request('/health');assert.equal(health.status,200);
   assert.equal(health.headers.get('x-frame-options'),'DENY');assert.ok(health.headers.get('content-security-policy').includes("frame-ancestors 'none'"));assert.ok(health.headers.get('strict-transport-security'));
   const creds={email:'deployment@example.test',password:'test-password-123'};
   assert.equal((await request('/auth/register',{name:'Demo User',...creds})).status,201);
   const login=await request('/auth/login',creds);assert.equal(login.status,200);
   const cookie=login.headers.get('set-cookie');assert.match(cookie,/HttpOnly/i);assert.match(cookie,/Secure/i);assert.match(cookie,/SameSite=Strict/i);
   await store.close();assert.equal((await request('/health')).status,503);
 }finally{await new Promise(r=>server.close(r));}
});
