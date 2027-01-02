'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),net=require('node:net'),crypto=require('node:crypto'),{spawn}=require('node:child_process');
process.env.TZ='Europe/Sofia';
const {monthTime,dayFree,vacationIdeas,ruleValid}=require('../omega18');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('Phantom routes, staff permissions, private links, approvals, PIN and simulation',async t=>{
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
 const ph=(k,op,b={})=>ok('/api/ph/'+k,{op,...b})
 const deny=async(k,op,body={},status=403)=>a.equal((await call('/api/ph/'+k,{op,...body})).status,status)
 const role='Външен',pin='234567',month='2032-04'
 await ph(489,'join',{join:true,role})
 a.equal((await ph(520)).configured,false)
 await deny(520,'choose',{car:0,home:0},409)
 await ph(520,'setup',{pin,password:'Password123'})
 await deny(520,'unlock',{pin:'000000'},409)
 a.equal((await ph(520,'unlock',{pin})).game.car,0)
 const sid=(await ok('/api/shifts',{starts_at:month+'-01T07:00',ends_at:month+'-01T19:00',kind:'day',note:'secret-no-share'})).id
 const link=(await ph(491,'create',{month,hours:1})).links[0].token
 const pub=await ok('/api/phantom-share/'+link,undefined,'GET','')
 a.equal(pub.rows.length,1);a.ok(!JSON.stringify(pub).includes('secret-no-share'))
 a.equal((await fetch(base+'/api/ph-qr/'+link,{headers:{cookie}})).status,200)
 await ph(491,'remove',{id:link})
 a.equal((await call('/api/phantom-share/'+link)).status,404)
 const offer=(await ph(490,'offer',{sid})).offers[0]
 const code=(await ph(503,'issue',{rank:'Premium',days:1})).code
 cookie=''
 await ok('/api/register',{username:'second80',password:'Password123'})
 const two=cookie
 await deny(510,'');await deny(501,'save');await deny(520,'setup',{pin,password:'Password123'},409)
 a.equal((await ph(520)).game,undefined)
 await ph(489,'join',{role,join:true})
 await ph(490,'apply',{id:offer.id})
 await ph(511,'friend',{id:1})
 await ph(487,'feedback',{body:'По-добър график'})
 a.equal((await ph(487)).items.length,0)
 a.equal((await ph(503,'redeem',{code})).rank,'Premium')
 await deny(503,'redeem',{code},409)
 for(const reward of ['pass','theme']){
 cookie=one
 const gift=await ph(503,'issue',{reward,rank:'Standard',module:520,theme:'earth',days:7})
 cookie=two
 await ph(503,'redeem',{code:gift.code})
 await deny(503,'redeem',{code:gift.code},409)
 }
 await ph(493,'consent',{yes:true})
 cookie=one
 await ph(490,'accept',{id:offer.id,candidate:2})
 a.equal((await ok('/api/shifts')).length,0)
 const plan=(await ph(482,'generate',{month,count:1,role})).plan
 a.equal(plan.rows.length,60)
 for(let stage=0;stage<3;stage++)await ph(485,'advance',{id:plan.id,stage})
 await ph(511,'friend',{id:2})
 await ph(511,'post',{body:'Здрасти',to:[2]})
 await ph(493,'consent',{yes:true})
 a.equal((await ph(493,'plan',{month,ids:[2]})).free.length,29)
 const qr=(await ph(497,'create',{month,hours:1,recipient:2})).links[0]
 await deny(497,'read',{id:qr.token},409)
 await ph(502,'require',{module:519,rank:'Elite'})
 cookie=two
 await deny(519,'')
 a.equal((await ph(497,'read',{id:qr.token})).month,month)
 a.equal((await ok('/api/shifts')).length,1)
 a.ok((await ph(486,'seen',{id:plan.id})).plans[0].seen[2])
 a.equal((await ph(511)).feed[0].body,'Здрасти')
 cookie=one
 a.equal((await ph(519,'day',{litres:10,price:1.75})).day,2)
 await ph(520,'setup',{pin:'345678',password:'Password123'})
 a.equal((await ph(520)).game,undefined)
})
