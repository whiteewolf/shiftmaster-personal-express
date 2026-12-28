'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),net=require('node:net'),crypto=require('node:crypto'),{spawn}=require('node:child_process');
process.env.TZ='Europe/Sofia';
const {monthTime,dayFree,vacationIdeas,ruleValid}=require('../omega18');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('Aurora Time Clock, grants, isolation, archives and sessions',async t=>{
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
 const at=(d,h)=>Date.parse('2025-11-'+d+'T'+h)
 a.equal((await get('context')).prefs[211],undefined)
 a.equal((await call(base74+'clock',{action:'start'})).status,409)
 await ok('/api/shifts',{starts_at:'2025-11-03T07:00',ends_at:'2025-11-03T19:00',kind:'day'})
 await ok('/api/shifts',{starts_at:'2025-11-04T19:00',ends_at:'2025-11-05T07:00',kind:'night'})
 const before=await ok('/api/shifts')
 await post('clock',{action:'enable',enabled:true})
 const item={action:'manual',shift:before[0].id,start:at('03','06:32'),finish:at('03','18:47'),rest:0}
 await post('clock',item)
 a.equal((await call(base74+'clock',item)).status,409)
 await post('clock',{action:'manual',shift:before[1].id,start:at('04','18:40'),finish:at('05','06:40'),rest:600000})
 const rows=await get('clock')
 a.equal(rows.length,2)
 a.equal(rows[1].finish-rows[1].start-43200000,900000)
 a.equal(rows[0].finish-rows[0].start-rows[0].rest,42600000)
 await post('clock',{action:'start',shift:0})
 const active=(await get('context')).active
 a.ok(active.id)
 a.equal((await call(base74+'clock',{action:'start'})).status,409)
 await post('clock',{action:'pause',id:active.id})
 a.ok((await get('context')).active.paused)
 await post('clock',{action:'resume',id:active.id})
 await post('clock',{action:'finish',id:active.id})
 a.equal((await get('context')).active,null)
 a.deepEqual(await ok('/api/shifts'),before)
 await post('prefs/230',{'2026-01-03':'day'})
 const archive=(await post('backup',{}))[0]
 a.equal((await get('backup/'+archive.id)).shifts.length,2)
 a.equal((await post('backup',{id:archive.id})).added,0)
 await ok('/api/shifts/'+before[0].id,{},'DELETE')
 a.equal((await post('backup',{id:archive.id,commit:true,password:'Password123'})).added,1)
 a.equal((await get('events'))[0].op,'INSERT')
 const previous=await get('asof/'+(await get('events'))[0].id)
 a.ok(previous.month.length===7 && previous.items.length<=1)
 const {token}=await post('keys',{scope:'counts'})
 const stats=async()=>fetch(base+'/api/aurora/stats',{headers:{authorization:'Bearer '+token}})
 a.deepEqual(await (await stats()).json(),{completed:2,nights:1})
 await post('keys',{remove:true})
 a.equal((await stats()).status,401)
 const upload=await fetch(base+base74+'upload?name=test.txt',{method:'POST',headers:{cookie,'Content-Type':'application/octet-stream'},body:'my file'})
 a.equal(upload.status,200)
 const file=(await get('files'))[0]
 a.equal(await (await fetch(base+base74+'file/'+file.id,{headers:{cookie}})).text(),'my file')
 await post('pin',{password:'Password123',pin:'654321'})
 await ok('/api/v4/lock',{})
 a.equal((await call(base74+'context')).status,423)
 a.equal((await call(base74+'unlock',{pin:'000001'})).status,409)
 await post('unlock',{pin:'654321'})
 a.ok((await get('devices'))[0].current)
 await ok('/api/register',{username:'second74',password:'Password123'})
 a.equal((await get('clock')).length,0)
 a.equal((await get('files')).length,0)
 a.equal((await call(base74+'file/'+file.id)).status,404)
 a.equal((await call(base74+'backup/'+archive.id)).status,409)
 for(const endpoint of ['station','god','owner','labs'])a.equal((await call(base74+endpoint)).status,403)
 await ok(base74+'labs',{id:2,k:233,allow:true},'POST',one)
 const station=await get('station')
 a.equal(station.count,12)
 const mark={revision:station.revision,id:3,status:'issue',note:'Проверка'}
 await post('station',mark)
 a.equal((await call(base74+'station',mark)).status,409)
 a.equal((await ok(base74+'station',undefined,'GET',one)).cells[3].status,'issue')
 await ok(base74+'labs',{id:2,k:233,allow:false},'POST',one)
 a.equal((await call(base74+'station')).status,403)
 await ok('/api/p19/flags/533',{enabled:false},'PUT',one)
 a.equal((await call(base74+'station',undefined,'GET',one)).status,403)
})
