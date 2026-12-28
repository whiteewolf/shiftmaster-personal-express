'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),net=require('node:net'),crypto=require('node:crypto'),{spawn}=require('node:child_process');
process.env.TZ='Europe/Sofia';
const {monthTime,dayFree,vacationIdeas,ruleValid}=require('../omega18');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('Ultra transactional history, tags, ownership and schedule locks',async t=>{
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
 await ok('/api/register',{username:'calendar_user',password:'Password123'})
 const url='/api/ultra',get=()=>ok(url),by=y=>({starts_at:y+'T07:00',ends_at:y+'T19:00',kind:'day',note:'Дневна'})
 const items=[by('2021-01-01'),by('2021-01-03'),by('2098-01-03')]
 const batch={op:'add',items}
 await ok(url,{...batch,preview:true})
 a.equal((await get()).shifts.length,0)
 await ok(url,batch)
 a.equal((await ok('/api/v41/confirm/all',{confirmed:true,completedOnly:true})).updated,2)
 const first=(await get()).shifts
 a.ok(first[0].confirmed_at&&!first[2].confirmed_at)
 await ok(url,{op:'mark',date:'2021-01-01',label:'Лична',color:'#abcdef'})
 await ok(url,{op:'snapshot',title:'Първа'})
 const saved=await get(),version=url+'/version/'+saved.history[0].id
 a.equal(saved.marks[0].label,'Лична')
 a.deepEqual(await ok(version),first)
 a.equal((await call(version,undefined,'GET',one)).status,404)
 const wrap=(s,x)=>({...x,id:s.id,original:s.starts_at})
 const swap={op:'swap',items:[wrap(first[0],items[1]),wrap(first[1],items[0])]}
 await ok(url,swap)
 const moved=await get()
 a.equal(moved.shifts[0].id,first[1].id)
 a.ok(!moved.shifts[0].confirmed_at)
 await ok(url,{op:'undo',id:moved.history[0].id})
 a.deepEqual((await get()).shifts,first)
 const del={op:'delete',items:first.slice(0,2).map(s=>wrap(s,{}))}
 a.equal((await call(url,del,'POST',one)).status,409)
 await ok('/api/v52/month-lock/2021-01',{locked:true},'PUT')
 a.equal((await call(url,del)).status,409)
 await ok('/api/v52/month-lock/2021-01',{locked:false},'PUT')
 a.equal((await call(url,{op:'move',items:[wrap(first[0],items[1])]})).status,409)
 a.deepEqual((await get()).shifts,first)
 await ok(url,del)
 const bin=await get()
 a.equal(bin.shifts.length,1)
 await ok(url,{op:'undo',id:bin.history[0].id})
 a.deepEqual((await get()).shifts.map(x=>[x.starts_at,x.confirmed_at]),first.map(x=>[x.starts_at,x.confirmed_at]))
 a.equal((await call(url,{op:'undo',id:bin.history[0].id})).status,409)
 await ok('/api/p19/flags/411',{enabled:false},'PUT',one)
 a.equal((await call(url)).status,403)
})
test('Primary routes mount inside the same document',()=>{
 a.doesNotMatch(read('public/genesis.js'),/<iframe/i)
 a.match(read('public/sw.js'),/shiftos-singularity-703/)
})
