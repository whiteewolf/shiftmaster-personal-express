'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),net=require('node:net'),crypto=require('node:crypto'),{spawn}=require('node:child_process');
process.env.TZ='Europe/Sofia';
const {monthTime,dayFree,vacationIdeas,ruleValid}=require('../omega18');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('Supernova final, companion, station permissions and revision locks',async t=>{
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
 const base74='/api/au/',get=path=>ok(base74+path),post=(path,x)=>ok(base74+path,x)
 const secret='LastStar!9',key={secret,password:'Password123',op:'setup'}
 a.equal((await get('final')).enabled,false)
 await ok('/api/supernova/emergency',{starts_at:'2025-12-01T07:00',ends_at:'2025-12-01T19:00',kind:'day'})
 a.equal((await call('/api/supernova/emergency',{starts_at:'2025-12-01T07:00',ends_at:'2025-12-01T19:00',kind:'day'})).status,409)
 a.equal((await post('final',key)).enabled,false)
 const s=await ok('/api/shifts',{starts_at:'2025-11-03T07:00',ends_at:'2025-11-03T19:00',kind:'day'})
 const z=await ok('/api/shifts',{starts_at:'2025-11-04T19:00',ends_at:'2025-11-05T07:00',kind:'night'})
 a.equal((await call(base74+'final',{op:'plan',secret:'wrongkey',shift:s.id})).status,409)
 a.equal((await post('final',{op:'plan',secret,shift:s.id})).enabled,true)
 a.equal((await post('final',{op:'plan',secret,shift:z.id})).shift,z.id)
 a.equal((await post('final',{op:'close',secret,shift:z.id})).archive.length,2)
 a.equal((await post('final',{op:'off',secret})).archive,null)
 a.equal((await post('final',{op:'resume',secret})).archive.length,2)
 a.equal((await post('final',{op:'reopen',secret})).archive,null)
 const [site]=await post('sites/400',{name:'София',objects:[{type:'pump',status:'ok',note:'',x:1,z:2}]})
 await post('sites/400',site)
 a.equal((await call(base74+'sites/400',site)).status,409)
 const mobile=await post('pair',{})
 const check=()=>fetch(base+'/api/companion',{headers:{authorization:'Bearer '+mobile.key}})
 const sync=await (await check()).json()
 a.ok(sync.settings[441]);a.equal(sync.secret,undefined)
 await post('pair',{off:true})
 a.equal((await check()).status,403)
 cookie=''
 await ok('/api/register',{username:'second75',password:'Password123'})
 const two=cookie
 a.equal((await get('final')).configured,false)
 a.equal((await call(base74+'sites/400')).status,403)
 a.equal((await call(base74+'access')).status,403)
 cookie=one
 await post('access',{uid:2,k:400,until:Date.now()+1000})
 cookie=two
 a.equal((await get('sites/400')).length,1)
 a.equal((await call(base74+'sites/399')).status,403)
 await new Promise(r=>setTimeout(r,1050))
 a.equal((await call(base74+'sites/400')).status,403)
})
