'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),net=require('node:net'),crypto=require('node:crypto'),{spawn}=require('node:child_process');
process.env.TZ='Europe/Sofia';
const {monthTime,dayFree,vacationIdeas,ruleValid}=require('../omega18');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('Build 20 access, schedule, restore, finance consent and month closing',async t=>{
 const dataDir=fs.mkdtempSync(path.join(os.tmpdir(),'omega18-'));
 const port=await new Promise(resolve=>{const s=net.createServer();s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>resolve(p))})});
 const base='http://localhost:'+port;
 const child=spawn(process.execPath,['server.js'],{cwd:path.join(__dirname,'..'),env:{...process.env,PORT:String(port),DATA_DIR:dataDir,ADMIN_USER_ID:'1',SHIFTOS_FINANCE_ENABLED:'1',NODE_ENV:'development'},stdio:['ignore','pipe','pipe']});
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
 const path20='/api/absolute20',control=path20+'/admin'
 await ok('/api/shifts',{starts_at:'2026-11-01T07:00',ends_at:'2026-11-01T19:00',kind:'day'})
 await ok('/api/personal/salary',{month:'2026-11',cents:131500},'PUT')
 await ok(path20,{k:350,month:'2026-11'})
 await ok(path20,{k:350,month:'2026-11'})
 const slips=await ok('/api/p19/254/items')
 a.equal(slips.length,1);a.equal(slips[0].data.c.net,1315)
 const token=(await ok(path20,{k:375,value:'issue'})).token
 const pull=()=>fetch(base+'/api/finance/v1/months',{headers:{authorization:'Bearer '+token}})
 a.deepEqual((await (await pull()).json()).months,[{month:'2026-11',netCents:131500}])
 await ok(path20,{k:375,value:'revoke'});a.equal((await pull()).status,403)
 cookie=''
 await ok('/api/register',{username:'second20',password:'Password123',position:'forecourt'})
 const second=cookie
 a.equal((await call(control,undefined,'GET')).status,403)
 cookie=one
 const post=data=>ok(control,data)
 await post({op:'access',u:1,k:'331',mode:'only'})
 a.equal((await call(path20,{k:331,value:[]},'POST',second)).status,403)
 await ok(path20,{k:331,value:[{text:'Private note'}]})
 await post({op:'undo'})
 a.deepEqual((await ok(path20,undefined,'GET',second)).state,{finished:[]})
 await post({op:'time',k:'354',mode:'off',start:Date.now()-1000,end:Date.now()+60000})
 a.ok((await ok('/api/p19/flags')).off.includes('354'))
 await post({op:'group',name:'night',keys:['325','327']})
 await post({op:'save'})
 const id=(await ok(control)).history[0].id
 await post({op:'apply',name:'night',mode:'off'})
 a.ok((await post({op:'preview',u:2})).off.includes('325'))
 await post({op:'restore',id})
 a.ok(!(await post({op:'preview',u:2})).off.includes('325'))
 const now=new Date(),prev=new Date(now.getFullYear(),now.getMonth()-1,1)
 const ym=prev.getFullYear()+'-'+String(prev.getMonth()+1).padStart(2,'0')
 await ok('/api/shifts',{starts_at:ym+'-11T07:00',ends_at:ym+'-11T19:00',kind:'day'})
 await ok(path20,{k:322,value:true})
 a.ok((await ok(path20)).state['draft:'+ym].count>=1)
 a.equal((await ok('/api/p19/254/items')).filter(x=>x.data.month===ym).length,1)
 a.equal((await call('/api/v6/checkpoints/1/download',undefined,'GET',second)).status,403)
})
