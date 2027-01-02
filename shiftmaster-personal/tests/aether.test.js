'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),net=require('node:net'),crypto=require('node:crypto'),{spawn}=require('node:child_process');
process.env.TZ='Europe/Sofia';
const {monthTime,dayFree,vacationIdeas,ruleValid}=require('../omega18');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('Aether SSO grants, privacy, payroll protection and owner actions',async t=>{
 const dataDir=fs.mkdtempSync(path.join(os.tmpdir(),'omega18-'));
 const port=await new Promise(resolve=>{const s=net.createServer();s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>resolve(p))})});
 const base='http://localhost:'+port;
 const child=spawn(process.execPath,['server.js'],{cwd:path.join(__dirname,'..'),env:{...process.env,PORT:String(port),DATA_DIR:dataDir,SIMONA_URL:'http://localhost:3001',ADMIN_USER_ID:'1',NODE_ENV:'development'},stdio:['ignore','pipe','pipe']});
 t.after(async()=>{child.kill();await new Promise(r=>child.once('exit',r));fs.rmSync(dataDir,{recursive:true,force:true})});
 let logs='';child.stdout.on('data',d=>{logs+=d;if(process.env.AE_DEBUG)console.log(String(d))});child.stderr.on('data',d=>logs+=d);
 let alive=false;for(let i=0;i<60;i++){try{if((await fetch(base+'/health')).ok){alive=true;break}}catch{}await new Promise(r=>setTimeout(r,100))}
 a.ok(alive,logs);let cookie='';
 async function call(url,body,method='POST',as=cookie){
  const res=await fetch(base+url,{headers:{cookie:as,'Content-Type':'application/json'},...(body===undefined?{}:{method,body:JSON.stringify(body)})});let d=await res.json();if(res.headers.get('set-cookie'))cookie=res.headers.get('set-cookie').split(';')[0];return {status:res.status,d};
 }
 const ok=async(...args)=>{const r=await call(...args);a.equal(r.status,200,JSON.stringify(r));return r.d};
 a.equal((await call('/api/omega18/home',undefined,'GET','')).status,401);
 await ok('/api/register',{username:'omega1',password:'Password123',position:'forecourt'});
 const post=(path,b={})=>ok('/api/ae/'+path,b)
 const secret='143729',password='Password123',m='2025-11'
 await post('save',{n:570,v:{month:m,rows:[{channel:'hand',date:m+'-01',cents:21600},{channel:'bank',date:m+'-01',cents:109100}]}})
 a.equal((await post('pay')).payments[m].reduce((x,y)=>x+y.cents,0),130700)
 const {id}=await post('slip',{m,cents:130700})
 a.equal((await post('verify',{m,id,cents:130700})).valid,true)
 a.equal((await post('verify',{m,id,cents:131500})).valid,false)
 await post('pin',{op:'set',password,pin:secret});await post('pin',{op:'lock'})
 a.equal((await call('/api/omega18/home')).status,423)
 a.equal((await call('/api/ae/pin',{op:'unlock',pin:'999999'})).status,400)
 await post('pin',{op:'unlock',pin:secret});await ok('/api/omega18/home')
 await post('pin',{op:'reset',password})
 const grant=async schedule=>{
 const verifier=crypto.randomBytes(32).toString('base64url'),challenge=crypto.createHash('sha256').update(verifier).digest('base64url')
 const {url}=await post('connect',{client:'simona',state:verifier,challenge,schedule})
 const b={code:new URL(url).searchParams.get('code'),verifier}
 const bridge=(body)=>fetch(base+'/api/bridge81',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 a.equal((await bridge({...b,verifier:'no'})).status,403)
 const {token}=await (await bridge(b)).json()
 a.equal((await bridge(b)).status,403)
 const x=await (await bridge({token})).json()
 a.equal(!!x.shifts,schedule);a.equal(x.pay,undefined)
 await post('connect',{client:'simona',remove:true})
 a.equal((await bridge({token})).status,403)
 }
 await grant(false);await grant(true)
 await ok('/api/shifts',{starts_at:m+'-03T19:00',ends_at:m+'-04T07:00',kind:'night',note:'night'})
 const shift=(await ok('/api/shifts'))[0].id
 const key='LastShift123'
 await ok('/api/au/final',{op:'setup',password,secret:key})
 await ok('/api/au/final',{op:'plan',shift,secret:key})
 await post('save',{n:700,v:{password,enabled:true,pin:secret}})
 a.equal((await post('end',{pin:secret})).selected,shift)
 cookie=''
 await ok('/api/register',{username:'user81',password})
 a.equal((await call('/api/ae/dev',{n:691})).status,400)
 a.equal((await call('/api/ae/save',{n:700,v:{password,enabled:true,pin:secret}})).status,400)
 a.deepEqual((await post('pay')).payments,{})
})
