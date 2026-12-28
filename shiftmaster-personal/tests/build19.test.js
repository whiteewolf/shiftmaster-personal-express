'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),net=require('node:net'),crypto=require('node:crypto'),{spawn}=require('node:child_process');
process.env.TZ='Europe/Sofia';
const {monthTime,dayFree,vacationIdeas,ruleValid}=require('../omega18');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('Build 19 payroll archive, flags and private documents',async t=>{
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
 const root='/api/p19'
 const flags=await ok(root+'/flags')
 a.equal(Object.keys(flags.modules).length,156)
 const example={name:'Dec',data:{month:'2026-12',due:1303.65}}
 await ok(root+'/254/items',example)
 a.equal((await ok(root+'/254/items'))[0].data.due,1303.65)
 await ok(root+'/flags/311',{enabled:false},'PUT')
 a.equal((await call(root+'/311/items')).status,403)
 await ok(root+'/flags/view_schedule',{enabled:false},'PUT')
 a.ok((await ok(root+'/flags')).off.includes('view_schedule'))
 await ok(root+'/flags/221',{enabled:false},'PUT')
 a.equal((await call(root+'/254/items',example)).status,403)
 cookie=''
 await ok('/api/register',{username:'second19',password:'Password123',position:'forecourt'})
 a.deepEqual(await ok(root+'/254/items'),[])
 a.equal((await call(root+'/flags/311',{enabled:true},'PUT')).status,403)
 a.equal((await call(root+'/310/export')).d.users[0].password_hash,undefined)
 const blob=await fetch(base+root+'/302/upload?name=test.pdf',{method:'POST',headers:{cookie:one,'Content-Type':'application/octet-stream'},body:'%PDF-1.7'})
 a.equal(blob.status,200)
 const path19=base+root+'/302/file/'+(await blob.json()).id
 a.equal((await fetch(path19,{headers:{cookie}})).status,404)
 a.equal(await (await fetch(path19,{headers:{cookie:one}})).text(),'%PDF-1.7')
})
