'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),net=require('node:net'),crypto=require('node:crypto'),{spawn}=require('node:child_process');
process.env.TZ='Europe/Sofia';
const {monthTime,dayFree,vacationIdeas,ruleValid}=require('../omega18');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('Intelligence batch rollback, preview, isolation and owner access',async t=>{
 const dataDir=fs.mkdtempSync(path.join(os.tmpdir(),'omega18-'));
 const port=await new Promise(resolve=>{const s=net.createServer();s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>resolve(p))})});
 const base='http://localhost:'+port;
 const child=spawn(process.execPath,['server.js'],{cwd:path.join(__dirname,'..'),env:{...process.env,PORT:String(port),DATA_DIR:dataDir,ADMIN_USER_ID:'1',NODE_ENV:'development'},stdio:['ignore','pipe','pipe']});
 t.after(async()=>{child.kill();await new Promise(r=>child.once('exit',r));fs.rmSync(dataDir,{recursive:true,force:true})});
 let logs='';child.stdout.on('data',d=>logs+=d);child.stderr.on('data',d=>logs+=d);
 let alive=false;for(let i=0;i<60;i++){try{if((await fetch(base+'/health')).ok){alive=true;break}}catch{}await new Promise(r=>setTimeout(r,100))}
 a.ok(alive,logs);let cookie='';
 async function call(url,body,method='POST',as=cookie){
  const res=await fetch(base+url,{headers:{cookie:as,'Content-Type':'application/json'},...(body===undefined?{}:{method,body:JSON.stringify(body)})});let d=await res.json();if(res.headers.get('set-cookie'))cookie=res.headers.get('set-cookie').split(';')[0];return {status:res.status,d};
 }
 const ok=async(...args)=>{const r=await call(...args);a.equal(r.status,200,JSON.stringify(r));return r.d};
 a.equal((await call('/api/omega18/home',undefined,'GET','')).status,401);
 await ok('/api/register',{username:'omega1',password:'Password123',position:'forecourt'});
 const one=cookie;
 await ok('/api/iq/owner')
 await ok('/api/register',{username:'second702',password:'Password123'})
 a.equal((await call('/api/iq/owner')).status,403)
 const url='/api/iq/plan',rows=[{date:'2030-01-01',kind:'night'},{date:'2030-01-02',kind:'day'}]
 a.equal((await call(url,{rows,preview:false})).status,409)
 rows.pop()
 await ok(url,{rows,preview:true})
 await ok(url,{rows,preview:false})
 a.equal((await call(url,{rows,preview:false})).status,409)
 await ok(url,{rows,preview:false},'POST',one)
 await ok('/api/p19/flags/403',{enabled:false},'PUT',one)
 a.equal((await call(url,{rows,preview:true})).status,403)
 const sessions=await ok('/api/iq/sessions')
 a.equal(sessions.filter(s=>s.current).length,1)
 a.ok(sessions.every(s=>!('token_hash' in s)))
})
