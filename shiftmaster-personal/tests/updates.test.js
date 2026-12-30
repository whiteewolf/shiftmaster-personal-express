'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),net=require('node:net'),crypto=require('node:crypto'),{spawn}=require('node:child_process');
process.env.TZ='Europe/Sofia';
const {monthTime,dayFree,vacationIdeas,ruleValid}=require('../omega18');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('Update Center permissions, persistence, release hash and channels',async t=>{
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
 const route='/api/companion/releases/'
 const fresh=await get('releases')
 a.equal(fresh.stable.code,706)
 a.equal(fresh.stable.minCode,0)
 a.equal(fresh.beta.fallback,true)
 a.equal(fresh.history[1].code,705)
 for(const name of ['stable','beta']){
 const m=await ok(route+name,undefined,'GET','')
 const data=await fetch(base+route+name+'/apk')
 const bytes=Buffer.from(await data.arrayBuffer())
 a.equal(bytes.length,m.bytes)
 a.equal(crypto.createHash('sha256').update(bytes).digest('hex'),m.sha256)
 a.equal(m.package,'me.ilieff.shiftos')
 }
 a.equal((await call(route+'bad')).status,404)
 const config={rev:0,notes:'Проверка',mandatory:true,beta:false,code:706}
 a.equal((await call(base74+'releases',{...config,code:707})).status,400)
 const state=await post('releases',config)
 a.equal(state.stable.minCode,706)
 a.equal(state.policy.beta,0)
 a.equal((await call(base74+'releases',config)).status,409)
 a.equal((await ok(route+'stable')).notes,config.notes)
 cookie=''
 await ok('/api/register',{username:'second76',password:'Password123'})
 a.equal((await call(base74+'releases',{...config,rev:1})).status,403)
 cookie=one
 await ok('/api/p19/flags/773',{enabled:false},'PUT')
 a.equal((await call(base74+'releases')).status,403)
 a.equal((await call(route+'stable')).status,404)
})
